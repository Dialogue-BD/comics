package com.bhalobhashay.kothacards

import android.app.Application
import coil.ImageLoader
import coil.decode.SvgDecoder
import coil.disk.DiskCache
import coil.memory.MemoryCache
import com.bhalobhashay.kothacards.audio.KothaAudioPlayer
import com.bhalobhashay.kothacards.audio.VoiceRecorder
import com.bhalobhashay.kothacards.data.DeckRepository
import com.bhalobhashay.kothacards.data.MediaResolver
import com.bhalobhashay.kothacards.data.OfflinePackManager
import com.bhalobhashay.kothacards.data.OtaSyncManager
import com.bhalobhashay.kothacards.data.PreferencesStore
import com.bhalobhashay.kothacards.data.ReportRepository
import java.io.File

class KothaCardsApplication : Application() {

    lateinit var imageLoader: ImageLoader
        private set
    lateinit var mediaResolver: MediaResolver
        private set
    lateinit var deckRepository: DeckRepository
        private set
    lateinit var otaSyncManager: OtaSyncManager
        private set
    lateinit var offlinePackManager: OfflinePackManager
        private set
    lateinit var audioPlayer: KothaAudioPlayer
        private set
    lateinit var voiceRecorder: VoiceRecorder
        private set
    lateinit var preferences: PreferencesStore
        private set
    lateinit var reportRepository: ReportRepository
        private set

    override fun onCreate() {
        super.onCreate()
        val httpClient = MediaResolver.defaultHttpClient()

        imageLoader = ImageLoader.Builder(this)
            .components {
                add(SvgDecoder.Factory())
            }
            .memoryCache {
                MemoryCache.Builder(this)
                    .maxSizePercent(0.25)
                    .build()
            }
            .diskCache {
                DiskCache.Builder()
                    .directory(File(cacheDir, "coil_images"))
                    .maxSizeBytes(120L * 1024L * 1024L)
                    .build()
            }
            .okHttpClient(httpClient)
            .crossfade(false)
            .build()

        mediaResolver = MediaResolver(this, imageLoader, httpClient)
        deckRepository = DeckRepository(this, mediaResolver)
        otaSyncManager = OtaSyncManager(deckRepository, httpClient)
        offlinePackManager = OfflinePackManager(mediaResolver)
        audioPlayer = KothaAudioPlayer(this, mediaResolver)
        voiceRecorder = VoiceRecorder(this)
        preferences = PreferencesStore(this)
        reportRepository = ReportRepository(this, httpClient)
    }
}
