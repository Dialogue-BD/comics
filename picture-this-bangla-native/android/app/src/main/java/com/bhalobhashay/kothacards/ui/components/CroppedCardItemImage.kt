package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.layout
import androidx.compose.ui.unit.Constraints
import coil.ImageLoader
import coil.compose.AsyncImage
import com.bhalobhashay.kothacards.domain.CoachTileCalculator
import kotlin.math.roundToInt

/**
 * Renders a cropped sub-region of a card's front image without needing to slice Bitmaps on disk.
 *
 * When [cropRect] is null, uses the exact template cell rect for [itemIndex]:
 * columns at x = 1% / 51% (width 48%), rows at y = 8% / 32% / 56% (height 24%),
 * matching `background-size: 208.334% 416.667%` on the web deck.
 */
@Composable
fun CroppedCardItemImage(
    imageModel: Any,
    imageLoader: ImageLoader,
    itemIndex: Int,
    contentDescription: String?,
    modifier: Modifier = Modifier,
    cropRect: CoachTileCalculator.NormalizedRect? = null
) {
    val rect = cropRect ?: defaultTemplateCropRect(itemIndex)
    val cardAspect = 0.6470588f

    BoxWithConstraints(
        modifier = modifier
            .background(Color.White)
            .clipToBounds()
    ) {
        val boxWPx = constraints.maxWidth
        val boxHPx = constraints.maxHeight
        val scaleW = boxWPx / rect.width
        val scaleH = boxHPx / rect.height
        val fullWPx = maxOf(scaleW, scaleH * cardAspect).roundToInt().coerceAtLeast(1)
        val fullHPx = (fullWPx / cardAspect).roundToInt().coerceAtLeast(1)

        val offsetXPx = (-(fullWPx * rect.left) + (boxWPx - fullWPx * rect.width) / 2f).roundToInt()
        val offsetYPx = (-(fullHPx * rect.top) + (boxHPx - fullHPx * rect.height) / 2f).roundToInt()

        AsyncImage(
            model = imageModel,
            imageLoader = imageLoader,
            contentDescription = contentDescription,
            contentScale = ContentScale.FillBounds,
            modifier = Modifier.layout { measurable, _ ->
                val placeable = measurable.measure(Constraints.fixed(fullWPx, fullHPx))
                layout(boxWPx, boxHPx) {
                    placeable.placeRelative(offsetXPx, offsetYPx)
                }
            }
        )
    }
}

fun defaultTemplateCropRect(itemIndex: Int): CoachTileCalculator.NormalizedRect {
    val left = if (itemIndex % 2 == 0) 0.01f else 0.51f
    val top = when (itemIndex / 2) {
        0 -> 0.08f
        1 -> 0.32f
        else -> 0.56f
    }
    return CoachTileCalculator.NormalizedRect(left = left, top = top, width = 0.48f, height = 0.24f)
}
