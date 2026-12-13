package com.bhalobhashay.kothacards.ui.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectVerticalDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.NurturerLine
import com.bhalobhashay.kothacards.ui.FeedbackTone
import com.bhalobhashay.kothacards.ui.NurturerFeedbackState
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@Composable
fun CoachTopStrip(
    promptBn: String,
    promptEn: String,
    foundCount: Int,
    expanded: Boolean,
    slowMode: Boolean,
    autoVoice: Boolean,
    feedback: NurturerFeedbackState,
    snapshot: DeckSnapshot,
    activeControlId: String?,
    onSetExpanded: (Boolean) -> Unit,
    onSpeakPrompt: () -> Unit,
    onToggleSlow: () -> Unit,
    onToggleAuto: () -> Unit,
    onSpeakFeedback: () -> Unit,
    onSpeakCollocation: (NurturerLine, String) -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Surface(
            shape = RoundedCornerShape(18.dp),
            color = KothaColors.Surface,
            border = BorderStroke(1.dp, KothaColors.Border),
            shadowElevation = 6.dp,
            modifier = Modifier
                .fillMaxWidth()
                .pointerInput(expanded) {
                    var totalDy = 0f
                    detectVerticalDragGestures(
                        onDragStart = { totalDy = 0f },
                        onVerticalDrag = { _, dragAmount -> totalDy += dragAmount },
                        onDragEnd = {
                            if (totalDy > 30f) onSetExpanded(true)
                            else if (totalDy < -30f) onSetExpanded(false)
                        }
                    )
                }
        ) {
            Column(modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)) {
                // Compact row: [🔊] [Bangla prompt] [▾]
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = KothaColors.SurfaceSoft,
                        border = BorderStroke(1.dp, KothaColors.Border),
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .clickable(onClick = onSpeakPrompt)
                    ) {
                        Text(
                            text = "🔊",
                            fontSize = 17.sp,
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 7.dp)
                        )
                    }

                    Text(
                        text = promptBn.ifEmpty { "শুনুন আর ছবিতে চাপ দিন" },
                        fontFamily = BengaliFontFamily,
                        color = KothaColors.Ink,
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis,
                        textAlign = TextAlign.Center,
                        modifier = Modifier
                            .weight(1f)
                            .clickable { onSetExpanded(!expanded) }
                    )

                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = KothaColors.SurfaceSoft,
                        border = BorderStroke(1.dp, KothaColors.Border),
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .clickable { onSetExpanded(!expanded) }
                    ) {
                        Text(
                            text = if (expanded) "▴" else "▾",
                            fontSize = 16.sp,
                            color = KothaColors.Ink,
                            modifier = Modifier.padding(horizontal = 11.dp, vertical = 7.dp)
                        )
                    }
                }

                // Expanded details: English gloss + voice bar + feedback + collocations
                AnimatedVisibility(visible = expanded) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 8.dp)
                            .verticalScroll(rememberScrollState()),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        if (promptEn.isNotBlank()) {
                            Text(
                                text = "$promptEn · $foundCount of 6 found",
                                color = KothaColors.Muted,
                                fontSize = 12.sp,
                                fontWeight = FontWeight.SemiBold,
                                textAlign = TextAlign.Center,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }

                        NurturerVoiceBar(
                            speakLabel = "🔊 Prompt",
                            slowMode = slowMode,
                            autoVoice = autoVoice,
                            onSpeak = onSpeakPrompt,
                            onToggleSlow = onToggleSlow,
                            onToggleAuto = onToggleAuto
                        )

                        NurturerFeedbackCard(
                            feedback = feedback,
                            snapshot = snapshot,
                            activeControlId = activeControlId,
                            onSpeakFeedback = onSpeakFeedback,
                            onSpeakCollocation = onSpeakCollocation
                        )
                    }
                }
            }
        }

        // Transient floating toast below compact strip
        AnimatedVisibility(
            visible = !expanded && feedback.toastVisible && feedback.mainText.isNotBlank(),
            enter = fadeIn() + slideInVertically { -it / 2 },
            exit = fadeOut() + slideOutVertically { -it / 2 }
        ) {
            val (bg, border, fg) = toneColors(feedback.tone)
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = bg,
                border = BorderStroke(1.dp, border),
                shadowElevation = 6.dp,
                modifier = Modifier
                    .padding(top = 6.dp)
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .clickable { onSetExpanded(true) }
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
                ) {
                    Text(
                        text = feedback.mainText,
                        fontFamily = BengaliFontFamily,
                        color = fg,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        textAlign = TextAlign.Center
                    )
                    if (feedback.mainGloss.isNotBlank()) {
                        Text(
                            text = feedback.mainGloss,
                            color = fg.copy(alpha = 0.85f),
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold,
                            textAlign = TextAlign.Center
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun CoachBottomPeek(
    cardTitle: String,
    foundCount: Int,
    roundComplete: Boolean,
    onRevealAll: () -> Unit,
    onNewCard: () -> Unit,
    onStopCoaching: () -> Unit
) {
    var sheetOpen by remember { mutableStateOf(false) }

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .navigationBarsPadding()
            .padding(bottom = 12.dp),
        contentAlignment = Alignment.Center
    ) {
        Surface(
            shape = RoundedCornerShape(999.dp),
            color = KothaColors.Surface,
            border = BorderStroke(1.dp, KothaColors.Border),
            shadowElevation = 6.dp,
            modifier = Modifier
                .clip(RoundedCornerShape(999.dp))
                .clickable { sheetOpen = true }
        ) {
            Row(
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text("▲", fontSize = 11.sp, color = KothaColors.Primary)
                Text(
                    text = "Menu · $foundCount/6 found",
                    color = KothaColors.Ink,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Bold
                )
            }
        }
    }

    if (sheetOpen) {
        @OptIn(ExperimentalMaterial3Api::class)
        ModalBottomSheet(
            onDismissRequest = { sheetOpen = false },
            containerColor = KothaColors.Surface
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 10.dp)
                    .navigationBarsPadding(),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    text = "$cardTitle · GPA Listen & Point",
                    fontFamily = BengaliFontFamily,
                    color = KothaColors.Primary,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "Coach Me!",
                    color = KothaColors.Ink,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.ExtraBold
                )
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(
                        text = "$foundCount of 6 found",
                        color = KothaColors.Muted,
                        fontSize = 13.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                    LinearProgressIndicator(
                        progress = { foundCount / 6f },
                        color = KothaColors.Primary,
                        trackColor = KothaColors.SurfaceSoft,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(8.dp)
                            .clip(RoundedCornerShape(999.dp))
                    )
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    OutlinedButton(
                        enabled = !roundComplete,
                        onClick = {
                            sheetOpen = false
                            onRevealAll()
                        },
                        modifier = Modifier.weight(1f)
                    ) {
                        Text("Reveal all items")
                    }
                    Button(
                        colors = ButtonDefaults.buttonColors(containerColor = KothaColors.Primary),
                        onClick = {
                            sheetOpen = false
                            onNewCard()
                        },
                        modifier = Modifier.weight(1f)
                    ) {
                        Text("New card →")
                    }
                }

                TextButton(
                    onClick = {
                        sheetOpen = false
                        onStopCoaching()
                    },
                    modifier = Modifier.align(Alignment.CenterHorizontally)
                ) {
                    Text("Stop coaching and browse cards", color = KothaColors.Muted, fontWeight = FontWeight.Bold)
                }
                Spacer(Modifier.height(6.dp))
            }
        }
    }
}

@Composable
fun NurturerVoiceBar(
    speakLabel: String,
    slowMode: Boolean,
    autoVoice: Boolean,
    onSpeak: () -> Unit,
    onToggleSlow: () -> Unit,
    onToggleAuto: () -> Unit
) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(6.dp, Alignment.CenterHorizontally)
    ) {
        VoicePill(label = speakLabel, active = false, onClick = onSpeak)
        VoicePill(
            label = if (slowMode) "🐢 Slower: On" else "🐢 Slower",
            active = slowMode,
            onClick = onToggleSlow
        )
        VoicePill(
            label = if (autoVoice) "🔊 Auto: On" else "Auto: Off",
            active = autoVoice,
            onClick = onToggleAuto
        )
    }
}

@Composable
private fun VoicePill(label: String, active: Boolean, onClick: () -> Unit) {
    Surface(
        shape = RoundedCornerShape(999.dp),
        color = if (active) KothaColors.Primary else KothaColors.SurfaceSoft,
        border = BorderStroke(1.dp, if (active) KothaColors.Primary else KothaColors.Border),
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .clickable(onClick = onClick)
    ) {
        Text(
            text = label,
            color = if (active) Color.White else KothaColors.Ink,
            fontSize = 12.sp,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun NurturerFeedbackCard(
    feedback: NurturerFeedbackState,
    snapshot: DeckSnapshot,
    activeControlId: String?,
    onSpeakFeedback: () -> Unit,
    onSpeakCollocation: (NurturerLine, String) -> Unit,
    modifier: Modifier = Modifier
) {
    val (bg, border, fg) = toneColors(feedback.tone)

    Surface(
        shape = RoundedCornerShape(14.dp),
        color = bg,
        border = BorderStroke(1.dp, border),
        modifier = modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier.padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            if (feedback.badge.isNotBlank() || feedback.speechLines.isNotEmpty()) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = feedback.badge.ifEmpty { "GPA Nurturer" },
                        color = fg,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.ExtraBold
                    )
                    if (feedback.speechLines.isNotEmpty()) {
                        Surface(
                            shape = RoundedCornerShape(999.dp),
                            color = KothaColors.Surface,
                            border = BorderStroke(1.dp, KothaColors.Border),
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .clickable(onClick = onSpeakFeedback)
                        ) {
                            Text(
                                text = "🔊 Listen",
                                color = KothaColors.Primary,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                            )
                        }
                    }
                }
            }

            if (feedback.mainText.isNotBlank()) {
                Text(
                    text = feedback.mainText,
                    fontFamily = BengaliFontFamily,
                    color = fg,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold
                )
            }
            if (feedback.mainGloss.isNotBlank()) {
                Text(
                    text = feedback.mainGloss,
                    color = fg.copy(alpha = 0.85f),
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Medium
                )
            }

            if (feedback.collocations.isNotEmpty()) {
                Text(
                    text = "We often say:",
                    color = KothaColors.Muted,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold
                )
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    feedback.collocations.forEachIndexed { idx, line ->
                        val playable = snapshot.hasNurturerRecording(line)
                        val ctrlId = "colloc-$idx-${line.id}"
                        val isPlaying = activeControlId == ctrlId
                        Surface(
                            shape = RoundedCornerShape(999.dp),
                            color = if (isPlaying) KothaColors.Primary else KothaColors.Surface,
                            border = BorderStroke(1.dp, if (isPlaying) KothaColors.Primary else KothaColors.Border),
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .then(if (playable) Modifier.clickable { onSpeakCollocation(line, ctrlId) } else Modifier)
                        ) {
                            Text(
                                text = "${if (playable) "🔊 " else ""}${line.text}",
                                fontFamily = BengaliFontFamily,
                                color = if (isPlaying) Color.White else KothaColors.Ink,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp)
                            )
                        }
                    }
                }
            }

            if (feedback.followUp.isNotBlank()) {
                Text(
                    text = feedback.followUp,
                    fontFamily = BengaliFontFamily,
                    color = KothaColors.Muted,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Medium
                )
            }
        }
    }
}

private fun toneColors(tone: FeedbackTone): Triple<Color, Color, Color> = when (tone) {
    FeedbackTone.CORRECT -> Triple(KothaColors.CorrectBg, KothaColors.CorrectBorder, KothaColors.CorrectInk)
    FeedbackTone.RECAST -> Triple(KothaColors.RecastBg, KothaColors.RecastBorder, KothaColors.RecastInk)
    FeedbackTone.WRONG -> Triple(KothaColors.WrongBg, KothaColors.WrongBorder, KothaColors.WrongInk)
    FeedbackTone.NEUTRAL -> Triple(KothaColors.SurfaceSoft, KothaColors.BorderSoft, KothaColors.Ink)
}
