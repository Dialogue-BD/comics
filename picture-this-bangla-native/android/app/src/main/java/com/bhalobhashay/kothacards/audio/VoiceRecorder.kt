package com.bhalobhashay.kothacards.audio

import android.content.Context
import android.media.MediaPlayer
import android.media.MediaRecorder
import android.os.Build
import android.util.Base64
import java.io.File

/**
 * Records short (<= 20s) voice attachments for the Report a Problem wizard in AAC/MP4,
 * staying well within `ptb_reports.py`'s 400 KB audio cap, plus local playback preview.
 */
class VoiceRecorder(private val context: Context) {

    private var recorder: MediaRecorder? = null
    private var previewPlayer: MediaPlayer? = null
    private var outputFile: File? = null

    var isRecording: Boolean = false
        private set

    fun startRecording(): Boolean {
        stopPreview()
        stopRecording()
        val file = File(context.cacheDir, "report_voice_${System.currentTimeMillis()}.m4a")
        return try {
            val mr = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                MediaRecorder(context)
            } else {
                @Suppress("DEPRECATION")
                MediaRecorder()
            }
            mr.setAudioSource(MediaRecorder.AudioSource.MIC)
            mr.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4)
            mr.setAudioEncoder(MediaRecorder.AudioEncoder.AAC)
            mr.setAudioEncodingBitRate(64_000)
            mr.setAudioSamplingRate(22_050)
            mr.setAudioChannels(1)
            mr.setMaxDuration(20_000)
            mr.setOutputFile(file.absolutePath)
            mr.prepare()
            mr.start()
            recorder = mr
            outputFile = file
            isRecording = true
            true
        } catch (_: Throwable) {
            file.delete()
            recorder = null
            isRecording = false
            false
        }
    }

    fun stopRecording(): File? {
        val mr = recorder ?: return outputFile
        recorder = null
        isRecording = false
        return try {
            mr.stop()
            mr.release()
            outputFile?.takeIf { it.isFile && it.length() > 0L }
        } catch (_: Throwable) {
            try { mr.release() } catch (_: Throwable) {}
            outputFile?.delete()
            outputFile = null
            null
        }
    }

    fun playPreview(file: File, onFinished: () -> Unit = {}) {
        stopPreview()
        try {
            val mp = MediaPlayer()
            mp.setDataSource(file.absolutePath)
            mp.setOnCompletionListener {
                stopPreview()
                onFinished()
            }
            mp.prepare()
            mp.start()
            previewPlayer = mp
        } catch (_: Throwable) {
            stopPreview()
            onFinished()
        }
    }

    fun stopPreview() {
        previewPlayer?.let {
            try { it.stop() } catch (_: Throwable) {}
            try { it.release() } catch (_: Throwable) {}
        }
        previewPlayer = null
    }

    fun encodeBase64(file: File): String? {
        if (!file.isFile || file.length() > 400 * 1024L) return null
        return try {
            Base64.encodeToString(file.readBytes(), Base64.NO_WRAP)
        } catch (_: Throwable) {
            null
        }
    }

    fun clearFile() {
        stopPreview()
        outputFile?.delete()
        outputFile = null
    }
}
