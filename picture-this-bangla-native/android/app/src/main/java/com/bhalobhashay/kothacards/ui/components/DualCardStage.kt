package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.ImageLoader
import com.bhalobhashay.kothacards.data.CardEntry
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.MediaResolver
import com.bhalobhashay.kothacards.ui.GameMode
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@Composable
fun DualCardStage(
    card: CardEntry,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    listeningHintsActive: Boolean,
    activeControlId: String?,
    activeHighlightItemIndex: Int?,
    onPlayTitle: (String) -> Unit,
    onPlayItem: (Int, String) -> Unit,
    onPlayQuestion: (Int, String) -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.spacedBy(20.dp, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically
    ) {
        DualCardColumn(
            pillText = "🖼️ Picture Side",
            dotColor = KothaColors.Primary,
            modifier = Modifier.weight(1f, fill = false)
        ) {
            CardFrontFace(
                card = card,
                snapshot = snapshot,
                mediaResolver = mediaResolver,
                imageLoader = imageLoader,
                gameMode = GameMode.BROWSE,
                listeningHintsActive = listeningHintsActive,
                activeControlId = activeControlId,
                activeHighlightItemIndex = activeHighlightItemIndex,
                coachGeometry = null,
                coachFoundItems = emptySet(),
                coachRecastIndex = null,
                onPlayTitle = { onPlayTitle("dual-title-front") },
                onPlayItem = onPlayItem,
                onCoachTileTap = {},
                titleControlId = "dual-title-front",
                itemControlPrefix = "item"
            )
        }

        DualCardColumn(
            pillText = "💬 Questions Side",
            dotColor = Color(0xFF0686BA),
            modifier = Modifier.weight(1f, fill = false)
        ) {
            CardBackFace(
                card = card,
                snapshot = snapshot,
                mediaResolver = mediaResolver,
                imageLoader = imageLoader,
                activeControlId = activeControlId,
                onPlayTitle = { onPlayTitle("dual-title-back") },
                onPlayQuestion = onPlayQuestion,
                titleControlId = "dual-title-back",
                questionControlPrefix = "dual-q"
            )
        }
    }
}

@Composable
private fun DualCardColumn(
    pillText: String,
    dotColor: Color,
    modifier: Modifier = Modifier,
    cardContent: @Composable () -> Unit
) {
    Column(
        modifier = modifier.fillMaxHeight(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterVertically)
    ) {
        Surface(
            shape = RoundedCornerShape(999.dp),
            color = KothaColors.Surface,
            border = BorderStroke(1.dp, KothaColors.BorderSoft)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(7.dp)
                        .clip(CircleShape)
                        .background(dotColor)
                )
                Text(
                    text = pillText,
                    color = KothaColors.Ink,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        Box(
            modifier = Modifier
                .weight(1f, fill = false)
                .aspectRatio(CARD_ASPECT_RATIO)
                .shadow(14.dp, RoundedCornerShape(18.dp))
                .clip(RoundedCornerShape(18.dp))
                .background(Color.White)
                .border(1.dp, KothaColors.BorderSoft, RoundedCornerShape(18.dp))
        ) {
            cardContent()
        }
    }
}
