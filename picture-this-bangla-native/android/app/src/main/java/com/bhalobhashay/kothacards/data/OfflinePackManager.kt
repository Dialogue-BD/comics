package com.bhalobhashay.kothacards.data

import android.net.Uri
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit
import kotlinx.coroutines.withContext

data class ThemePackStatus(
    val themeId: String,
    val totalFiles: Int,
    val localFiles: Int,
    val isDownloading: Boolean = false,
    val progressDone: Int = 0,
    val progressTotal: Int = 0
) {
    val isComplete: Boolean get() = totalFiles > 0 && localFiles >= totalFiles
}

/**
 * Computes per-theme offline asset coverage (art + word + title + question + nurturer audio)
 * and downloads missing assets for a theme so learners can take full Coach Me! & Questions offline.
 */
class OfflinePackManager(
    private val mediaResolver: MediaResolver
) {
    private val _statuses = MutableStateFlow<Map<String, ThemePackStatus>>(emptyMap())
    val statuses: StateFlow<Map<String, ThemePackStatus>> = _statuses.asStateFlow()

    fun collectThemeAssetPaths(snap: DeckSnapshot, themeId: String): List<String> {
        val cards = snap.cardsInTheme(themeId)
        val paths = LinkedHashSet<String>()
        val v = snap.audioIndex.version

        // Shared coach clips
        listOf(snap.nurturer.shared.next, snap.nurturer.shared.retry, snap.nurturer.shared.done).forEach { line ->
            snap.nurturerAudioPath(line.id)?.let { paths.add(it) }
            paths.addAll(snap.nurturerFallbackPaths(line))
        }

        for (card in cards) {
            paths.add(card.front)
            paths.add(card.back)
            snap.titleAudioPath(card.id)?.let { paths.add(it) }
            for (item in card.items) {
                snap.wordAudioPath(item.id)?.let { paths.add(it) }
            }
            val qRec = snap.questionsByCard[card.id]
            if (qRec != null) {
                for (qId in qRec.ids) {
                    snap.questionAudioPath(qId)?.let { paths.add(it) }
                }
            }
            val cardNurturer = snap.nurturer.cards[card.id]
            if (cardNurturer != null) {
                for (entry in cardNurturer.values) {
                    val lines = listOf(entry.word, entry.ask, entry.yes, entry.recast) + entry.examples
                    for (line in lines) {
                        snap.nurturerAudioPath(line.id)?.let { paths.add(it) }
                        paths.addAll(snap.nurturerFallbackPaths(line))
                    }
                }
            }
        }
        // Keep clip version query intact for remote fetch
        return paths.map { p ->
            if (!p.contains('?') && v.isNotEmpty() && p.endsWith(".mp3")) "$p?v=$v" else p
        }
    }

    suspend fun refreshStatuses(snap: DeckSnapshot) = withContext(Dispatchers.IO) {
        val next = LinkedHashMap<String, ThemePackStatus>()
        for (theme in snap.themes.themes) {
            val all = collectThemeAssetPaths(snap, theme.id)
            val local = all.count { mediaResolver.isLocallyAvailable(it) }
            val existing = _statuses.value[theme.id]
            next[theme.id] = ThemePackStatus(
                themeId = theme.id,
                totalFiles = all.size,
                localFiles = local,
                isDownloading = existing?.isDownloading == true,
                progressDone = existing?.progressDone ?: 0,
                progressTotal = existing?.progressTotal ?: 0
            )
        }
        _statuses.value = next
    }

    suspend fun downloadThemePack(snap: DeckSnapshot, themeId: String) = withContext(Dispatchers.IO) {
        val all = collectThemeAssetPaths(snap, themeId)
        val missing = all.filterNot { mediaResolver.isLocallyAvailable(it) }
        if (missing.isEmpty()) {
            refreshStatuses(snap)
            return@withContext
        }

        updateStatus(themeId) {
            it.copy(isDownloading = true, progressDone = 0, progressTotal = missing.size)
        }

        val sem = Semaphore(6)
        var doneCount = 0
        val lock = Any()

        coroutineScope {
            for (rel in missing) {
                launch {
                    sem.withPermit {
                        val safeRel = if (rel.startsWith("http")) rel else {
                            // Ensure URL path segments are properly encoded if needed
                            val clean = rel.substringBefore('?')
                            val q = rel.substringAfter('?', "")
                            val encoded = clean.split('/').joinToString("/") { Uri.encode(it) }
                            if (q.isNotEmpty()) "$encoded?$q" else encoded
                        }
                        mediaResolver.downloadToOfflinePack(safeRel)
                        synchronized(lock) {
                            doneCount++
                            val currentDone = doneCount
                            if (currentDone % 5 == 0 || currentDone == missing.size) {
                                updateStatus(themeId) { s ->
                                    s.copy(
                                        isDownloading = currentDone < missing.size,
                                        progressDone = currentDone,
                                        progressTotal = missing.size
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        updateStatus(themeId) {
            it.copy(isDownloading = false, progressDone = 0, progressTotal = 0)
        }
        refreshStatuses(snap)
    }

    private fun updateStatus(themeId: String, transform: (ThemePackStatus) -> ThemePackStatus) {
        val current = _statuses.value.toMutableMap()
        val existing = current[themeId] ?: ThemePackStatus(themeId, 0, 0)
        current[themeId] = transform(existing)
        _statuses.value = current
    }
}
