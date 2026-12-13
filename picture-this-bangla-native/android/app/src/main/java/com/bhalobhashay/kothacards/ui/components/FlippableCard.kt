package com.bhalobhashay.kothacards.ui.components

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.ImageLoader
import coil.compose.AsyncImage
import com.bhalobhashay.kothacards.data.CardEntry
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.MediaResolver
import com.bhalobhashay.kothacards.domain.CoachTileCalculator
import com.bhalobhashay.kothacards.ui.GameMode
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaColors
import kotlinx.coroutines.launch
import kotlin.math.abs

const val CARD_ASPECT_RATIO = 0.6470588f

@Composable
fun FlippableCard(
    card: CardEntry,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    isQuestionSide: Boolean,
    flipDirection: Int,
    flipTriggerCount: Int,
    gameMode: GameMode,
    listeningHintsActive: Boolean,
    activeControlId: String?,
    activeHighlightItemIndex: Int?,
    coachGeometry: CoachTileCalculator.TileGeometry?,
    coachFoundItems: Set<Int>,
    coachRecastIndex: Int?,
    onFlip: (Int) -> Unit,
    onPlayTitle: (String) -> Unit,
    onPlayItem: (Int, String) -> Unit,
    onPlayQuestion: (Int, String) -> Unit,
    onCoachTileTap: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val haptic = LocalHapticFeedback.current
    val scope = rememberCoroutineScope()
    val density = LocalDensity.current.density

    val settledAngle = remember { mutableFloatStateOf(0f) }
    val lastProcessedFlipTrigger = remember { mutableIntStateOf(flipTriggerCount) }
    val animAngle = remember { Animatable(0f) }
    var dragX by remember { mutableFloatStateOf(0f) }
    var isDragging by remember { mutableStateOf(false) }

    // Reset to front face cleanly when switching cards
    LaunchedEffect(card.id) {
        settledAngle.floatValue = 0f
        lastProcessedFlipTrigger.intValue = flipTriggerCount
        isDragging = false
        dragX = 0f
        animAngle.snapTo(0f)
    }

    // Animate to exact 180-degree multiple whenever flipTriggerCount advances
    LaunchedEffect(flipTriggerCount) {
        if (flipTriggerCount != lastProcessedFlipTrigger.intValue) {
            lastProcessedFlipTrigger.intValue = flipTriggerCount
            settledAngle.floatValue += if (flipDirection < 0) -180f else 180f
            isDragging = false
            dragX = 0f
            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
            animAngle.animateTo(
                targetValue = settledAngle.floatValue,
                animationSpec = spring(dampingRatio = 0.80f, stiffness = Spring.StiffnessMediumLow)
            )
        }
    }

    // Handle non-flip state transitions (e.g., turning on Listening Hints forces front face)
    LaunchedEffect(isQuestionSide) {
        val settledMod = ((settledAngle.floatValue % 360f) + 360f) % 360f
        val settledBack = settledMod in 90f..270f
        if (!isDragging && settledBack != isQuestionSide) {
            settledAngle.floatValue += 180f
            animAngle.animateTo(
                targetValue = settledAngle.floatValue,
                animationSpec = spring(dampingRatio = 0.80f, stiffness = Spring.StiffnessMediumLow)
            )
        }
    }

    val normalizedMod = ((animAngle.value % 360f) + 360f) % 360f
    val showingBack = normalizedMod in 90f..270f
    val canFlip = gameMode == GameMode.BROWSE

    Box(
        modifier = modifier
            .aspectRatio(CARD_ASPECT_RATIO)
            .then(
                if (canFlip) {
                    Modifier
                        .pointerInput(card.id, canFlip) {
                            detectTapGestures(onTap = { onFlip(1) })
                        }
                        .pointerInput(card.id, canFlip) {
                            val velocityTracker = VelocityTracker()
                            detectHorizontalDragGestures(
                                onDragStart = {
                                    velocityTracker.resetTracking()
                                    isDragging = true
                                    dragX = 0f
                                },
                                onHorizontalDrag = { change, dragAmount ->
                                    change.consume()
                                    velocityTracker.addPosition(change.uptimeMillis, change.position)
                                    dragX += dragAmount
                                    val cardW = size.width.toFloat().coerceAtLeast(210f)
                                    val rotation = (dragX * (180f / (cardW * 0.72f))).coerceIn(-118f, 118f)
                                    scope.launch {
                                        animAngle.snapTo(settledAngle.floatValue + rotation)
                                    }
                                },
                                onDragEnd = {
                                    val cardW = size.width.toFloat().coerceAtLeast(210f)
                                    val velocityX = velocityTracker.calculateVelocity().x
                                    val committed = abs(dragX) > minOf(72f * density, cardW * 0.18f) ||
                                        abs(velocityX) > 500f
                                    val dir = if (dragX < 0f || (dragX == 0f && velocityX < 0f)) -1 else 1
                                    isDragging = false
                                    dragX = 0f
                                    if (committed) {
                                        onFlip(dir)
                                    } else {
                                        scope.launch {
                                            animAngle.animateTo(
                                                settledAngle.floatValue,
                                                spring(dampingRatio = 0.8f, stiffness = Spring.StiffnessMedium)
                                            )
                                        }
                                    }
                                },
                                onDragCancel = {
                                    isDragging = false
                                    dragX = 0f
                                    scope.launch {
                                        animAngle.animateTo(
                                            settledAngle.floatValue,
                                            spring(dampingRatio = 0.8f, stiffness = Spring.StiffnessMedium)
                                        )
                                    }
                                }
                            )
                        }
                } else {
                    Modifier
                }
            )
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer {
                    rotationY = animAngle.value
                    translationX = dragX * 0.12f
                    rotationZ = (dragX * 0.012f).coerceIn(-2.2f, 2.2f)
                    cameraDistance = 14f * density
                }
                .shadow(18.dp, RoundedCornerShape(20.dp), ambientColor = KothaColors.Primary, spotColor = KothaColors.Ink)
                .clip(RoundedCornerShape(20.dp))
                .background(Color.White)
                .border(1.dp, KothaColors.BorderSoft, RoundedCornerShape(20.dp))
        ) {
            if (!showingBack) {
                CardFrontFace(
                    card = card,
                    snapshot = snapshot,
                    mediaResolver = mediaResolver,
                    imageLoader = imageLoader,
                    gameMode = gameMode,
                    listeningHintsActive = listeningHintsActive,
                    activeControlId = activeControlId,
                    activeHighlightItemIndex = activeHighlightItemIndex,
                    coachGeometry = coachGeometry,
                    coachFoundItems = coachFoundItems,
                    coachRecastIndex = coachRecastIndex,
                    onPlayTitle = { onPlayTitle("title-front") },
                    onPlayItem = onPlayItem,
                    onCoachTileTap = onCoachTileTap
                )
            } else {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .graphicsLayer { rotationY = 180f }
                ) {
                    CardBackFace(
                        card = card,
                        snapshot = snapshot,
                        mediaResolver = mediaResolver,
                        imageLoader = imageLoader,
                        activeControlId = activeControlId,
                        onPlayTitle = { onPlayTitle("title-back") },
                        onPlayQuestion = onPlayQuestion
                    )
                }
            }
        }
    }
}

@Composable
fun CardFrontFace(
    card: CardEntry,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    gameMode: GameMode,
    listeningHintsActive: Boolean,
    activeControlId: String?,
    activeHighlightItemIndex: Int?,
    coachGeometry: CoachTileCalculator.TileGeometry?,
    coachFoundItems: Set<Int>,
    coachRecastIndex: Int?,
    onPlayTitle: () -> Unit,
    onPlayItem: (Int, String) -> Unit,
    onCoachTileTap: (Int) -> Unit,
    titleControlId: String = "title-front",
    itemControlPrefix: String = "item"
) {
    val frontModel = remember(card.front) { mediaResolver.imageModel(card.front) }
    val hasTitleAudio = snapshot.titleAudioPath(card.id) != null
    val cardRecorded = snapshot.cardHasAllWordAudio(card)

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val cardW = maxWidth
        val cardH = maxHeight

        AsyncImage(
            model = frontModel,
            imageLoader = imageLoader,
            contentDescription = "${card.title} picture card",
            contentScale = ContentScale.FillBounds,
            modifier = Modifier.fillMaxSize()
        )

        // Coach Me! overlay: masks word list at bottom and lays out tight-cropped 6 picture tiles
        if (gameMode == GameMode.COACH) {
            val geom = coachGeometry ?: CoachTileCalculator.fallbackGeometry()
            // White/light panel covering picture cells & word footer below title
            Box(
                modifier = Modifier
                    .offset(x = 0.dp, y = cardH * geom.panelTopFraction)
                    .size(width = cardW, height = cardH * (1f - geom.panelTopFraction))
                    .background(Color.White)
            )
            // Bottom footer mask
            Box(
                modifier = Modifier
                    .offset(x = 0.dp, y = cardH * 0.79f)
                    .size(width = cardW, height = cardH * 0.21f)
                    .background(KothaColors.CoachFooterMask)
            )

            card.items.take(6).forEachIndexed { idx, item ->
                val tileRect = geom.tileRects.getOrNull(idx) ?: return@forEachIndexed
                val cropRect = geom.cropRects.getOrNull(idx)
                val isFound = coachFoundItems.contains(idx)
                val isRecast = coachRecastIndex == idx

                val borderColor = when {
                    isFound -> KothaColors.CorrectBorder
                    isRecast -> KothaColors.RecastBorder
                    else -> Color(0x1A232731)
                }
                val bgTint = when {
                    isFound -> Color(0x2216A34A)
                    isRecast -> Color(0x28D97706)
                    else -> Color.White
                }

                Box(
                    modifier = Modifier
                        .offset(x = cardW * tileRect.left, y = cardH * tileRect.top)
                        .size(width = cardW * tileRect.width, height = cardH * tileRect.height)
                        .clip(RoundedCornerShape(11.dp))
                        .background(bgTint)
                        .border(if (isFound || isRecast) 2.5.dp else 1.dp, borderColor, RoundedCornerShape(11.dp))
                        .clickable { onCoachTileTap(idx) }
                ) {
                    CroppedCardItemImage(
                        imageModel = frontModel,
                        imageLoader = imageLoader,
                        itemIndex = idx,
                        contentDescription = item.label,
                        cropRect = cropRect,
                        modifier = Modifier.fillMaxSize()
                    )
                    if (isFound || isRecast) {
                        Box(
                            modifier = Modifier
                                .fillMaxSize()
                                .background(if (isFound) Color(0x2216A34A) else Color(0x2ED97706))
                        )
                    }
                    if (isFound) {
                        Surface(
                            shape = RoundedCornerShape(8.dp),
                            color = Color(0xEBFFFFFF),
                            border = BorderStroke(1.dp, KothaColors.CorrectBorder),
                            modifier = Modifier
                                .align(Alignment.BottomCenter)
                                .padding(horizontal = 4.dp, vertical = 4.dp)
                        ) {
                            Text(
                                text = item.label,
                                fontFamily = BengaliFontFamily,
                                color = KothaColors.CorrectInk,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                textAlign = TextAlign.Center,
                                modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                            )
                        }
                    }
                }
            }
        }

        // Printed label highlight box when word audio is playing (from Hint or Search)
        if (gameMode == GameMode.BROWSE && activeHighlightItemIndex != null) {
            val boxCoords = snapshot.labelBoxes[card.id]?.getOrNull(activeHighlightItemIndex)
            if (boxCoords != null && boxCoords.size >= 4) {
                val (lPct, tPct, wPct, hPct) = boxCoords
                Box(
                    modifier = Modifier
                        .offset(x = cardW * (lPct / 100f), y = cardH * (tPct / 100f))
                        .size(width = cardW * (wPct / 100f), height = cardH * (hPct / 100f))
                        .clip(RoundedCornerShape(8.dp))
                        .background(KothaColors.LabelHighlightFill)
                        .border(2.5.dp, KothaColors.LabelHighlightStroke, RoundedCornerShape(8.dp))
                )
            }
        }

        // Listening hints 6-cell overlay in Browse mode
        if (gameMode == GameMode.BROWSE && listeningHintsActive && cardRecorded) {
            val cells = listOf(
                1f to 8f, 51f to 8f,
                1f to 32f, 51f to 32f,
                1f to 56f, 51f to 56f
            )
            cells.forEachIndexed { idx, (lPct, tPct) ->
                val ctrlId = "$itemControlPrefix-$idx"
                val isSpeaking = activeControlId == ctrlId
                val cellW = cardW * 0.48f
                val cellH = cardH * 0.24f

                Box(
                    modifier = Modifier
                        .offset(x = cardW * (lPct / 100f), y = cardH * (tPct / 100f))
                        .size(width = cellW, height = cellH)
                        .clip(RoundedCornerShape(13.dp))
                        .background(if (isSpeaking) Color(0x26245C42) else KothaColors.HintAccentSoft)
                        .clickable { onPlayItem(idx, ctrlId) }
                ) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        val dash = PathEffect.dashPathEffect(floatArrayOf(12f, 8f), 0f)
                        drawRoundRect(
                            color = if (isSpeaking) KothaColors.Primary else KothaColors.HintAccent.copy(alpha = 0.72f),
                            style = Stroke(width = 4f, pathEffect = dash),
                            cornerRadius = CornerRadius(13.dp.toPx(), 13.dp.toPx())
                        )
                    }
                    Surface(
                        shape = CircleShape,
                        color = if (isSpeaking) KothaColors.Primary else Color(0xE6FFFFFF),
                        border = BorderStroke(1.dp, if (isSpeaking) KothaColors.Primary else KothaColors.Border),
                        modifier = Modifier
                            .align(Alignment.TopEnd)
                            .padding(6.dp)
                            .size(26.dp)
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            Icon(
                                imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
                                contentDescription = "Hear word",
                                tint = if (isSpeaking) Color.White else KothaColors.Ink,
                                modifier = Modifier.size(15.dp)
                            )
                        }
                    }
                }
            }
        }

        // Title speaker button (Front)
        if (hasTitleAudio && (gameMode == GameMode.BROWSE || gameMode == GameMode.COACH)) {
            val box = snapshot.titleBoxes[card.id]?.front
            val xPct = if (box != null && box.size >= 4) minOf(box[0] + box[2] + 1.2f, 96f) else 88f
            val yPct = if (box != null && box.size >= 4) box[1] + box[3] / 2f else 5.5f
            SpeakerPinButton(
                xFraction = xPct / 100f,
                yFraction = yPct / 100f,
                cardW = cardW,
                cardH = cardH,
                isSpeaking = activeControlId == titleControlId,
                contentDescription = "Listen to card title",
                size = 32.dp,
                onClick = onPlayTitle
            )
        }
    }
}

@Composable
fun CardBackFace(
    card: CardEntry,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    activeControlId: String?,
    onPlayTitle: () -> Unit,
    onPlayQuestion: (Int, String) -> Unit,
    titleControlId: String = "title-back",
    questionControlPrefix: String = "q"
) {
    val backModel = remember(card.back) { mediaResolver.imageModel(card.back) }
    val hasTitleAudio = snapshot.titleAudioPath(card.id) != null
    val qRecord = snapshot.questionsByCard[card.id]

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val cardW = maxWidth
        val cardH = maxHeight

        AsyncImage(
            model = backModel,
            imageLoader = imageLoader,
            contentDescription = "${card.title} discussion questions",
            contentScale = ContentScale.FillBounds,
            modifier = Modifier.fillMaxSize()
        )

        if (hasTitleAudio) {
            val box = snapshot.titleBoxes[card.id]?.back
            val xPct = if (box != null && box.size >= 4) minOf(box[0] + box[2] + 1.2f, 96f) else 88f
            val yPct = if (box != null && box.size >= 4) box[1] + box[3] / 2f else 5.5f
            SpeakerPinButton(
                xFraction = xPct / 100f,
                yFraction = yPct / 100f,
                cardW = cardW,
                cardH = cardH,
                isSpeaking = activeControlId == titleControlId,
                contentDescription = "Listen to card title",
                size = 32.dp,
                onClick = onPlayTitle
            )
        }

        if (qRecord != null && qRecord.questions.size == 6) {
            qRecord.questions.forEachIndexed { index, _ ->
                val qId = qRecord.ids.getOrNull(index) ?: return@forEachIndexed
                if (!snapshot.questionAudioIds.contains(qId)) return@forEachIndexed
                val endpoint = qRecord.endpoints.getOrNull(index)
                val fallbackY = qRecord.positions.getOrNull(index) ?: (15f + index * 13f)
                val xPct = endpoint?.x ?: 89f
                val yPct = endpoint?.y ?: fallbackY
                val ctrlId = "$questionControlPrefix-$index"

                SpeakerPinButton(
                    xFraction = xPct / 100f,
                    yFraction = yPct / 100f,
                    cardW = cardW,
                    cardH = cardH,
                    isSpeaking = activeControlId == ctrlId,
                    contentDescription = "Listen to question ${index + 1}",
                    size = 28.dp,
                    onClick = { onPlayQuestion(index, ctrlId) }
                )
            }
        }
    }
}

@Composable
private fun SpeakerPinButton(
    xFraction: Float,
    yFraction: Float,
    cardW: Dp,
    cardH: Dp,
    isSpeaking: Boolean,
    contentDescription: String,
    size: Dp,
    onClick: () -> Unit
) {
    val pillSize = if (size >= 32.dp) 32.dp else 28.dp
    val iconSize = if (size >= 32.dp) 20.dp else 18.dp
    val leftX = (cardW * xFraction).coerceIn(0.dp, (cardW - pillSize).coerceAtLeast(0.dp))
    val topY = (cardH * yFraction - pillSize / 2).coerceIn(0.dp, (cardH - pillSize).coerceAtLeast(0.dp))
    val scale by animateFloatAsState(if (isSpeaking) 1.15f else 1f, label = "speakerScale")

    Box(
        contentAlignment = Alignment.Center,
        modifier = Modifier
            .offset(x = leftX, y = topY)
            .size(pillSize)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .clip(CircleShape)
            .background(if (isSpeaking) KothaColors.AccentSoft else Color.Transparent)
            .clickable(onClick = onClick)
    ) {
        Icon(
            imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
            contentDescription = contentDescription,
            tint = if (isSpeaking) KothaColors.Primary else Color(0xFF242122),
            modifier = Modifier.size(iconSize)
        )
    }
}
