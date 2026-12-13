package com.bhalobhashay.kothacards.data

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.withContext
import java.io.File

data class DeckSnapshot(
    val deck: DeckFile = DeckFile(),
    val themes: ThemesFile = ThemesFile(),
    val audioIndex: AudioIndexFile = AudioIndexFile(),
    val questionsByCard: Map<String, QuestionCardRecord> = emptyMap(),
    val nurturer: NurturerDataFile = NurturerDataFile(),
    val labelBoxes: Map<String, List<List<Float>>> = emptyMap(),
    val titleBoxes: Map<String, TitleBoxRecord> = emptyMap(),
    val searchRelated: Map<String, String> = emptyMap(),
    val syncManifest: SyncManifest = SyncManifest(),
    val isOtaActive: Boolean = false
) {
    val wordAudioIds: Set<String> by lazy { audioIndex.ids.toHashSet() }
    val questionAudioIds: Set<String> by lazy { audioIndex.questions.ids.toHashSet() }
    val nurturerAudioIds: Set<String> by lazy { audioIndex.nurturer.ids.toHashSet() }
    val titleAudioIds: Set<String> by lazy { audioIndex.titles.ids.toHashSet() }
    val themeById: Map<String, ThemeEntry> by lazy { themes.themes.associateBy { it.id } }

    fun cardsInTheme(themeId: String): List<CardEntry> {
        if (themeId.isBlank()) return deck.cards
        return deck.cards.filter { card ->
            themes.cards[card.id]?.contains(themeId) == true
        }
    }

    fun cardHasAllWordAudio(card: CardEntry): Boolean {
        return card.items.size == 6 && card.items.all { wordAudioIds.contains(it.id) }
    }

    fun wordAudioPath(itemId: String): String? {
        if (!wordAudioIds.contains(itemId)) return null
        val v = audioIndex.version
        return "audio/$itemId.mp3" + if (v.isNotEmpty()) "?v=$v" else ""
    }

    fun titleAudioPath(cardId: String): String? {
        if (!titleAudioIds.contains(cardId)) return null
        val v = audioIndex.version
        return "title-audio/$cardId.mp3" + if (v.isNotEmpty()) "?v=$v" else ""
    }

    fun questionAudioPath(questionId: String): String? {
        if (!questionAudioIds.contains(questionId)) return null
        val v = audioIndex.version
        return "question-audio/$questionId.mp3" + if (v.isNotEmpty()) "?v=$v" else ""
    }

    fun nurturerAudioPath(lineId: String): String? {
        if (lineId.isBlank() || !nurturerAudioIds.contains(lineId)) return null
        val v = audioIndex.version
        return "nurturer-audio/$lineId.mp3" + if (v.isNotEmpty()) "?v=$v" else ""
    }

    fun nurturerFallbackPaths(line: NurturerLine?): List<String> {
        if (line == null || line.fallback.isEmpty()) return emptyList()
        val out = ArrayList<String>(line.fallback.size)
        for (ref in line.fallback) {
            val resolved = when {
                !ref.word.isNullOrEmpty() -> wordAudioPath(ref.word)
                !ref.clip.isNullOrEmpty() -> nurturerAudioPath(ref.clip)
                else -> null
            } ?: return emptyList()
            out.add(resolved)
        }
        return out
    }

    fun hasNurturerRecording(line: NurturerLine?): Boolean {
        if (line == null) return false
        return nurturerAudioPath(line.id) != null || nurturerFallbackPaths(line).isNotEmpty()
    }
}

class DeckRepository(
    private val context: Context,
    private val mediaResolver: MediaResolver
) {
    val otaDir = File(context.filesDir, "kotha_ota").apply { mkdirs() }

    private val _snapshot = MutableStateFlow(DeckSnapshot())
    val snapshot: StateFlow<DeckSnapshot> = _snapshot.asStateFlow()

    suspend fun load(): DeckSnapshot = withContext(Dispatchers.IO) {
        val bundledManifest: SyncManifest = try {
            JsDataParser.decode(readAsset("kotha/data/sync-manifest.json"))
        } catch (_: Throwable) {
            SyncManifest()
        }

        val otaManifestFile = File(otaDir, "ota-manifest.json")
        val useOta = otaManifestFile.isFile && hasAllOtaDataFiles()

        val deck: DeckFile = decodeData("deck-data.json", useOta)
        val themes: ThemesFile = decodeData("card-themes.json", useOta)
        val audioIndex: AudioIndexFile = decodeData("audio-index.json", useOta)
        val questions: Map<String, QuestionCardRecord> = decodeData("question-data.json", useOta)
        val nurturer: NurturerDataFile = decodeData("nurturer-data.json", useOta)
        val labelBoxes: Map<String, List<List<Float>>> = decodeData("label-boxes.json", useOta)
        val titleBoxes: Map<String, TitleBoxRecord> = decodeData("title-boxes.json", useOta)
        val searchRelated: Map<String, String> = try {
            decodeData("search-related.json", useOta)
        } catch (_: Throwable) {
            emptyMap()
        }

        val manifest = if (useOta) {
            try {
                JsDataParser.decode<SyncManifest>(otaManifestFile.readText(Charsets.UTF_8))
            } catch (_: Throwable) {
                bundledManifest.copy(audioVersion = audioIndex.version, cardCount = deck.cards.size)
            }
        } else {
            bundledManifest
        }

        mediaResolver.remoteBaseUrl = manifest.remoteBaseUrl.ifBlank { "https://bhalo-bhashay.com/kotha-cards" }

        val snap = DeckSnapshot(
            deck = deck,
            themes = themes,
            audioIndex = audioIndex,
            questionsByCard = questions,
            nurturer = nurturer,
            labelBoxes = labelBoxes,
            titleBoxes = titleBoxes,
            searchRelated = searchRelated,
            syncManifest = manifest,
            isOtaActive = useOta
        )
        _snapshot.value = snap
        snap
    }

    private fun hasAllOtaDataFiles(): Boolean {
        val required = listOf(
            "deck-data.json",
            "card-themes.json",
            "audio-index.json",
            "question-data.json",
            "nurturer-data.json",
            "label-boxes.json",
            "title-boxes.json"
        )
        return required.all { File(otaDir, it).isFile }
    }

    private inline fun <reified T> decodeData(fileName: String, useOta: Boolean): T {
        val text = if (useOta && File(otaDir, fileName).isFile) {
            File(otaDir, fileName).readText(Charsets.UTF_8)
        } else {
            readAsset("kotha/data/$fileName")
        }
        return JsDataParser.json.decodeFromString(text)
    }

    private fun readAsset(assetPath: String): String {
        return context.assets.open(assetPath).bufferedReader(Charsets.UTF_8).use { it.readText() }
    }
}
