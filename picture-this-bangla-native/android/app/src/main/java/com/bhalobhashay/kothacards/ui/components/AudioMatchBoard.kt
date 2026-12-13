package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.ImageLoader
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.MediaResolver
import com.bhalobhashay.kothacards.data.NurturerLine
import com.bhalobhashay.kothacards.ui.AudioMatchTile
import com.bhalobhashay.kothacards.ui.AudioMatchTileKind
import com.bhalobhashay.kothacards.ui.NurturerFeedbackState
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@Composable
fun AudioMatchBoard(
    tiles: List<AudioMatchTile>,
    selectedAudioTileId: String?,
    selectedPictureTileId: String?,
    mismatchTileIds: Set<String>,
    activeControlId: String?,
    pairsFound: Int,
    score: Int,
    sessionUsed: Int,
    sessionTotal: Int,
    roundComplete: Boolean,
    slowMode: Boolean,
    autoVoice: Boolean,
    feedback: NurturerFeedbackState,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    onTileTap: (AudioMatchTile) -> Unit,
    onNewSix: () -> Unit,
    onEndGame: () -> Unit,
    onSpeakLast: () -> Unit,
    onToggleSlow: () -> Unit,
    onToggleAuto: () -> Unit,
    onSpeakCollocation: (NurturerLine, String) -> Unit,
    modifier: Modifier = Modifier
) {
    val config = LocalConfiguration.current
    val columns = if (config.screenWidthDp >= 720) 4 else 3

    Surface(
        shape = RoundedCornerShape(24.dp),
        color = KothaColors.Surface,
        border = BorderStroke(1.dp, KothaColors.Border),
        shadowElevation = 10.dp,
        modifier = modifier
            .fillMaxSize()
            .padding(horizontal = 10.dp, vertical = 8.dp)
            .navigationBarsPadding()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Header
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = "Whole deck · $sessionUsed of $sessionTotal vocabulary items used",
                        color = KothaColors.Muted,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = "Audio Match",
                        color = KothaColors.Ink,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.ExtraBold
                    )
                }

                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    StatChip(label = "Pairs", value = "$pairsFound/6")
                    StatChip(label = "Score", value = if (score > 0) "+$score" else "$score")
                }
            }

            NurturerVoiceBar(
                speakLabel = "🔊 Hear feedback",
                slowMode = slowMode,
                autoVoice = autoVoice,
                onSpeak = onSpeakLast,
                onToggleSlow = onToggleSlow,
                onToggleAuto = onToggleAuto
            )

            // 12-tile Grid
            LazyVerticalGrid(
                columns = GridCells.Fixed(columns),
                contentPadding = PaddingValues(2.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
            ) {
                items(tiles, key = { it.id }) { tile ->
                    AudioMatchTileCard(
                        tile = tile,
                        isSelected = tile.id == selectedAudioTileId || tile.id == selectedPictureTileId,
                        isMismatch = mismatchTileIds.contains(tile.id),
                        isSpeaking = activeControlId == tile.id,
                        mediaResolver = mediaResolver,
                        imageLoader = imageLoader,
                        onClick = { onTileTap(tile) }
                    )
                }
            }

            NurturerFeedbackCard(
                feedback = feedback,
                snapshot = snapshot,
                activeControlId = activeControlId,
                onSpeakFeedback = onSpeakLast,
                onSpeakCollocation = onSpeakCollocation
            )

            // Bottom Actions
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                OutlinedButton(
                    onClick = onEndGame,
                    modifier = Modifier.weight(1f)
                ) {
                    Text("End game", fontWeight = FontWeight.Bold, color = KothaColors.Ink)
                }
                Button(
                    colors = ButtonDefaults.buttonColors(containerColor = KothaColors.Primary),
                    onClick = onNewSix,
                    modifier = Modifier.weight(1.4f)
                ) {
                    Text(
                        text = if (roundComplete) "Play another six →" else "New six words →",
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }
    }
}

@Composable
private fun StatChip(label: String, value: String) {
    Surface(
        shape = RoundedCornerShape(12.dp),
        color = KothaColors.SurfaceSoft,
        border = BorderStroke(1.dp, KothaColors.BorderSoft)
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
        ) {
            Text(label, color = KothaColors.Muted, fontSize = 10.sp, fontWeight = FontWeight.Bold)
            Text(value, color = KothaColors.Ink, fontSize = 14.sp, fontWeight = FontWeight.ExtraBold)
        }
    }
}

@Composable
private fun AudioMatchTileCard(
    tile: AudioMatchTile,
    isSelected: Boolean,
    isMismatch: Boolean,
    isSpeaking: Boolean,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    onClick: () -> Unit
) {
    val borderColor = when {
        tile.isMatched -> KothaColors.CorrectBorder
        isMismatch -> KothaColors.RecastBorder
        isSelected || isSpeaking -> KothaColors.Primary
        else -> KothaColors.Border
    }
    val bgColor = when {
        tile.isMatched -> KothaColors.CorrectBg
        isMismatch -> KothaColors.RecastBg
        isSelected || isSpeaking -> KothaColors.AccentSoft
        else -> KothaColors.Surface
    }

    Surface(
        shape = RoundedCornerShape(16.dp),
        color = bgColor,
        border = BorderStroke(if (isSelected || tile.isMatched || isMismatch) 2.5.dp else 1.5.dp, borderColor),
        shadowElevation = if (tile.isMatched) 1.dp else 3.dp,
        modifier = Modifier
            .aspectRatio(1f)
            .clip(RoundedCornerShape(16.dp))
            .clickable(enabled = !tile.isMatched, onClick = onClick)
    ) {
        Box(modifier = Modifier.fillMaxSize()) {
            if (tile.kind == AudioMatchTileKind.PICTURE) {
                val model = remember(tile.item.front) { mediaResolver.imageModel(tile.item.front) }
                CroppedCardItemImage(
                    imageModel = model,
                    imageLoader = imageLoader,
                    itemIndex = tile.item.itemIndex,
                    contentDescription = tile.item.label,
                    modifier = Modifier.fillMaxSize()
                )
            } else {
                Box(
                    contentAlignment = Alignment.Center,
                    modifier = Modifier
                        .fillMaxSize()
                        .background(bgColor)
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
                        contentDescription = "Listen to Bangla word",
                        tint = if (isSelected || isSpeaking) KothaColors.Primary else KothaColors.Ink,
                        modifier = Modifier.size(34.dp)
                    )
                }
            }

            // Type badge
            Surface(
                shape = RoundedCornerShape(999.dp),
                color = Color(0xD9FFFFFF),
                modifier = Modifier
                    .align(Alignment.TopStart)
                    .padding(5.dp)
            ) {
                Text(
                    text = if (tile.kind == AudioMatchTileKind.AUDIO) "Listen" else "Picture",
                    color = KothaColors.Muted,
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                )
            }

            if (tile.isMatched) {
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = Color(0xEBFFFFFF),
                    border = BorderStroke(1.dp, KothaColors.CorrectBorder),
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .padding(4.dp)
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        modifier = Modifier.padding(horizontal = 4.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = tile.item.label,
                            fontFamily = BengaliFontFamily,
                            color = KothaColors.CorrectInk,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            textAlign = TextAlign.Center
                        )
                        if (tile.item.gloss.isNotBlank()) {
                            Text(
                                text = tile.item.gloss,
                                color = KothaColors.Muted,
                                fontSize = 9.sp,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                textAlign = TextAlign.Center
                            )
                        }
                    }
                }
            }
        }
    }
}
