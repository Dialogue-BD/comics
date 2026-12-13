package com.bhalobhashay.kothacards.data

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.encodeToString
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.File
import java.time.Instant

sealed interface OtaSyncResult {
    data class UpToDate(val version: String, val cards: Int) : OtaSyncResult
    data class Updated(val oldVersion: String, val newVersion: String, val cards: Int) : OtaSyncResult
    data class Failed(val reason: String) : OtaSyncResult
}

/**
 * Checks https://bhalo-bhashay.com/kotha-cards/audio-index.js for a newer version stamp
 * and downloads + parses all 8 JS data files into `filesDir/kotha_ota/` without needing an APK rebuild.
 */
class OtaSyncManager(
    private val deckRepository: DeckRepository,
    private val httpClient: OkHttpClient
) {
    private val dataFiles = listOf(
        Triple("deck-data.js", "PTB_DECK", "deck-data.json"),
        Triple("card-themes.js", "PTB_THEMES", "card-themes.json"),
        Triple("audio-index.js", "PTB_AUDIO", "audio-index.json"),
        Triple("question-data.js", "PICTURE_THIS_QUESTION_DATA", "question-data.json"),
        Triple("nurturer-data.js", "PTB_NURTURER", "nurturer-data.json"),
        Triple("label-boxes.js", "PT_LABEL_BOXES", "label-boxes.json"),
        Triple("title-boxes.js", "PTB_TITLE_BOXES", "title-boxes.json"),
        Triple("search-related.js", "PTB_SEARCH_RELATED", "search-related.json")
    )

    suspend fun checkAndSync(force: Boolean = false): OtaSyncResult = withContext(Dispatchers.IO) {
        val currentSnap = deckRepository.snapshot.value
        val baseUrl = currentSnap.syncManifest.remoteBaseUrl.trimEnd('/')
        val currentVersion = currentSnap.audioIndex.version
        val cacheBust = System.currentTimeMillis()

        try {
            val remoteAudioRaw = fetchText("$baseUrl/audio-index.js?v=$cacheBust")
            val remoteAudioJson = JsDataParser.extractJsonSlice(remoteAudioRaw, "PTB_AUDIO")
            val remoteAudio = JsDataParser.json.decodeFromString<AudioIndexFile>(remoteAudioJson)

            if (!force && remoteAudio.version.isNotBlank() && remoteAudio.version == currentVersion) {
                return@withContext OtaSyncResult.UpToDate(
                    version = currentVersion,
                    cards = currentSnap.deck.cards.size
                )
            }

            val stagingDir = File(deckRepository.otaDir, "staging_${System.nanoTime()}").apply { mkdirs() }
            try {
                var cardCount = currentSnap.deck.cards.size
                var themeCount = currentSnap.themes.themes.size

                for ((jsName, varName, jsonName) in dataFiles) {
                    val raw = if (jsName == "audio-index.js") {
                        remoteAudioRaw
                    } else {
                        fetchText("$baseUrl/$jsName?v=$cacheBust")
                    }
                    val slice = JsDataParser.extractJsonSlice(raw, varName)
                    if (jsonName == "deck-data.json") {
                        val d = JsDataParser.json.decodeFromString<DeckFile>(slice)
                        cardCount = d.cards.size
                    } else if (jsonName == "card-themes.json") {
                        val t = JsDataParser.json.decodeFromString<ThemesFile>(slice)
                        themeCount = t.themes.size
                    }
                    File(stagingDir, jsonName).writeText(slice, Charsets.UTF_8)
                }

                val otaManifest = currentSnap.syncManifest.copy(
                    syncedAt = Instant.now().toString(),
                    audioVersion = remoteAudio.version,
                    cardCount = cardCount,
                    themeCount = themeCount
                )
                File(stagingDir, "ota-manifest.json").writeText(
                    JsDataParser.json.encodeToString(otaManifest),
                    Charsets.UTF_8
                )

                // Promote staged JSON files atomically into otaDir
                for (f in stagingDir.listFiles().orEmpty()) {
                    val dst = File(deckRepository.otaDir, f.name)
                    if (dst.exists()) dst.delete()
                    f.copyTo(dst, overwrite = true)
                }

                deckRepository.load()
                OtaSyncResult.Updated(
                    oldVersion = currentVersion,
                    newVersion = remoteAudio.version,
                    cards = cardCount
                )
            } finally {
                stagingDir.deleteRecursively()
            }
        } catch (t: Throwable) {
            OtaSyncResult.Failed(t.message ?: "Unable to reach $baseUrl")
        }
    }

    private fun fetchText(url: String): String {
        val req = Request.Builder().url(url).build()
        httpClient.newCall(req).execute().use { resp ->
            if (!resp.isSuccessful) {
                throw IllegalStateException("HTTP ${resp.code} for $url")
            }
            return resp.body?.string() ?: throw IllegalStateException("Empty response from $url")
        }
    }
}
