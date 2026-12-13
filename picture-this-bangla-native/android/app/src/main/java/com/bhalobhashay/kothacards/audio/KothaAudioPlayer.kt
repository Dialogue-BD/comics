package com.bhalobhashay.kothacards.audio

import android.content.Context
import android.net.Uri
import android.util.Log
import androidx.media3.common.AudioAttributes
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.MediaResolver
import com.bhalobhashay.kothacards.data.NurturerLine
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlin.coroutines.resume

data class SpeechClipSpec(
    val primaryPath: String? = null,
    val fallbackPaths: List<String> = emptyList(),
    val gapAfterMs: Long = 100L
)

/**
 * Single shared ExoPlayer audio engine mirroring `ptbPlayer` + `speakText()` in `index.html`.
 * Ensures starting any clip cleanly cancels the previous clip/queue, tracks `activeControlId`
 * for speaking highlight UI, supports 0.8x slow mode, inter-clip gaps, and fallback clip sequences.
 */
class KothaAudioPlayer(
    context: Context,
    private val mediaResolver: MediaResolver
) {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)

    private val player: ExoPlayer = ExoPlayer.Builder(context.applicationContext)
        .setAudioAttributes(
            AudioAttributes.Builder()
                .setUsage(C.USAGE_MEDIA)
                .setContentType(C.AUDIO_CONTENT_TYPE_SPEECH)
                .build(),
            /* handleAudioFocus = */ true
        )
        .build()

    private val _activeControlId = MutableStateFlow<String?>(null)
    val activeControlId: StateFlow<String?> = _activeControlId.asStateFlow()

    private val _statusError = MutableStateFlow<String?>(null)
    val statusError: StateFlow<String?> = _statusError.asStateFlow()

    private var queueToken: Long = 0L
    private var playbackJob: Job? = null
    private var pendingEndCallback: (() -> Unit)? = null
    private var pendingErrorCallback: (() -> Unit)? = null

    init {
        player.addListener(object : Player.Listener {
            override fun onPlaybackStateChanged(playbackState: Int) {
                if (playbackState == Player.STATE_ENDED) {
                    val cb = pendingEndCallback
                    pendingEndCallback = null
                    pendingErrorCallback = null
                    cb?.invoke()
                }
            }

            override fun onPlayerError(error: PlaybackException) {
                Log.w("KothaAudio", "Playback failed: ${error.errorCodeName}", error)
                val errCb = pendingErrorCallback
                pendingEndCallback = null
                pendingErrorCallback = null
                errCb?.invoke()
            }
        })
    }

    fun stop() {
        queueToken++
        playbackJob?.cancel()
        playbackJob = null
        pendingEndCallback = null
        pendingErrorCallback = null
        player.stop()
        player.clearMediaItems()
        _activeControlId.value = null
    }

    fun playSingleClip(
        pathWithQuery: String?,
        controlId: String? = null,
        slowMode: Boolean = false,
        onError: (() -> Unit)? = null
    ): Boolean {
        if (pathWithQuery.isNullOrBlank()) return false
        return playQueue(
            specs = listOf(SpeechClipSpec(primaryPath = pathWithQuery, gapAfterMs = 0L)),
            controlId = controlId,
            slowMode = slowMode,
            onDone = null,
            onAllFailed = onError
        )
    }

    fun playNurturerLines(
        snap: DeckSnapshot,
        lines: List<NurturerLine>,
        prefixTitleCardId: String? = null,
        controlId: String? = null,
        slowMode: Boolean = false,
        onDone: (() -> Unit)? = null
    ): Boolean {
        val specs = mutableListOf<SpeechClipSpec>()
        if (!prefixTitleCardId.isNullOrBlank()) {
            val titlePath = snap.titleAudioPath(prefixTitleCardId)
            if (titlePath != null) {
                specs += SpeechClipSpec(primaryPath = titlePath, gapAfterMs = 600L)
            }
        }
        for (line in lines) {
            val primary = snap.nurturerAudioPath(line.id)
            val fallback = snap.nurturerFallbackPaths(line)
            if (primary != null) {
                specs += SpeechClipSpec(primaryPath = primary, fallbackPaths = fallback, gapAfterMs = 100L)
            } else if (fallback.isNotEmpty()) {
                fallback.forEach { fb ->
                    specs += SpeechClipSpec(primaryPath = fb, gapAfterMs = 100L)
                }
            }
        }
        if (specs.isEmpty()) return false
        return playQueue(
            specs = specs,
            controlId = controlId,
            slowMode = slowMode,
            onDone = onDone
        )
    }

    fun playQueue(
        specs: List<SpeechClipSpec>,
        controlId: String? = null,
        slowMode: Boolean = false,
        onDone: (() -> Unit)? = null,
        onAllFailed: (() -> Unit)? = null
    ): Boolean {
        if (specs.isEmpty()) return false
        stop()
        val token = ++queueToken
        _activeControlId.value = controlId
        _statusError.value = null

        val mutableQueue = specs.toMutableList()
        playbackJob = scope.launch {
            var index = 0
            var anyPlayed = false
            while (index < mutableQueue.size && token == queueToken) {
                val spec = mutableQueue[index]
                val path = spec.primaryPath
                val uri: Uri? = if (!path.isNullOrBlank()) {
                    mediaResolver.resolvePlayableAudioUri(path)
                } else null

                if (token != queueToken) return@launch

                if (uri == null) {
                    if (spec.fallbackPaths.isNotEmpty()) {
                        mutableQueue.removeAt(index)
                        val replacement = spec.fallbackPaths.map { SpeechClipSpec(primaryPath = it, gapAfterMs = 100L) }
                        mutableQueue.addAll(index, replacement)
                        continue
                    } else {
                        index++
                        continue
                    }
                }

                val playedOk = playUriAndAwait(uri, token, slowMode)
                if (token != queueToken) return@launch

                if (!playedOk && spec.fallbackPaths.isNotEmpty()) {
                    mutableQueue.removeAt(index)
                    val replacement = spec.fallbackPaths.map { SpeechClipSpec(primaryPath = it, gapAfterMs = 100L) }
                    mutableQueue.addAll(index, replacement)
                    continue
                }

                if (playedOk) anyPlayed = true

                if (index + 1 < mutableQueue.size && spec.gapAfterMs > 0L) {
                    delay(spec.gapAfterMs)
                }
                index++
            }

            if (token == queueToken) {
                _activeControlId.value = null
                if (!anyPlayed) {
                    onAllFailed?.invoke()
                }
                onDone?.invoke()
            }
        }
        return true
    }

    private suspend fun playUriAndAwait(uri: Uri, token: Long, slowMode: Boolean): Boolean {
        return kotlinx.coroutines.suspendCancellableCoroutine { cont ->
            if (token != queueToken) {
                cont.resume(false)
                return@suspendCancellableCoroutine
            }
            pendingEndCallback = {
                if (cont.isActive) cont.resume(true)
            }
            pendingErrorCallback = {
                if (cont.isActive) cont.resume(false)
            }
            cont.invokeOnCancellation {
                pendingEndCallback = null
                pendingErrorCallback = null
                player.stop()
            }
            player.setMediaItem(MediaItem.fromUri(uri))
            player.setPlaybackSpeed(if (slowMode) 0.8f else 1.0f)
            player.prepare()
            player.playWhenReady = true
        }
    }

    fun release() {
        stop()
        player.release()
    }
}
