package com.bhalobhashay.kothacards.data

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable

@Serializable
data class DeckFile(
    val cards: List<CardEntry> = emptyList()
)

@Serializable
data class CardEntry(
    val id: String,
    val number: Int,
    val title: String,
    val front: String,
    val back: String,
    val items: List<CardItem> = emptyList(),
    val questions: List<String> = emptyList()
)

@Serializable
data class CardItem(
    val id: String,
    val label: String,
    val gloss: String = ""
)

@Serializable
data class ThemesFile(
    val about: String = "",
    val themes: List<ThemeEntry> = emptyList(),
    val cards: Map<String, List<String>> = emptyMap()
)

@Serializable
data class ThemeEntry(
    val id: String,
    val emoji: String = "",
    val en: String,
    val bn: String = ""
)

@Serializable
data class AudioIndexFile(
    val version: String = "",
    val ids: List<String> = emptyList(),
    val sources: Map<String, String> = emptyMap(),
    val questions: AudioSection = AudioSection(),
    val nurturer: AudioIdSection = AudioIdSection(),
    val titles: AudioIdSection = AudioIdSection()
)

@Serializable
data class AudioSection(
    val ids: List<String> = emptyList(),
    val sources: Map<String, String> = emptyMap()
)

@Serializable
data class AudioIdSection(
    val ids: List<String> = emptyList()
)

@Serializable
data class QuestionCardRecord(
    val questions: List<String> = emptyList(),
    val endpoints: List<QuestionEndpoint> = emptyList(),
    val positions: List<Float> = emptyList(),
    val ids: List<String> = emptyList()
)

@Serializable
data class QuestionEndpoint(
    val x: Float,
    val y: Float
)

@Serializable
data class NurturerDataFile(
    val shared: NurturerShared = NurturerShared(),
    val cards: Map<String, Map<String, NurturerItemEntry>> = emptyMap(),
    val display: NurturerDisplay = NurturerDisplay()
)

@Serializable
data class NurturerShared(
    val next: NurturerLine = NurturerLine(),
    val retry: NurturerLine = NurturerLine(),
    val done: NurturerLine = NurturerLine()
)

@Serializable
data class NurturerDisplay(
    val revealed: NurturerDisplayText = NurturerDisplayText()
)

@Serializable
data class NurturerDisplayText(
    val text: String = "",
    val english: String = ""
)

@Serializable
data class NurturerItemEntry(
    val word: NurturerLine = NurturerLine(),
    val ask: NurturerLine = NurturerLine(),
    val yes: NurturerLine = NurturerLine(),
    val recast: NurturerLine = NurturerLine(),
    val examples: List<NurturerLine> = emptyList()
)

@Serializable
data class NurturerLine(
    val id: String = "",
    val text: String = "",
    val english: String = "",
    val fallback: List<NurturerFallbackRef> = emptyList()
)

@Serializable
data class NurturerFallbackRef(
    val clip: String? = null,
    val word: String? = null
)

@Serializable
data class TitleBoxRecord(
    val front: List<Float>? = null,
    val back: List<Float>? = null
)

@Serializable
data class SyncManifest(
    @SerialName("upstream_commit") val upstreamCommit: String = "",
    @SerialName("upstream_short") val upstreamShort: String = "",
    @SerialName("synced_at") val syncedAt: String = "",
    @SerialName("bundle_mode") val bundleMode: String = "hybrid",
    @SerialName("remote_base_url") val remoteBaseUrl: String = "https://bhalo-bhashay.com/kotha-cards",
    @SerialName("audio_version") val audioVersion: String = "",
    @SerialName("card_count") val cardCount: Int = 0,
    @SerialName("theme_count") val themeCount: Int = 0,
    @SerialName("bundled_pages") val bundledPages: Int = 0,
    @SerialName("bundled_word_audio") val bundledWordAudio: Int = 0,
    @SerialName("bundled_title_audio") val bundledTitleAudio: Int = 0,
    @SerialName("bundled_question_audio") val bundledQuestionAudio: Int = 0,
    @SerialName("bundled_nurturer_audio") val bundledNurturerAudio: Int = 0
)

@Serializable
data class ReportPayload(
    val schema: Int = 1,
    val card: ReportCardInfo,
    val target: ReportTargetInfo,
    val category: String,
    val details: ReportDetailsInfo,
    val suggestion: String,
    val description: String,
    val reporter: ReportReporterInfo,
    val deck: ReportDeckInfo,
    val page: String = "/kotha-cards/android",
    @SerialName("user_agent") val userAgent: String = "KothaCards-Android",
    @SerialName("sent_at") val sentAt: String,
    val audio: ReportAudioAttachment? = null
)

@Serializable
data class ReportCardInfo(
    val number: Int,
    val slug: String,
    val title: String
)

@Serializable
data class ReportTargetInfo(
    val kind: String,
    val index: Int? = null,
    val id: String,
    val label: String,
    val gloss: String,
    val question: String,
    @SerialName("audio_source") val audioSource: String
)

@Serializable
data class ReportDetailsInfo(
    val faults: List<String>,
    val usage: List<String>,
    val region: String
)

@Serializable
data class ReportReporterInfo(
    val role: String,
    val name: String,
    @SerialName("ui_language") val uiLanguage: String
)

@Serializable
data class ReportDeckInfo(
    @SerialName("audio_version") val audioVersion: String,
    val cards: Int
)

@Serializable
data class ReportAudioAttachment(
    val mime: String,
    val data: String
)

@Serializable
data class ReportSubmitReply(
    val id: Long? = null,
    val ok: Boolean? = null,
    val error: String? = null
)
