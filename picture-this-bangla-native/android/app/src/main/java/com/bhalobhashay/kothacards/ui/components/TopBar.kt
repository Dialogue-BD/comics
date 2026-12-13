package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.ImageLoader
import coil.compose.AsyncImage
import com.bhalobhashay.kothacards.data.ThemeEntry
import com.bhalobhashay.kothacards.ui.GameMode
import com.bhalobhashay.kothacards.ui.theme.KothaColors

private const val WORDMARK_ASPECT = 920f / 275f

@Composable
fun TopBar(
    imageLoader: ImageLoader,
    gameMode: GameMode,
    activeTheme: ThemeEntry?,
    hintAvailable: Boolean,
    hintActive: Boolean,
    showDualToggle: Boolean,
    isDualActive: Boolean,
    isQuestionSide: Boolean,
    coachFoundCount: Int,
    audioMatchScore: Int,
    isOnline: Boolean,
    onLogoClick: () -> Unit,
    onToggleCoach: () -> Unit,
    onOpenThemes: () -> Unit,
    onOpenGames: () -> Unit,
    onToggleHints: () -> Unit,
    onToggleDual: () -> Unit,
    onOpenReport: () -> Unit,
    onOpenAbout: () -> Unit,
    onOpenOfflineSync: () -> Unit
) {
    var menuExpanded by remember { mutableStateOf(false) }
    val isCompact = LocalConfiguration.current.screenWidthDp < 600

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(KothaColors.Glass)
            .statusBarsPadding()
    ) {
        if (isCompact) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp, vertical = 7.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                BrandWordmarkBlock(
                    imageLoader = imageLoader,
                    wordmarkHeight = 28.dp,
                    onClick = onLogoClick
                )
                ReportMenuButton(
                    isOnline = isOnline,
                    expanded = menuExpanded,
                    onOpen = { menuExpanded = true },
                    onDismiss = { menuExpanded = false },
                    onOpenReport = onOpenReport,
                    onOpenAbout = onOpenAbout,
                    onOpenOfflineSync = onOpenOfflineSync
                )
            }

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(start = 14.dp, end = 14.dp, bottom = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                ActionPills(
                    gameMode = gameMode,
                    activeTheme = activeTheme,
                    hintAvailable = hintAvailable,
                    hintActive = hintActive,
                    showDualToggle = showDualToggle,
                    isDualActive = isDualActive,
                    onToggleCoach = onToggleCoach,
                    onOpenThemes = onOpenThemes,
                    onOpenGames = onOpenGames,
                    onToggleHints = onToggleHints,
                    onToggleDual = onToggleDual
                )
                SideStatusPill(
                    gameMode = gameMode,
                    isQuestionSide = isQuestionSide,
                    coachFoundCount = coachFoundCount,
                    audioMatchScore = audioMatchScore
                )
            }
        } else {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                BrandWordmarkBlock(
                    imageLoader = imageLoader,
                    wordmarkHeight = 32.dp,
                    onClick = onLogoClick
                )

                Row(
                    modifier = Modifier
                        .weight(1f, fill = false)
                        .horizontalScroll(rememberScrollState()),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    ActionPills(
                        gameMode = gameMode,
                        activeTheme = activeTheme,
                        hintAvailable = hintAvailable,
                        hintActive = hintActive,
                        showDualToggle = showDualToggle,
                        isDualActive = isDualActive,
                        onToggleCoach = onToggleCoach,
                        onOpenThemes = onOpenThemes,
                        onOpenGames = onOpenGames,
                        onToggleHints = onToggleHints,
                        onToggleDual = onToggleDual
                    )
                    ReportMenuButton(
                        isOnline = isOnline,
                        expanded = menuExpanded,
                        onOpen = { menuExpanded = true },
                        onDismiss = { menuExpanded = false },
                        onOpenReport = onOpenReport,
                        onOpenAbout = onOpenAbout,
                        onOpenOfflineSync = onOpenOfflineSync
                    )
                    SideStatusPill(
                        gameMode = gameMode,
                        isQuestionSide = isQuestionSide,
                        coachFoundCount = coachFoundCount,
                        audioMatchScore = audioMatchScore
                    )
                }
            }
        }
        HorizontalDivider(thickness = 1.dp, color = KothaColors.BorderSoft)
    }
}

@Composable
private fun BrandWordmarkBlock(
    imageLoader: ImageLoader,
    wordmarkHeight: Dp,
    onClick: () -> Unit
) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier
            .clip(RoundedCornerShape(8.dp))
            .clickable(onClick = onClick)
            .padding(end = 6.dp)
    ) {
        AsyncImage(
            model = "file:///android_asset/kotha/brand/svg/02A-Bhalo-Bhashay-Logo-No-Tagline-On-Light.svg",
            imageLoader = imageLoader,
            contentDescription = "Bhalo Bhashay",
            contentScale = ContentScale.Fit,
            modifier = Modifier
                .height(wordmarkHeight)
                .aspectRatio(WORDMARK_ASPECT)
        )
        Spacer(Modifier.width(8.dp))
        Text(
            text = "Kotha Cards",
            color = KothaColors.PrimaryHover,
            fontSize = 13.sp,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Spacer(Modifier.width(4.dp))
        Surface(
            shape = RoundedCornerShape(999.dp),
            color = KothaColors.BetaBg,
            border = BorderStroke(1.dp, KothaColors.BetaBorder)
        ) {
            Text(
                text = "BETA",
                color = KothaColors.BetaInk,
                fontSize = 9.sp,
                fontWeight = FontWeight.ExtraBold,
                letterSpacing = 0.5.sp,
                modifier = Modifier.padding(horizontal = 5.dp, vertical = 1.dp)
            )
        }
    }
}

@Composable
private fun ActionPills(
    gameMode: GameMode,
    activeTheme: ThemeEntry?,
    hintAvailable: Boolean,
    hintActive: Boolean,
    showDualToggle: Boolean,
    isDualActive: Boolean,
    onToggleCoach: () -> Unit,
    onOpenThemes: () -> Unit,
    onOpenGames: () -> Unit,
    onToggleHints: () -> Unit,
    onToggleDual: () -> Unit
) {
    TopPillButton(
        icon = "🌱",
        label = if (gameMode == GameMode.COACH) "Stop coaching" else "Coach Me!",
        active = gameMode == GameMode.COACH,
        accentCoach = true,
        onClick = onToggleCoach
    )
    TopPillButton(
        icon = activeTheme?.emoji ?: "🗂️",
        label = activeTheme?.en ?: "Themes",
        active = activeTheme != null,
        onClick = onOpenThemes
    )
    TopPillButton(
        icon = "🎯",
        label = "Games",
        active = gameMode == GameMode.AUDIO_MATCH,
        onClick = onOpenGames
    )
    if (hintAvailable && gameMode == GameMode.BROWSE) {
        TopPillButton(
            icon = "👂",
            label = "Hint",
            active = hintActive,
            onClick = onToggleHints
        )
    }
    if (showDualToggle && gameMode == GameMode.BROWSE) {
        TopPillButton(
            icon = if (isDualActive) "🎴" else "👥",
            label = if (isDualActive) "Flip Card" else "Side by Side",
            active = isDualActive,
            onClick = onToggleDual
        )
    }
}

@Composable
private fun ReportMenuButton(
    isOnline: Boolean,
    expanded: Boolean,
    onOpen: () -> Unit,
    onDismiss: () -> Unit,
    onOpenReport: () -> Unit,
    onOpenAbout: () -> Unit,
    onOpenOfflineSync: () -> Unit
) {
    Box {
        TopPillButton(
            icon = "⚑",
            label = if (!isOnline) "Offline" else null,
            active = expanded,
            onClick = onOpen
        )
        DropdownMenu(
            expanded = expanded,
            onDismissRequest = onDismiss,
            containerColor = KothaColors.Surface
        ) {
            DropdownMenuItem(
                text = { Text("⚑  Report a problem with this card", fontWeight = FontWeight.SemiBold, color = KothaColors.Ink) },
                onClick = {
                    onDismiss()
                    onOpenReport()
                }
            )
            DropdownMenuItem(
                text = { Text("ℹ︎  About Bhalo Bhashay", fontWeight = FontWeight.SemiBold, color = KothaColors.Ink) },
                onClick = {
                    onDismiss()
                    onOpenAbout()
                }
            )
            DropdownMenuItem(
                text = {
                    val suffix = if (!isOnline) " (Offline)" else ""
                    Text("⬇  Offline packs & Web sync$suffix", fontWeight = FontWeight.SemiBold, color = KothaColors.Ink)
                },
                onClick = {
                    onDismiss()
                    onOpenOfflineSync()
                }
            )
        }
    }
}

@Composable
private fun SideStatusPill(
    gameMode: GameMode,
    isQuestionSide: Boolean,
    coachFoundCount: Int,
    audioMatchScore: Int
) {
    val pillText = when (gameMode) {
        GameMode.COACH -> "$coachFoundCount/6 found"
        GameMode.AUDIO_MATCH -> "Score $audioMatchScore"
        GameMode.BROWSE -> if (isQuestionSide) "Question side" else "Picture side"
    }
    Surface(
        shape = RoundedCornerShape(999.dp),
        color = KothaColors.SurfaceSoft,
        border = BorderStroke(1.dp, KothaColors.BorderSoft)
    ) {
        Text(
            text = pillText,
            color = KothaColors.Muted,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
        )
    }
}

@Composable
private fun TopPillButton(
    icon: String,
    label: String?,
    active: Boolean,
    accentCoach: Boolean = false,
    onClick: () -> Unit
) {
    val bg = when {
        active -> KothaColors.Primary
        accentCoach -> KothaColors.AccentSoft
        else -> KothaColors.Surface
    }
    val fg = when {
        active -> Color.White
        accentCoach -> KothaColors.PrimaryHover
        else -> KothaColors.Ink
    }
    val borderColor = when {
        active -> KothaColors.Primary
        accentCoach -> KothaColors.AccentBorder
        else -> KothaColors.BorderSoft
    }

    Surface(
        shape = RoundedCornerShape(999.dp),
        color = bg,
        border = BorderStroke(1.dp, borderColor),
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = if (label != null) 10.dp else 9.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            Text(text = icon, fontSize = 13.sp)
            if (label != null) {
                Text(
                    text = label,
                    color = fg,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1
                )
            }
        }
    }
}
