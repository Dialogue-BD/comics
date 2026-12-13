package com.bhalobhashay.kothacards.ui

import android.app.Application
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.bhalobhashay.kothacards.KothaCardsApplication
import com.bhalobhashay.kothacards.data.CardEntry
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.NurturerLine
import com.bhalobhashay.kothacards.data.OtaSyncResult
import com.bhalobhashay.kothacards.data.RandomDeckQueue
import com.bhalobhashay.kothacards.data.ReportAudioAttachment
import com.bhalobhashay.kothacards.data.ReportCardInfo
import com.bhalobhashay.kothacards.data.ReportDeckInfo
import com.bhalobhashay.kothacards.data.ReportDetailsInfo
import com.bhalobhashay.kothacards.data.ReportPayload
import com.bhalobhashay.kothacards.data.ReportReporterInfo
import com.bhalobhashay.kothacards.data.ReportSubmitOutcome
import com.bhalobhashay.kothacards.data.ReportTargetInfo
import com.bhalobhashay.kothacards.data.ThemePackStatus
import com.bhalobhashay.kothacards.domain.CoachTileCalculator
import com.bhalobhashay.kothacards.domain.SearchEngine
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File
import java.security.SecureRandom
import java.time.Instant

enum class GameMode {
    BROWSE,
    COACH,
    AUDIO_MATCH
}

enum class FeedbackTone {
    NEUTRAL,
    CORRECT,
    RECAST,
    WRONG
}

data class NurturerFeedbackState(
    val tone: FeedbackTone = FeedbackTone.NEUTRAL,
    val badge: String = "",
    val mainText: String = "",
    val mainGloss: String = "",
    val collocations: List<NurturerLine> = emptyList(),
    val followUp: String = "",
    val speechLines: List<NurturerLine> = emptyList(),
    val toastVisible: Boolean = false
)

data class AudioMatchItem(
    val key: String,
    val cardId: String,
    val itemIndex: Int,
    val label: String,
    val gloss: String,
    val front: String
)

enum class AudioMatchTileKind { AUDIO, PICTURE }

data class AudioMatchTile(
    val id: String,
    val kind: AudioMatchTileKind,
    val item: AudioMatchItem,
    val isMatched: Boolean = false
)

data class KothaUiState(
    val isLoaded: Boolean = false,
    val snapshot: DeckSnapshot = DeckSnapshot(),
    val activeThemeId: String = "",
    val cards: List<CardEntry> = emptyList(),
    val cardIndex: Int = 0,
    val isQuestionSide: Boolean = false,
    val flipTriggerCount: Int = 0,
    val flipDirection: Int = 1,
    val listeningHintsActive: Boolean = false,
    val dualPreferred: Boolean = false,
    val gameMode: GameMode = GameMode.BROWSE,
    val activeControlId: String? = null,
    val isOnline: Boolean = true,
    val poolStats: RandomDeckQueue.PoolStats = RandomDeckQueue.PoolStats(0, 0, false),

    // Coach Me! state
    val coachGeometry: CoachTileCalculator.TileGeometry? = null,
    val coachFoundItems: Set<Int> = emptySet(),
    val coachTargetIndex: Int = -1,
    val coachRecastIndex: Int? = null,
    val coachRoundComplete: Boolean = false,
    val coachPromptBn: String = "",
    val coachPromptEn: String = "",
    val coachPromptLine: NurturerLine? = null,
    val coachFeedback: NurturerFeedbackState = NurturerFeedbackState(),
    val coachStripExpanded: Boolean = false,
    val slowMode: Boolean = false,
    val autoVoice: Boolean = true,

    // Audio Match state
    val audioMatchTiles: List<AudioMatchTile> = emptyList(),
    val selectedAudioTileId: String? = null,
    val selectedPictureTileId: String? = null,
    val audioMatchMismatchTileIds: Set<String> = emptySet(),
    val audioMatchLocked: Boolean = false,
    val audioMatchPairsFound: Int = 0,
    val audioMatchScore: Int = 0,
    val audioMatchSessionUsed: Int = 0,
    val audioMatchSessionTotal: Int = 0,
    val audioMatchRoundComplete: Boolean = false,
    val audioMatchFeedback: NurturerFeedbackState = NurturerFeedbackState(),

    // Modals & sheets
    val showThemePicker: Boolean = false,
    val showGamePicker: Boolean = false,
    val showSearch: Boolean = false,
    val showReportWizard: Boolean = false,
    val showAbout: Boolean = false,
    val showOfflineSync: Boolean = false,

    // Search
    val searchQuery: String = "",
    val searchResults: List<SearchEngine.SearchEntry> = emptyList(),

    // OTA & Offline Pack status
    val otaStatusMessage: String? = null,
    val otaChecking: Boolean = false,
    val themePackStatuses: Map<String, ThemePackStatus> = emptyMap(),
    val totalCacheBytes: Long = 0L,
    val queuedReportCount: Int = 0,
    val statusBanner: String? = null
) {
    val currentCard: CardEntry? get() = cards.getOrNull(cardIndex)
    val activeHighlightItemIndex: Int?
        get() {
            val id = activeControlId ?: return null
            return if (id.startsWith("item-")) id.removePrefix("item-").toIntOrNull() else null
        }
}

class KothaViewModel(application: Application) : AndroidViewModel(application) {

    private val app = application as KothaCardsApplication
    val mediaResolver = app.mediaResolver
    val audioPlayer = app.audioPlayer
    val voiceRecorder = app.voiceRecorder
    val preferences = app.preferences

    private val secureRandom = SecureRandom()
    private val randomQueue = RandomDeckQueue(lookaheadSize = 4, random = secureRandom)

    private var searchIndex: SearchEngine.SearchIndex? = null
    private val coachSeenCardIds = mutableSetOf<String>()
    private var coachOrder = listOf<Int>()
    private val seenAudioMatchKeys = mutableSetOf<String>()

    private var coachRecastJob: Job? = null
    private var coachToastJob: Job? = null
    private var coachAdvanceJob: Job? = null
    private var audioMatchAdvanceJob: Job? = null
    private var audioMatchMismatchJob: Job? = null
    private var bannerJob: Job? = null
    private var pendingAutoPlayItemIndex: Int? = null

    private val _uiState = MutableStateFlow(
        KothaUiState(
            slowMode = preferences.nurturerSlowMode,
            autoVoice = preferences.nurturerAutoVoice
        )
    )
    val uiState: StateFlow<KothaUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            audioPlayer.activeControlId.collectLatest { ctrl ->
                _uiState.value = _uiState.value.copy(activeControlId = ctrl)
            }
        }
        viewModelScope.launch {
            mediaResolver.isOnline.collectLatest { online ->
                _uiState.value = _uiState.value.copy(isOnline = online)
                warmRandomLookahead()
                if (online) {
                    val sent = app.reportRepository.flushQueuedReports()
                    _uiState.value = _uiState.value.copy(
                        queuedReportCount = app.reportRepository.queuedCount()
                    )
                    if (sent > 0) showBanner("$sent saved report(s) sent.")
                }
            }
        }
        viewModelScope.launch {
            app.offlinePackManager.statuses.collectLatest { statuses ->
                _uiState.value = _uiState.value.copy(
                    themePackStatuses = statuses,
                    totalCacheBytes = mediaResolver.totalCacheBytes()
                )
            }
        }
        viewModelScope.launch {
            val snap = app.deckRepository.load()
            onSnapshotLoaded(snap, initialLoad = true)
            // Quiet background check for web updates & queued reports
            if (mediaResolver.isOnline.value) {
                app.reportRepository.flushQueuedReports()
                val res = app.otaSyncManager.checkAndSync(force = false)
                if (res is OtaSyncResult.Updated) {
                    onSnapshotLoaded(app.deckRepository.snapshot.value, initialLoad = false)
                    showBanner("Deck updated (${res.cards} cards)")
                }
            }
        }
    }

    private fun onSnapshotLoaded(snap: DeckSnapshot, initialLoad: Boolean) {
        searchIndex = withContextSyncBuildIndex(snap)
        val savedTheme = if (initialLoad) preferences.activeThemeId else _uiState.value.activeThemeId
        val validTheme = if (savedTheme.isNotEmpty() && snap.themeById.containsKey(savedTheme)) savedTheme else ""
        val filtered = snap.cardsInTheme(validTheme)
        val targetIdx = if (initialLoad) {
            val lastId = preferences.lastCardId
            val found = filtered.indexOfFirst { it.id == lastId }
            if (found >= 0) found else 0
        } else {
            val curId = _uiState.value.currentCard?.id
            val found = filtered.indexOfFirst { it.id == curId }
            if (found >= 0) found else 0
        }

        _uiState.value = _uiState.value.copy(
            isLoaded = true,
            snapshot = snap,
            activeThemeId = validTheme,
            cards = filtered,
            cardIndex = targetIdx.coerceIn(0, maxOf(0, filtered.size - 1)),
            totalCacheBytes = mediaResolver.totalCacheBytes(),
            queuedReportCount = app.reportRepository.queuedCount()
        )

        viewModelScope.launch {
            app.offlinePackManager.refreshStatuses(snap)
        }
        warmCurrentAndNeighbors()
        warmRandomLookahead()
    }

    private fun withContextSyncBuildIndex(snap: DeckSnapshot): SearchEngine.SearchIndex {
        return SearchEngine.buildIndex(snap.deck.cards, snap.themes, snap.audioIndex, snap.searchRelated)
    }

    fun handleIncomingUri(uri: Uri?) {
        if (uri == null) return
        val snap = _uiState.value.snapshot
        if (snap.deck.cards.isEmpty()) return

        val themeParam = uri.getQueryParameter("theme")
        var cardParam = uri.getQueryParameter("card")
        val viewParam = uri.getQueryParameter("view")
        val path = uri.path.orEmpty()
        if (cardParam.isNullOrBlank() && path.startsWith("/c/")) {
            val parts = path.trim('/').split('/')
            val numStr = parts.lastOrNull()?.toIntOrNull()?.toString()
            if (numStr != null) cardParam = numStr
        }

        if (themeParam != null) {
            chooseTheme(themeParam)
        }
        if (!cardParam.isNullOrBlank()) {
            val byId = _uiState.value.cards.indexOfFirst { it.id == cardParam }
            val byNum = cardParam.toIntOrNull()?.let { n ->
                _uiState.value.cards.indexOfFirst { it.number == n }
            } ?: -1
            var target = if (byId >= 0) byId else byNum
            if (target < 0 && _uiState.value.activeThemeId.isNotEmpty()) {
                chooseTheme("")
                val allById = _uiState.value.cards.indexOfFirst { it.id == cardParam }
                val allByNum = cardParam.toIntOrNull()?.let { n ->
                    _uiState.value.cards.indexOfFirst { it.number == n }
                } ?: -1
                target = if (allById >= 0) allById else allByNum
            }
            if (target >= 0) {
                showCard(target)
            }
        }
        if (viewParam == "dual") {
            _uiState.value = _uiState.value.copy(dualPreferred = true)
        }
    }

    // --- Browsing & Navigation ---

    fun flipCard(direction: Int = 1) {
        val state = _uiState.value
        if (state.gameMode != GameMode.BROWSE) return
        audioPlayer.stop()
        _uiState.value = state.copy(
            isQuestionSide = !state.isQuestionSide,
            flipDirection = direction,
            flipTriggerCount = state.flipTriggerCount + 1
        )
    }

    fun prevCard() {
        val cards = _uiState.value.cards
        if (cards.isEmpty()) return
        val prev = (_uiState.value.cardIndex - 1 + cards.size) % cards.size
        showCard(prev)
    }

    fun nextCard() {
        val cards = _uiState.value.cards
        if (cards.isEmpty()) return
        val next = (_uiState.value.cardIndex + 1) % cards.size
        showCard(next)
    }

    fun newRandomCard() {
        val state = _uiState.value
        if (state.gameMode == GameMode.COACH) {
            val next = nextCoachCardIndex()
            showCard(next)
            return
        }
        if (state.cards.isEmpty()) return
        val next = randomQueue.nextRandomIndex(
            cards = state.cards,
            currentIndex = state.cardIndex,
            isOnline = state.isOnline,
            isLocallyReady = { mediaResolver.isCardLocallyReady(it) },
            onNewCardQueued = { _, card -> prefetchCard(card) }
        )
        _uiState.value = _uiState.value.copy(poolStats = randomQueue.lastPoolStats)
        showCard(next)
    }

    fun jumpToCardPosition(oneBasedPosition: Int) {
        val cards = _uiState.value.cards
        if (cards.isEmpty()) return
        val clamped = oneBasedPosition.coerceIn(1, cards.size) - 1
        showCard(clamped)
    }

    private fun showCard(index: Int, playWordIndexAfter: Int? = null) {
        val state = _uiState.value
        if (index !in state.cards.indices) return
        audioPlayer.stop()
        cancelCoachTimers()
        val card = state.cards[index]
        preferences.lastCardId = card.id

        _uiState.value = state.copy(
            cardIndex = index,
            isQuestionSide = false,
            coachGeometry = null
        )

        warmCurrentAndNeighbors()
        warmRandomLookahead()

        if (_uiState.value.gameMode == GameMode.COACH) {
            resetCoachRound(card)
        } else if (playWordIndexAfter != null) {
            playItemAudio(playWordIndexAfter)
        }
    }

    private fun warmCurrentAndNeighbors() {
        val state = _uiState.value
        val cards = state.cards
        val idx = state.cardIndex
        if (cards.isEmpty()) return
        val current = cards[idx]
        prefetchCard(current, includeExtra = true)
        if (cards.size > 1) {
            prefetchCard(cards[(idx + 1) % cards.size])
            prefetchCard(cards[(idx - 1 + cards.size) % cards.size])
        }
    }

    private fun warmRandomLookahead() {
        val state = _uiState.value
        if (state.cards.isEmpty()) return
        randomQueue.warmQueue(
            cards = state.cards,
            currentIndex = state.cardIndex,
            isOnline = state.isOnline,
            isLocallyReady = { mediaResolver.isCardLocallyReady(it) },
            onNewCardQueued = { _, card -> prefetchCard(card) }
        )
        _uiState.value = _uiState.value.copy(poolStats = randomQueue.lastPoolStats)
    }

    private fun prefetchCard(card: CardEntry, includeExtra: Boolean = false) {
        val snap = _uiState.value.snapshot
        mediaResolver.prefetchCardAsync(
            card = card,
            audioIndex = snap.audioIndex,
            questionRecord = snap.questionsByCard[card.id],
            includeExtraAudio = includeExtra
        )
    }

    fun toggleListeningHints() {
        val state = _uiState.value
        if (state.gameMode != GameMode.BROWSE) return
        val card = state.currentCard ?: return
        if (!state.snapshot.cardHasAllWordAudio(card)) return
        audioPlayer.stop()
        val next = !state.listeningHintsActive
        _uiState.value = state.copy(
            listeningHintsActive = next,
            isQuestionSide = if (next) false else state.isQuestionSide
        )
    }

    fun toggleDualView() {
        if (_uiState.value.gameMode != GameMode.BROWSE) return
        _uiState.value = _uiState.value.copy(dualPreferred = !_uiState.value.dualPreferred)
    }

    fun playItemAudio(itemIndex: Int, controlId: String = "item-$itemIndex") {
        val state = _uiState.value
        val card = state.currentCard ?: return
        val item = card.items.getOrNull(itemIndex) ?: return
        val path = state.snapshot.wordAudioPath(item.id)
        if (path == null) {
            showBanner("There is no recording for this picture yet.")
            return
        }
        val ok = audioPlayer.playSingleClip(path, controlId = controlId, slowMode = false) {
            showBanner("This recording could not be played.")
        }
        if (!ok) showBanner("This recording could not be played.")
    }

    fun playTitleAudio(controlId: String) {
        val state = _uiState.value
        val card = state.currentCard ?: return
        val path = state.snapshot.titleAudioPath(card.id) ?: return
        audioPlayer.playSingleClip(path, controlId = controlId, slowMode = false) {
            showBanner("Title recording unavailable offline.")
        }
    }

    fun playQuestionAudio(questionIndex: Int, controlId: String) {
        val state = _uiState.value
        val card = state.currentCard ?: return
        val qRec = state.snapshot.questionsByCard[card.id] ?: return
        val qId = qRec.ids.getOrNull(questionIndex) ?: return
        val path = state.snapshot.questionAudioPath(qId) ?: return
        audioPlayer.playSingleClip(path, controlId = controlId, slowMode = false) {
            showBanner("Question audio unavailable offline.")
        }
    }

    // --- Themes ---

    fun openThemePicker() {
        _uiState.value = _uiState.value.copy(showThemePicker = true)
    }

    fun closeThemePicker() {
        _uiState.value = _uiState.value.copy(showThemePicker = false)
    }

    fun chooseTheme(themeId: String) {
        val state = _uiState.value
        val snap = state.snapshot
        val valid = if (themeId.isNotEmpty() && snap.themeById.containsKey(themeId)) themeId else ""
        val currentId = state.currentCard?.id
        preferences.activeThemeId = valid
        val newCards = snap.cardsInTheme(valid)
        val keepIdx = newCards.indexOfFirst { it.id == currentId }
        val nextIdx = if (keepIdx >= 0) keepIdx else 0
        randomQueue.reset()
        audioPlayer.stop()
        _uiState.value = state.copy(
            activeThemeId = valid,
            cards = newCards,
            cardIndex = nextIdx,
            showThemePicker = false,
            isQuestionSide = false
        )
        warmCurrentAndNeighbors()
        warmRandomLookahead()
        if (_uiState.value.gameMode == GameMode.COACH && newCards.isNotEmpty()) {
            resetCoachRound(newCards[nextIdx])
        } else if (_uiState.value.gameMode == GameMode.AUDIO_MATCH) {
            startAudioMatchRound()
        }
    }

    // --- Coach Me! ---

    fun toggleCoachMode() {
        if (_uiState.value.gameMode == GameMode.COACH) {
            endGame()
        } else {
            startCoachMode()
        }
    }

    fun startCoachMode() {
        audioPlayer.stop()
        cancelCoachTimers()
        val state = _uiState.value
        val card = state.currentCard ?: return
        _uiState.value = state.copy(
            gameMode = GameMode.COACH,
            listeningHintsActive = false,
            isQuestionSide = false,
            showGamePicker = false,
            coachStripExpanded = false
        )
        resetCoachRound(card)
    }

    private fun resetCoachRound(card: CardEntry) {
        cancelCoachTimers()
        coachSeenCardIds.add(card.id)
        val snap = _uiState.value.snapshot

        // Load tight ink tile geometry for Coach Me!
        viewModelScope.launch {
            val geom = withContext(Dispatchers.IO) {
                val file = mediaResolver.resolveLocalImageFile(card.front)
                if (file != null) {
                    CoachTileCalculator.getOrCompute(card.front) {
                        CoachTileCalculator.decodeSampledBitmapForMeasurement(file.absolutePath)
                    }
                } else {
                    CoachTileCalculator.fallbackGeometry()
                }
            }
            if (_uiState.value.currentCard?.id == card.id && _uiState.value.gameMode == GameMode.COACH) {
                _uiState.value = _uiState.value.copy(coachGeometry = geom)
            }
        }

        if (card.items.size != 6) {
            _uiState.value = _uiState.value.copy(
                coachFoundItems = emptySet(),
                coachTargetIndex = -1,
                coachRecastIndex = null,
                coachRoundComplete = false,
                coachPromptBn = "",
                coachPromptEn = "",
                coachPromptLine = null,
                coachFeedback = NurturerFeedbackState(
                    tone = FeedbackTone.WRONG,
                    mainText = "This card is missing its item answer key."
                )
            )
            return
        }

        coachOrder = (0..5).shuffled(secureRandom)
        val firstTarget = coachOrder[0]
        val firstEntry = nurturerEntryFor(snap, card, firstTarget)
        val askLine = firstEntry?.ask

        _uiState.value = _uiState.value.copy(
            coachFoundItems = emptySet(),
            coachTargetIndex = firstTarget,
            coachRecastIndex = null,
            coachRoundComplete = false,
            coachPromptBn = askLine?.text.orEmpty(),
            coachPromptEn = askLine?.english.orEmpty(),
            coachPromptLine = askLine,
            coachFeedback = NurturerFeedbackState(
                tone = FeedbackTone.NEUTRAL,
                badge = "🌱 GPA Listen & Point · No Penalty",
                mainText = "Hear the Bangla prompt, then tap its picture. Listen to the short example after you tap. Wrong taps have no penalty.",
                followUp = "Auto voice is ${_uiState.value.autoVoice.let { if (it) "on" else "off" }}. When all six are found, a new card comes up by itself.",
                speechLines = listOfNotNull(askLine),
                toastVisible = false
            )
        )

        if (_uiState.value.autoVoice && askLine != null) {
            audioPlayer.playNurturerLines(
                snap = snap,
                lines = listOf(askLine),
                prefixTitleCardId = card.id,
                slowMode = _uiState.value.slowMode
            )
        }
    }

    fun onCoachTileTapped(itemIndex: Int) {
        val state = _uiState.value
        if (state.gameMode != GameMode.COACH) return
        val card = state.currentCard ?: return
        if (card.items.size != 6) return
        val snap = state.snapshot

        coachRecastJob?.cancel()
        coachAdvanceJob?.cancel()

        val tappedEntry = nurturerEntryFor(snap, card, itemIndex) ?: return

        if (state.coachFoundItems.contains(itemIndex)) {
            val nextEntry = if (state.coachTargetIndex >= 0) nurturerEntryFor(snap, card, state.coachTargetIndex) else null
            val lines = if (nextEntry != null) {
                listOf(tappedEntry.yes) + tappedEntry.examples + listOf(snap.nurturer.shared.next, nextEntry.ask)
            } else {
                listOf(tappedEntry.yes) + tappedEntry.examples
            }
            applyCoachFeedback(
                feedback = NurturerFeedbackState(
                    tone = FeedbackTone.CORRECT,
                    badge = "✓ Already found",
                    mainText = tappedEntry.yes.text,
                    mainGloss = tappedEntry.yes.english,
                    collocations = tappedEntry.examples,
                    followUp = if (nextEntry != null) {
                        "${snap.nurturer.shared.next.text} “${nextEntry.ask.text}” — ${nextEntry.ask.english}"
                    } else {
                        "All six pictures found! A new card is coming up…"
                    },
                    speechLines = lines,
                    toastVisible = true
                ),
                advanceAfterSpeech = state.coachRoundComplete
            )
            return
        }

        if (itemIndex == state.coachTargetIndex) {
            val nextFound = state.coachFoundItems + itemIndex
            val nextTarget = coachOrder.firstOrNull { !nextFound.contains(it) } ?: -1
            val completed = nextFound.size == 6 || nextTarget < 0

            if (completed) {
                val lines = listOf(tappedEntry.yes) + tappedEntry.examples + listOf(snap.nurturer.shared.done)
                _uiState.value = _uiState.value.copy(
                    coachFoundItems = nextFound,
                    coachTargetIndex = -1,
                    coachRecastIndex = null,
                    coachRoundComplete = true,
                    coachPromptBn = snap.nurturer.shared.done.text,
                    coachPromptEn = snap.nurturer.shared.done.english,
                    coachPromptLine = null
                )
                applyCoachFeedback(
                    feedback = NurturerFeedbackState(
                        tone = FeedbackTone.CORRECT,
                        badge = "✓ All 6 found",
                        mainText = tappedEntry.yes.text,
                        mainGloss = tappedEntry.yes.english,
                        collocations = tappedEntry.examples,
                        followUp = "${snap.nurturer.shared.done.text} A new card is coming up…",
                        speechLines = lines,
                        toastVisible = true
                    ),
                    advanceAfterSpeech = true
                )
            } else {
                val nextEntry = nurturerEntryFor(snap, card, nextTarget)
                val askLine = nextEntry?.ask
                val lines = listOf(tappedEntry.yes) + tappedEntry.examples +
                    listOfNotNull(snap.nurturer.shared.next, askLine)
                _uiState.value = _uiState.value.copy(
                    coachFoundItems = nextFound,
                    coachTargetIndex = nextTarget,
                    coachRecastIndex = null,
                    coachPromptBn = askLine?.text.orEmpty(),
                    coachPromptEn = askLine?.english.orEmpty(),
                    coachPromptLine = askLine
                )
                applyCoachFeedback(
                    feedback = NurturerFeedbackState(
                        tone = FeedbackTone.CORRECT,
                        badge = "✓ Match",
                        mainText = tappedEntry.yes.text,
                        mainGloss = tappedEntry.yes.english,
                        collocations = tappedEntry.examples,
                        followUp = if (askLine != null) {
                            "${snap.nurturer.shared.next.text} “${askLine.text}” — ${askLine.english}"
                        } else "",
                        speechLines = lines,
                        toastVisible = true
                    ),
                    advanceAfterSpeech = false
                )
            }
            return
        }

        // Wrong picture -> Gentle GPA Recast (no point penalty!)
        val targetEntry = nurturerEntryFor(snap, card, state.coachTargetIndex)
        val lines = listOf(tappedEntry.recast) + tappedEntry.examples +
            listOfNotNull(snap.nurturer.shared.retry, targetEntry?.ask)

        _uiState.value = _uiState.value.copy(coachRecastIndex = itemIndex)
        coachRecastJob = viewModelScope.launch {
            delay(2200)
            _uiState.value = _uiState.value.copy(coachRecastIndex = null)
        }

        applyCoachFeedback(
            feedback = NurturerFeedbackState(
                tone = FeedbackTone.RECAST,
                badge = "💬 Not quite · no penalty",
                mainText = tappedEntry.recast.text,
                mainGloss = tappedEntry.recast.english,
                collocations = tappedEntry.examples,
                followUp = if (targetEntry != null) {
                    "${snap.nurturer.shared.retry.text} “${targetEntry.ask.text}” — ${targetEntry.ask.english}"
                } else "",
                speechLines = lines,
                toastVisible = true
            ),
            advanceAfterSpeech = false
        )
    }

    private fun applyCoachFeedback(feedback: NurturerFeedbackState, advanceAfterSpeech: Boolean) {
        val state = _uiState.value
        _uiState.value = state.copy(coachFeedback = feedback)
        showCoachToastBriefly()

        val cardSnapshotId = state.currentCard?.id
        var spoke = false
        if (state.autoVoice && feedback.speechLines.isNotEmpty()) {
            spoke = audioPlayer.playNurturerLines(
                snap = state.snapshot,
                lines = feedback.speechLines,
                slowMode = state.slowMode,
                onDone = {
                    if (advanceAfterSpeech) {
                        scheduleCoachAdvance(1400L, cardSnapshotId)
                    }
                }
            )
        }
        if (advanceAfterSpeech && !spoke) {
            scheduleCoachAdvance(4500L, cardSnapshotId)
        }
    }

    private fun showCoachToastBriefly() {
        coachToastJob?.cancel()
        if (_uiState.value.coachStripExpanded) return
        coachToastJob = viewModelScope.launch {
            delay(3200L)
            _uiState.value = _uiState.value.copy(
                coachFeedback = _uiState.value.coachFeedback.copy(toastVisible = false)
            )
        }
    }

    private fun scheduleCoachAdvance(delayMs: Long, expectedCardId: String?) {
        coachAdvanceJob?.cancel()
        coachAdvanceJob = viewModelScope.launch {
            delay(delayMs)
            val s = _uiState.value
            if (s.gameMode == GameMode.COACH && s.coachRoundComplete && s.currentCard?.id == expectedCardId) {
                showCard(nextCoachCardIndex())
            }
        }
    }

    fun revealAllCoachItems() {
        val state = _uiState.value
        if (state.gameMode != GameMode.COACH || state.coachRoundComplete) return
        val card = state.currentCard ?: return
        if (card.items.size != 6) return
        val revealed = state.snapshot.nurturer.display.revealed
        _uiState.value = state.copy(
            coachFoundItems = setOf(0, 1, 2, 3, 4, 5),
            coachTargetIndex = -1,
            coachRecastIndex = null,
            coachRoundComplete = true,
            coachPromptBn = state.snapshot.nurturer.shared.done.text,
            coachPromptEn = state.snapshot.nurturer.shared.done.english,
            coachFeedback = NurturerFeedbackState(
                tone = FeedbackTone.CORRECT,
                badge = "🌱 All 6 Pictures Revealed",
                mainText = revealed.text,
                mainGloss = revealed.english,
                followUp = "Tap any picture to hear its word and example.",
                toastVisible = false
            )
        )
    }

    fun setCoachStripExpanded(expanded: Boolean) {
        _uiState.value = _uiState.value.copy(
            coachStripExpanded = expanded,
            coachFeedback = if (expanded) _uiState.value.coachFeedback.copy(toastVisible = false) else _uiState.value.coachFeedback
        )
    }

    fun speakCoachPrompt(controlId: String = "coach-prompt") {
        val state = _uiState.value
        val line = state.coachPromptLine ?: return
        audioPlayer.playNurturerLines(
            snap = state.snapshot,
            lines = listOf(line),
            controlId = controlId,
            slowMode = state.slowMode
        )
    }

    fun speakNurturerLine(line: NurturerLine, controlId: String) {
        audioPlayer.playNurturerLines(
            snap = _uiState.value.snapshot,
            lines = listOf(line),
            controlId = controlId,
            slowMode = _uiState.value.slowMode
        )
    }

    fun speakNurturerFeedback(controlId: String) {
        val lines = if (_uiState.value.gameMode == GameMode.AUDIO_MATCH) {
            _uiState.value.audioMatchFeedback.speechLines
        } else {
            _uiState.value.coachFeedback.speechLines
        }
        if (lines.isEmpty()) return
        audioPlayer.playNurturerLines(
            snap = _uiState.value.snapshot,
            lines = lines,
            controlId = controlId,
            slowMode = _uiState.value.slowMode
        )
    }

    fun toggleSlowMode() {
        val next = !_uiState.value.slowMode
        preferences.nurturerSlowMode = next
        _uiState.value = _uiState.value.copy(slowMode = next)
    }

    fun toggleAutoVoice() {
        val next = !_uiState.value.autoVoice
        preferences.nurturerAutoVoice = next
        _uiState.value = _uiState.value.copy(autoVoice = next)
        if (!next) {
            audioPlayer.stop()
        } else if (_uiState.value.gameMode == GameMode.COACH) {
            val line = _uiState.value.coachPromptLine
            if (line != null) {
                audioPlayer.playNurturerLines(_uiState.value.snapshot, listOf(line), slowMode = _uiState.value.slowMode)
            }
        }
    }

    private fun nextCoachCardIndex(): Int {
        val state = _uiState.value
        val cards = state.cards
        if (cards.size <= 1) return 0
        fun eligible(idx: Int): Boolean {
            val c = cards[idx]
            return idx != state.cardIndex &&
                c.items.size == 6 &&
                (state.isOnline || mediaResolver.isCardLocallyReady(c))
        }

        var pool = cards.indices.filter { eligible(it) && !coachSeenCardIds.contains(cards[it].id) }
        if (pool.isEmpty()) {
            coachSeenCardIds.clear()
            state.currentCard?.id?.let { coachSeenCardIds.add(it) }
            pool = cards.indices.filter { eligible(it) }
        }
        if (pool.isEmpty()) {
            pool = cards.indices.filter { it != state.cardIndex && cards[it].items.size == 6 }
        }
        return if (pool.isNotEmpty()) pool[secureRandom.nextInt(pool.size)] else state.cardIndex
    }

    // --- Audio Match ---

    fun openGamePicker() {
        _uiState.value = _uiState.value.copy(showGamePicker = true)
    }

    fun closeGamePicker() {
        _uiState.value = _uiState.value.copy(showGamePicker = false)
    }

    fun startAudioMatch() {
        audioPlayer.stop()
        cancelCoachTimers()
        _uiState.value = _uiState.value.copy(
            gameMode = GameMode.AUDIO_MATCH,
            listeningHintsActive = false,
            showGamePicker = false,
            audioMatchScore = 0
        )
        startAudioMatchRound()
    }

    fun startAudioMatchRound() {
        audioMatchAdvanceJob?.cancel()
        audioMatchMismatchJob?.cancel()
        audioPlayer.stop()

        val state = _uiState.value
        val snap = state.snapshot
        val pool = buildAudioMatchPool(snap, state.cards, state.isOnline)
        val validKeys = pool.map { it.key }.toHashSet()
        seenAudioMatchKeys.retainAll(validKeys)

        var selected = chooseSixUniqueLabels(pool.filter { !seenAudioMatchKeys.contains(it.key) })
        if (selected.size < 6) {
            seenAudioMatchKeys.clear()
            selected = chooseSixUniqueLabels(pool)
        }
        selected.forEach { seenAudioMatchKeys.add(it.key) }

        if (selected.size < 6) {
            _uiState.value = _uiState.value.copy(
                audioMatchTiles = emptyList(),
                audioMatchPairsFound = 0,
                audioMatchRoundComplete = false,
                audioMatchSessionUsed = seenAudioMatchKeys.size,
                audioMatchSessionTotal = pool.size,
                audioMatchFeedback = NurturerFeedbackState(
                    tone = FeedbackTone.WRONG,
                    mainText = "Audio Match needs at least six recorded words."
                )
            )
            return
        }

        // Prefetch art + word audio for the 6 items
        selected.forEach { item ->
            viewModelScope.launch { mediaResolver.prefetchImage(item.front) }
        }

        val tiles = selected.flatMap { item ->
            listOf(
                AudioMatchTile(id = "audio-${item.key}", kind = AudioMatchTileKind.AUDIO, item = item),
                AudioMatchTile(id = "pic-${item.key}", kind = AudioMatchTileKind.PICTURE, item = item)
            )
        }.shuffled(secureRandom)

        _uiState.value = _uiState.value.copy(
            audioMatchTiles = tiles,
            selectedAudioTileId = null,
            selectedPictureTileId = null,
            audioMatchMismatchTileIds = emptySet(),
            audioMatchLocked = false,
            audioMatchPairsFound = 0,
            audioMatchRoundComplete = false,
            audioMatchSessionUsed = seenAudioMatchKeys.size,
            audioMatchSessionTotal = pool.size,
            audioMatchFeedback = NurturerFeedbackState(
                tone = FeedbackTone.NEUTRAL,
                badge = "🌱 Audio Match · Listen & Point",
                mainText = "Tap a speaker tile to hear a Bangla word, then tap its picture. A wrong match shows what that picture is, with no penalty."
            )
        )
    }

    fun onAudioMatchTileTapped(tile: AudioMatchTile) {
        val state = _uiState.value
        if (state.gameMode != GameMode.AUDIO_MATCH || state.audioMatchLocked || tile.isMatched) return
        val snap = state.snapshot

        if (tile.kind == AudioMatchTileKind.AUDIO) {
            val entry = nurturerEntryFor(snap, tile.item.cardId, tile.item.itemIndex)
            if (entry != null) {
                audioPlayer.playNurturerLines(
                    snap = snap,
                    lines = listOf(entry.word),
                    controlId = tile.id,
                    slowMode = state.slowMode
                )
            }
            val newAudioId = tile.id
            _uiState.value = state.copy(selectedAudioTileId = newAudioId)
            val picTile = state.audioMatchTiles.firstOrNull { it.id == state.selectedPictureTileId }
            if (picTile != null) {
                evaluateAudioMatchPair(tile, picTile)
            }
        } else {
            val newPicId = if (state.selectedPictureTileId == tile.id) null else tile.id
            _uiState.value = state.copy(selectedPictureTileId = newPicId)
            if (newPicId != null) {
                val audioTile = state.audioMatchTiles.firstOrNull { it.id == state.selectedAudioTileId }
                if (audioTile != null) {
                    evaluateAudioMatchPair(audioTile, tile)
                }
            }
        }
    }

    private fun evaluateAudioMatchPair(audioTile: AudioMatchTile, picTile: AudioMatchTile) {
        val state = _uiState.value
        val snap = state.snapshot
        val matched = audioTile.item.key == picTile.item.key

        if (matched) {
            val entry = nurturerEntryFor(snap, audioTile.item.cardId, audioTile.item.itemIndex) ?: return
            val updatedTiles = state.audioMatchTiles.map { t ->
                if (t.id == audioTile.id || t.id == picTile.id) t.copy(isMatched = true) else t
            }
            val nextPairs = state.audioMatchPairsFound + 1
            val nextScore = state.audioMatchScore + 1
            val doneRound = nextPairs == 6

            val speech = if (doneRound) {
                listOf(entry.yes) + entry.examples + listOf(snap.nurturer.shared.done)
            } else {
                listOf(entry.yes) + entry.examples
            }

            val feedback = if (doneRound) {
                NurturerFeedbackState(
                    tone = FeedbackTone.CORRECT,
                    badge = "✓ All 6 matched",
                    mainText = "${entry.yes.text} (+1)",
                    mainGloss = entry.yes.english,
                    collocations = entry.examples,
                    followUp = "Round complete! You matched all six pairs with $nextScore total point${if (nextScore == 1) "" else "s"}. The next six are coming up…",
                    speechLines = speech
                )
            } else {
                NurturerFeedbackState(
                    tone = FeedbackTone.CORRECT,
                    badge = "✓ Match · +1",
                    mainText = entry.yes.text,
                    mainGloss = entry.yes.english,
                    collocations = entry.examples,
                    followUp = "${6 - nextPairs} pair${if (6 - nextPairs == 1) "" else "s"} left in this round.",
                    speechLines = speech
                )
            }

            _uiState.value = state.copy(
                audioMatchTiles = updatedTiles,
                selectedAudioTileId = null,
                selectedPictureTileId = null,
                audioMatchPairsFound = nextPairs,
                audioMatchScore = nextScore,
                audioMatchRoundComplete = doneRound,
                audioMatchFeedback = feedback
            )

            val roundTilesRef = updatedTiles
            var spoke = false
            if (state.autoVoice) {
                spoke = audioPlayer.playNurturerLines(
                    snap = snap,
                    lines = speech,
                    slowMode = state.slowMode,
                    onDone = {
                        if (doneRound) scheduleNextAudioMatchRound(2200L, roundTilesRef)
                    }
                )
            }
            if (doneRound && !spoke) {
                scheduleNextAudioMatchRound(3200L, roundTilesRef)
            }
        } else {
            val wrongEntry = nurturerEntryFor(snap, picTile.item.cardId, picTile.item.itemIndex) ?: return
            val speech = listOf(wrongEntry.recast) + wrongEntry.examples
            _uiState.value = state.copy(
                audioMatchLocked = true,
                audioMatchMismatchTileIds = setOf(audioTile.id, picTile.id),
                audioMatchFeedback = NurturerFeedbackState(
                    tone = FeedbackTone.RECAST,
                    badge = "💬 Not quite · no penalty",
                    mainText = wrongEntry.recast.text,
                    mainGloss = wrongEntry.recast.english,
                    collocations = wrongEntry.examples,
                    followUp = "Try matching that sound again.",
                    speechLines = speech
                )
            )
            if (state.autoVoice) {
                audioPlayer.playNurturerLines(snap, speech, slowMode = state.slowMode)
            }
            audioMatchMismatchJob?.cancel()
            audioMatchMismatchJob = viewModelScope.launch {
                delay(900L)
                _uiState.value = _uiState.value.copy(
                    audioMatchLocked = false,
                    audioMatchMismatchTileIds = emptySet(),
                    selectedAudioTileId = null,
                    selectedPictureTileId = null
                )
            }
        }
    }

    private fun scheduleNextAudioMatchRound(delayMs: Long, expectedTiles: List<AudioMatchTile>) {
        audioMatchAdvanceJob?.cancel()
        audioMatchAdvanceJob = viewModelScope.launch {
            delay(delayMs)
            val s = _uiState.value
            if (s.gameMode == GameMode.AUDIO_MATCH && s.audioMatchRoundComplete && s.audioMatchTiles == expectedTiles) {
                startAudioMatchRound()
            }
        }
    }

    private fun buildAudioMatchPool(
        snap: DeckSnapshot,
        cards: List<CardEntry>,
        isOnline: Boolean
    ): List<AudioMatchItem> {
        val list = mutableListOf<AudioMatchItem>()
        for (card in cards) {
            if (!isOnline && !mediaResolver.isCardLocallyReady(card)) continue
            card.items.forEachIndexed { idx, item ->
                val entry = nurturerEntryFor(snap, card, idx)
                if (item.label.isNotBlank() && snap.hasNurturerRecording(entry?.word)) {
                    list += AudioMatchItem(
                        key = "${card.id}|$idx",
                        cardId = card.id,
                        itemIndex = idx,
                        label = item.label,
                        gloss = item.gloss,
                        front = card.front
                    )
                }
            }
        }
        return list
    }

    private fun chooseSixUniqueLabels(candidates: List<AudioMatchItem>): List<AudioMatchItem> {
        val seenLabels = HashSet<String>()
        val selected = mutableListOf<AudioMatchItem>()
        for (item in candidates.shuffled(secureRandom)) {
            val lk = item.label.trim().lowercase()
            if (seenLabels.add(lk)) {
                selected += item
                if (selected.size == 6) break
            }
        }
        return selected
    }

    fun endGame() {
        audioPlayer.stop()
        cancelCoachTimers()
        audioMatchAdvanceJob?.cancel()
        audioMatchMismatchJob?.cancel()
        _uiState.value = _uiState.value.copy(
            gameMode = GameMode.BROWSE,
            isQuestionSide = false,
            coachRecastIndex = null,
            coachStripExpanded = false
        )
    }

    // --- Search ---

    fun openSearch() {
        val state = _uiState.value
        if (state.gameMode == GameMode.AUDIO_MATCH) return
        _uiState.value = state.copy(showSearch = true)
        if (state.searchQuery.isNotBlank()) {
            updateSearchQuery(state.searchQuery)
        }
    }

    fun closeSearch() {
        audioPlayer.stop()
        _uiState.value = _uiState.value.copy(showSearch = false)
    }

    fun updateSearchQuery(query: String) {
        val trimmed = query.trim()
        val idx = searchIndex ?: withContextSyncBuildIndex(_uiState.value.snapshot).also { searchIndex = it }
        val results = if (trimmed.isEmpty()) {
            emptyList()
        } else {
            val found = SearchEngine.search(idx, trimmed, limit = 30).toMutableList()
            val num = trimmed.toIntOrNull()
            if (num != null && num in 1.._uiState.value.cards.size) {
                found.add(0, SearchEngine.SearchEntry(kind = SearchEngine.EntryKind.NUMBER, position = num))
            }
            found
        }
        _uiState.value = _uiState.value.copy(searchQuery = query, searchResults = results)
    }

    fun selectSearchResult(entry: SearchEngine.SearchEntry) {
        closeSearch()
        when (entry.kind) {
            SearchEngine.EntryKind.THEME -> chooseTheme(entry.themeId)
            SearchEngine.EntryKind.NUMBER -> showCard((entry.position - 1).coerceIn(0, maxOf(0, _uiState.value.cards.size - 1)))
            SearchEngine.EntryKind.CARD, SearchEngine.EntryKind.ITEM -> {
                var idx = _uiState.value.cards.indexOfFirst { it.id == entry.cardId }
                if (idx < 0 && _uiState.value.activeThemeId.isNotEmpty()) {
                    chooseTheme("")
                    idx = _uiState.value.cards.indexOfFirst { it.id == entry.cardId }
                }
                if (idx >= 0) {
                    val wordToPlay = if (entry.kind == SearchEngine.EntryKind.ITEM &&
                        _uiState.value.gameMode == GameMode.BROWSE &&
                        entry.hasAudio
                    ) entry.itemIndex else null
                    showCard(idx, playWordIndexAfter = wordToPlay)
                }
            }
        }
    }

    // --- Report Wizard ---

    fun openReportWizard() {
        _uiState.value = _uiState.value.copy(showReportWizard = true)
    }

    fun closeReportWizard() {
        voiceRecorder.stopRecording()
        voiceRecorder.stopPreview()
        _uiState.value = _uiState.value.copy(showReportWizard = false)
    }

    suspend fun submitReport(
        role: String,
        name: String,
        uiLang: String,
        kind: String,
        targetIndex: Int,
        category: String,
        faults: List<String>,
        usage: List<String>,
        region: String,
        suggestion: String,
        description: String,
        audioFile: File?
    ): ReportSubmitOutcome {
        val state = _uiState.value
        val card = state.currentCard ?: return ReportSubmitOutcome.Rejected("No card selected")
        val item = if (kind == "item") card.items.getOrNull(targetIndex) else null
        val snap = state.snapshot

        preferences.reporterRole = role
        preferences.reporterName = name
        preferences.reporterUiLang = uiLang

        val audioAttachment = audioFile?.let { f ->
            val b64 = voiceRecorder.encodeBase64(f)
            if (b64 != null) ReportAudioAttachment(mime = "audio/mp4", data = b64) else null
        }

        val payload = ReportPayload(
            schema = 1,
            card = ReportCardInfo(number = card.number, slug = card.id, title = card.title),
            target = ReportTargetInfo(
                kind = kind,
                index = if (targetIndex >= 0) targetIndex + 1 else null,
                id = item?.id ?: if (kind == "question") "q${targetIndex + 1}" else kind,
                label = item?.label ?: if (kind == "title") card.title else "",
                gloss = item?.gloss ?: "",
                question = if (kind == "question") card.questions.getOrNull(targetIndex).orEmpty() else "",
                audioSource = if (item != null) snap.audioIndex.sources[item.id].orEmpty() else ""
            ),
            category = category,
            details = ReportDetailsInfo(faults = faults, usage = usage, region = region),
            suggestion = suggestion.trim(),
            description = description.trim(),
            reporter = ReportReporterInfo(role = role, name = name.trim(), uiLanguage = uiLang),
            deck = ReportDeckInfo(audioVersion = snap.audioIndex.version, cards = snap.deck.cards.size),
            sentAt = Instant.now().toString(),
            audio = audioAttachment
        )

        val origin = Uri.parse(snap.syncManifest.remoteBaseUrl).let { u ->
            if (!u.scheme.isNullOrBlank() && !u.host.isNullOrBlank()) "${u.scheme}://${u.host}" else "https://bhalo-bhashay.com"
        }
        val outcome = app.reportRepository.submitReport(payload, origin)
        _uiState.value = _uiState.value.copy(queuedReportCount = app.reportRepository.queuedCount())
        return outcome
    }

    // --- About & Offline / OTA Sync ---

    fun openAbout() {
        _uiState.value = _uiState.value.copy(showAbout = true)
    }

    fun closeAbout() {
        _uiState.value = _uiState.value.copy(showAbout = false)
    }

    fun openOfflineSync() {
        _uiState.value = _uiState.value.copy(
            showOfflineSync = true,
            totalCacheBytes = mediaResolver.totalCacheBytes()
        )
        viewModelScope.launch {
            app.offlinePackManager.refreshStatuses(_uiState.value.snapshot)
        }
    }

    fun closeOfflineSync() {
        _uiState.value = _uiState.value.copy(showOfflineSync = false)
    }

    fun checkForWebUpdates() {
        if (_uiState.value.otaChecking) return
        _uiState.value = _uiState.value.copy(otaChecking = true, otaStatusMessage = "Checking bhalo-bhashay.com…")
        viewModelScope.launch {
            val res = app.otaSyncManager.checkAndSync(force = true)
            val msg = when (res) {
                is OtaSyncResult.Updated -> "Updated to version ${res.newVersion} (${res.cards} cards)."
                is OtaSyncResult.UpToDate -> "Already up to date (${res.cards} cards)."
                is OtaSyncResult.Failed -> "Sync failed: ${res.reason}"
            }
            if (res is OtaSyncResult.Updated) {
                onSnapshotLoaded(app.deckRepository.snapshot.value, initialLoad = false)
            }
            _uiState.value = _uiState.value.copy(otaChecking = false, otaStatusMessage = msg)
        }
    }

    fun downloadThemePack(themeId: String) {
        val snap = _uiState.value.snapshot
        viewModelScope.launch {
            app.offlinePackManager.downloadThemePack(snap, themeId)
            warmRandomLookahead()
        }
    }

    fun clearCachedMedia() {
        viewModelScope.launch(Dispatchers.IO) {
            mediaResolver.clearAllCachedMedia()
            app.offlinePackManager.refreshStatuses(_uiState.value.snapshot)
            _uiState.value = _uiState.value.copy(
                totalCacheBytes = mediaResolver.totalCacheBytes()
            )
            warmRandomLookahead()
        }
    }

    // --- Helpers ---

    private fun nurturerEntryFor(snap: DeckSnapshot, card: CardEntry, itemIndex: Int) =
        card.items.getOrNull(itemIndex)?.let { item ->
            snap.nurturer.cards[card.id]?.get(item.id)
        }

    private fun nurturerEntryFor(snap: DeckSnapshot, cardId: String, itemIndex: Int) =
        snap.deck.cards.firstOrNull { it.id == cardId }?.let { card ->
            nurturerEntryFor(snap, card, itemIndex)
        }

    private fun cancelCoachTimers() {
        coachRecastJob?.cancel()
        coachToastJob?.cancel()
        coachAdvanceJob?.cancel()
    }

    private fun showBanner(message: String) {
        bannerJob?.cancel()
        _uiState.value = _uiState.value.copy(statusBanner = message)
        bannerJob = viewModelScope.launch {
            delay(3000L)
            _uiState.value = _uiState.value.copy(statusBanner = null)
        }
    }

    override fun onCleared() {
        super.onCleared()
        audioPlayer.release()
        voiceRecorder.stopRecording()
        voiceRecorder.stopPreview()
    }
}
