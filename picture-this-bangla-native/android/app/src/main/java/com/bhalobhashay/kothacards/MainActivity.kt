package com.bhalobhashay.kothacards

import android.content.Intent
import android.content.res.Configuration
import android.media.AudioManager
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.bhalobhashay.kothacards.ui.GameMode
import com.bhalobhashay.kothacards.ui.KothaUiState
import com.bhalobhashay.kothacards.ui.KothaViewModel
import com.bhalobhashay.kothacards.ui.components.AboutScreen
import com.bhalobhashay.kothacards.ui.components.AudioMatchBoard
import com.bhalobhashay.kothacards.ui.components.CoachBottomPeek
import com.bhalobhashay.kothacards.ui.components.CoachTopStrip
import com.bhalobhashay.kothacards.ui.components.DualCardStage
import com.bhalobhashay.kothacards.ui.components.FlippableCard
import com.bhalobhashay.kothacards.ui.components.FooterBar
import com.bhalobhashay.kothacards.ui.components.OfflineSyncSheet
import com.bhalobhashay.kothacards.ui.components.ReportWizardDialog
import com.bhalobhashay.kothacards.ui.components.SearchSheet
import com.bhalobhashay.kothacards.ui.components.ThemePickerSheet
import com.bhalobhashay.kothacards.ui.components.TopBar
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaCardsTheme
import com.bhalobhashay.kothacards.ui.theme.KothaColors

class MainActivity : ComponentActivity() {

    private val viewModel: KothaViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        volumeControlStream = AudioManager.STREAM_MUSIC

        setContent {
            KothaCardsTheme {
                val state by viewModel.uiState.collectAsStateWithLifecycle()

                LaunchedEffect(state.isLoaded, intent?.data) {
                    if (state.isLoaded && intent?.data != null) {
                        viewModel.handleIncomingUri(intent.data)
                    }
                }

                KothaCardsRootScreen(state = state, viewModel = viewModel)
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        viewModel.handleIncomingUri(intent.data)
    }
}

@Composable
private fun KothaCardsRootScreen(
    state: KothaUiState,
    viewModel: KothaViewModel
) {
    val app = androidx.compose.ui.platform.LocalContext.current.applicationContext as KothaCardsApplication
    val config = LocalConfiguration.current
    val isLandscape = config.orientation == Configuration.ORIENTATION_LANDSCAPE && config.screenWidthDp >= 580
    val isDualActive = state.dualPreferred && isLandscape && state.gameMode == GameMode.BROWSE

    BackHandler(enabled = state.showAbout || state.showSearch || state.showReportWizard || state.showThemePicker || state.showGamePicker || state.showOfflineSync || state.gameMode != GameMode.BROWSE) {
        when {
            state.showAbout -> viewModel.closeAbout()
            state.showReportWizard -> viewModel.closeReportWizard()
            state.showSearch -> viewModel.closeSearch()
            state.showThemePicker -> viewModel.closeThemePicker()
            state.showGamePicker -> viewModel.closeGamePicker()
            state.showOfflineSync -> viewModel.closeOfflineSync()
            state.gameMode != GameMode.BROWSE -> viewModel.endGame()
        }
    }

    if (state.showAbout) {
        AboutScreen(
            imageLoader = app.imageLoader,
            onBack = viewModel::closeAbout
        )
        return
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .drawBehind {
                // Linear 145deg warm paper background + radial sage glow
                drawRect(
                    brush = Brush.linearGradient(
                        colors = listOf(KothaColors.Paper, KothaColors.BgMid, KothaColors.BgWarm),
                        start = Offset(0f, 0f),
                        end = Offset(size.width, size.height)
                    )
                )
                drawRect(
                    brush = Brush.radialGradient(
                        colors = listOf(KothaColors.BgRadialGreen.copy(alpha = 0.85f), Color.Transparent),
                        center = Offset(size.width * 0.5f, size.height * 0.27f),
                        radius = maxOf(size.width, size.height) * 0.57f
                    )
                )
            }
    ) {
        if (!state.isLoaded || state.currentCard == null) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                CircularProgressIndicator(color = KothaColors.Primary)
            }
            return@Box
        }

        val currentCard = state.currentCard!!
        val activeTheme = state.snapshot.themeById[state.activeThemeId]
        val hintAvailable = state.snapshot.cardHasAllWordAudio(currentCard)

        Column(modifier = Modifier.fillMaxSize()) {
            TopBar(
                imageLoader = app.imageLoader,
                gameMode = state.gameMode,
                activeTheme = activeTheme,
                hintAvailable = hintAvailable,
                hintActive = state.listeningHintsActive,
                showDualToggle = isLandscape,
                isDualActive = isDualActive,
                isQuestionSide = state.isQuestionSide,
                coachFoundCount = state.coachFoundItems.size,
                audioMatchScore = state.audioMatchScore,
                isOnline = state.isOnline,
                onLogoClick = {
                    if (state.gameMode != GameMode.BROWSE) viewModel.endGame()
                    else viewModel.openAbout()
                },
                onToggleCoach = viewModel::toggleCoachMode,
                onOpenThemes = viewModel::openThemePicker,
                onOpenGames = viewModel::openGamePicker,
                onToggleHints = viewModel::toggleListeningHints,
                onToggleDual = viewModel::toggleDualView,
                onOpenReport = viewModel::openReportWizard,
                onOpenAbout = viewModel::openAbout,
                onOpenOfflineSync = viewModel::openOfflineSync
            )

            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
            ) {
                if (state.gameMode == GameMode.AUDIO_MATCH) {
                    AudioMatchBoard(
                        tiles = state.audioMatchTiles,
                        selectedAudioTileId = state.selectedAudioTileId,
                        selectedPictureTileId = state.selectedPictureTileId,
                        mismatchTileIds = state.audioMatchMismatchTileIds,
                        activeControlId = state.activeControlId,
                        pairsFound = state.audioMatchPairsFound,
                        score = state.audioMatchScore,
                        sessionUsed = state.audioMatchSessionUsed,
                        sessionTotal = state.audioMatchSessionTotal,
                        roundComplete = state.audioMatchRoundComplete,
                        slowMode = state.slowMode,
                        autoVoice = state.autoVoice,
                        feedback = state.audioMatchFeedback,
                        snapshot = state.snapshot,
                        mediaResolver = viewModel.mediaResolver,
                        imageLoader = app.imageLoader,
                        onTileTap = viewModel::onAudioMatchTileTapped,
                        onNewSix = viewModel::startAudioMatchRound,
                        onEndGame = viewModel::endGame,
                        onSpeakLast = { viewModel.speakNurturerFeedback("audio-match-last") },
                        onToggleSlow = viewModel::toggleSlowMode,
                        onToggleAuto = viewModel::toggleAutoVoice,
                        onSpeakCollocation = viewModel::speakNurturerLine
                    )
                } else {
                    Column(modifier = Modifier.fillMaxSize()) {
                        if (state.gameMode == GameMode.COACH) {
                            Spacer(Modifier.height(66.dp))
                        }

                        // Card Stage
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxWidth()
                                .padding(horizontal = 14.dp, vertical = 6.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            if (isDualActive) {
                                DualCardStage(
                                    card = currentCard,
                                    snapshot = state.snapshot,
                                    mediaResolver = viewModel.mediaResolver,
                                    imageLoader = app.imageLoader,
                                    listeningHintsActive = state.listeningHintsActive,
                                    activeControlId = state.activeControlId,
                                    activeHighlightItemIndex = state.activeHighlightItemIndex,
                                    onPlayTitle = viewModel::playTitleAudio,
                                    onPlayItem = viewModel::playItemAudio,
                                    onPlayQuestion = viewModel::playQuestionAudio
                                )
                            } else {
                                FlippableCard(
                                    card = currentCard,
                                    snapshot = state.snapshot,
                                    mediaResolver = viewModel.mediaResolver,
                                    imageLoader = app.imageLoader,
                                    isQuestionSide = state.isQuestionSide,
                                    flipDirection = state.flipDirection,
                                    flipTriggerCount = state.flipTriggerCount,
                                    gameMode = state.gameMode,
                                    listeningHintsActive = state.listeningHintsActive,
                                    activeControlId = state.activeControlId,
                                    activeHighlightItemIndex = state.activeHighlightItemIndex,
                                    coachGeometry = state.coachGeometry,
                                    coachFoundItems = state.coachFoundItems,
                                    coachRecastIndex = state.coachRecastIndex,
                                    onFlip = viewModel::flipCard,
                                    onPlayTitle = viewModel::playTitleAudio,
                                    onPlayItem = viewModel::playItemAudio,
                                    onPlayQuestion = viewModel::playQuestionAudio,
                                    onCoachTileTap = viewModel::onCoachTileTapped,
                                    modifier = Modifier.fillMaxHeight()
                                )
                            }
                        }

                        // Bottom Chrome
                        if (state.gameMode == GameMode.COACH) {
                            CoachBottomPeek(
                                cardTitle = currentCard.title,
                                foundCount = state.coachFoundItems.size,
                                roundComplete = state.coachRoundComplete,
                                onRevealAll = viewModel::revealAllCoachItems,
                                onNewCard = viewModel::newRandomCard,
                                onStopCoaching = viewModel::endGame
                            )
                        } else {
                            FooterBar(
                                cardNumberOneBased = state.cardIndex + 1,
                                totalCards = state.cards.size,
                                isDualActive = isDualActive,
                                poolStats = state.poolStats,
                                onPrev = viewModel::prevCard,
                                onRandom = viewModel::newRandomCard,
                                onNext = viewModel::nextCard,
                                onOpenSearch = viewModel::openSearch,
                                onJumpToCard = viewModel::jumpToCardPosition
                            )
                        }
                    }

                    // Coach top strip overlays the top of stage cleanly (allowing expansion without shifting card)
                    if (state.gameMode == GameMode.COACH) {
                        CoachTopStrip(
                            promptBn = state.coachPromptBn,
                            promptEn = state.coachPromptEn,
                            foundCount = state.coachFoundItems.size,
                            expanded = state.coachStripExpanded,
                            slowMode = state.slowMode,
                            autoVoice = state.autoVoice,
                            feedback = state.coachFeedback,
                            snapshot = state.snapshot,
                            activeControlId = state.activeControlId,
                            onSetExpanded = viewModel::setCoachStripExpanded,
                            onSpeakPrompt = { viewModel.speakCoachPrompt("coach-prompt") },
                            onToggleSlow = viewModel::toggleSlowMode,
                            onToggleAuto = viewModel::toggleAutoVoice,
                            onSpeakFeedback = { viewModel.speakNurturerFeedback("coach-feedback") },
                            onSpeakCollocation = viewModel::speakNurturerLine,
                            modifier = Modifier.align(Alignment.TopCenter)
                        )
                    }
                }
            }
        }

        // Transient status banner
        AnimatedVisibility(
            visible = !state.statusBanner.isNullOrBlank(),
            enter = fadeIn(),
            exit = fadeOut(),
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .padding(bottom = 94.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(999.dp),
                color = KothaColors.Ink,
                shadowElevation = 6.dp
            ) {
                Text(
                    text = state.statusBanner.orEmpty(),
                    color = Color.White,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)
                )
            }
        }
    }

    // --- Modals & Sheets ---

    if (state.showGamePicker) {
        Dialog(onDismissRequest = viewModel::closeGamePicker) {
            Surface(
                shape = RoundedCornerShape(22.dp),
                color = KothaColors.Surface,
                border = BorderStroke(1.dp, KothaColors.Border),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Choose a game", color = KothaColors.Ink, fontSize = 20.sp, fontWeight = FontWeight.ExtraBold)
                        IconButton(onClick = viewModel::closeGamePicker) {
                            Icon(Icons.Rounded.Close, contentDescription = "Close", tint = KothaColors.Muted)
                        }
                    }
                    Text(
                        text = "Practise listening to the Bangla words on these cards. More games will be added as the deck grows.",
                        color = KothaColors.Muted,
                        fontSize = 13.sp
                    )
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = KothaColors.SurfaceSoft,
                        border = BorderStroke(1.dp, KothaColors.Border),
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .clickable(onClick = viewModel::startAudioMatch)
                    ) {
                        Column(
                            modifier = Modifier.padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text("অ", fontFamily = BengaliFontFamily, fontSize = 24.sp, fontWeight = FontWeight.Bold, color = KothaColors.Primary)
                            Text("Audio Match · GPA Nurturer", color = KothaColors.Ink, fontSize = 15.sp, fontWeight = FontWeight.ExtraBold)
                            Text(
                                text = "Match six spoken Bangla words to their pictures and hear an example for each one.",
                                color = KothaColors.Muted,
                                fontSize = 13.sp
                            )
                        }
                    }
                }
            }
        }
    }

    if (state.showThemePicker) {
        ThemePickerSheet(
            snapshot = state.snapshot,
            activeThemeId = state.activeThemeId,
            packStatuses = state.themePackStatuses,
            isOnline = state.isOnline,
            onSelectTheme = viewModel::chooseTheme,
            onDownloadTheme = viewModel::downloadThemePack,
            onDismiss = viewModel::closeThemePicker
        )
    }

    if (state.showSearch) {
        SearchSheet(
            query = state.searchQuery,
            results = state.searchResults,
            activeThemeName = state.snapshot.themeById[state.activeThemeId]?.en,
            totalCardsInView = state.cards.size,
            snapshot = state.snapshot,
            mediaResolver = viewModel.mediaResolver,
            imageLoader = app.imageLoader,
            activeControlId = state.activeControlId,
            onQueryChange = viewModel::updateSearchQuery,
            onSelectResult = viewModel::selectSearchResult,
            onPlayItem = { entry, ctrlId ->
                val path = state.snapshot.wordAudioPath(entry.itemId)
                if (path != null) {
                    viewModel.audioPlayer.playSingleClip(path, controlId = ctrlId)
                }
            },
            onDismiss = viewModel::closeSearch
        )
    }

    if (state.showReportWizard && state.currentCard != null) {
        ReportWizardDialog(
            card = state.currentCard!!,
            snapshot = state.snapshot,
            mediaResolver = viewModel.mediaResolver,
            imageLoader = app.imageLoader,
            preferences = viewModel.preferences,
            voiceRecorder = viewModel.voiceRecorder,
            onPlayItem = { idx -> viewModel.playItemAudio(idx, "report-item-$idx") },
            onSubmit = viewModel::submitReport,
            onDismiss = viewModel::closeReportWizard
        )
    }

    if (state.showOfflineSync) {
        OfflineSyncSheet(
            snapshot = state.snapshot,
            packStatuses = state.themePackStatuses,
            isOnline = state.isOnline,
            otaChecking = state.otaChecking,
            otaStatusMessage = state.otaStatusMessage,
            totalCacheBytes = state.totalCacheBytes,
            queuedReportCount = state.queuedReportCount,
            onCheckUpdates = viewModel::checkForWebUpdates,
            onDownloadTheme = viewModel::downloadThemePack,
            onClearCache = viewModel::clearCachedMedia,
            onDismiss = viewModel::closeOfflineSync
        )
    }
}
