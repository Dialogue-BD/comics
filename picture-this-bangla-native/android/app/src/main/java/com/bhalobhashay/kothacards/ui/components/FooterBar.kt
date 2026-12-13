package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.KeyboardArrowLeft
import androidx.compose.material.icons.automirrored.rounded.KeyboardArrowRight
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Shuffle
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedTextField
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.bhalobhashay.kothacards.data.RandomDeckQueue
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@Composable
fun FooterBar(
    cardNumberOneBased: Int,
    totalCards: Int,
    isDualActive: Boolean,
    poolStats: RandomDeckQueue.PoolStats,
    onPrev: () -> Unit,
    onRandom: () -> Unit,
    onNext: () -> Unit,
    onOpenSearch: () -> Unit,
    onJumpToCard: (Int) -> Unit
) {
    var showJumpDialog by remember { mutableStateOf(false) }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .navigationBarsPadding()
            .padding(horizontal = 14.dp, vertical = 10.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        // Navigation row: Prev | New card | Next
        Row(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            FooterActionPill(
                onClick = onPrev,
                filled = false
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Rounded.KeyboardArrowLeft,
                    contentDescription = "Previous card",
                    tint = KothaColors.Ink,
                    modifier = Modifier.size(18.dp)
                )
                Text("Prev", color = KothaColors.Ink, fontSize = 13.sp, fontWeight = FontWeight.Bold)
            }

            FooterActionPill(
                onClick = onRandom,
                filled = true
            ) {
                Icon(
                    imageVector = Icons.Rounded.Shuffle,
                    contentDescription = "New random card",
                    tint = Color.White,
                    modifier = Modifier.size(16.dp)
                )
                Spacer(Modifier.width(4.dp))
                Text("New card", color = Color.White, fontSize = 13.sp, fontWeight = FontWeight.Bold)
            }

            FooterActionPill(
                onClick = onNext,
                filled = false
            ) {
                Text("Next", color = KothaColors.Ink, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                Icon(
                    imageVector = Icons.AutoMirrored.Rounded.KeyboardArrowRight,
                    contentDescription = "Next card",
                    tint = KothaColors.Ink,
                    modifier = Modifier.size(18.dp)
                )
            }
        }

        // Info & Search row: 🔍 | Card N of M | Hint text / offline status
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(999.dp),
                color = KothaColors.Surface,
                border = BorderStroke(1.dp, KothaColors.BorderSoft),
                shadowElevation = 2.dp,
                modifier = Modifier
                    .clip(RoundedCornerShape(999.dp))
                    .clickable(onClick = onOpenSearch)
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Search,
                        contentDescription = "Search words",
                        tint = KothaColors.Primary,
                        modifier = Modifier.size(17.dp)
                    )
                }
            }

            Surface(
                shape = RoundedCornerShape(999.dp),
                color = KothaColors.Surface,
                border = BorderStroke(1.dp, KothaColors.BorderSoft),
                shadowElevation = 2.dp,
                modifier = Modifier
                    .clip(RoundedCornerShape(999.dp))
                    .clickable { if (totalCards > 0) showJumpDialog = true }
            ) {
                Text(
                    text = "Card $cardNumberOneBased of $totalCards",
                    color = KothaColors.Ink,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                )
            }

            if (poolStats.offlineFiltered) {
                Surface(
                    shape = RoundedCornerShape(999.dp),
                    color = KothaColors.BetaBg,
                    border = BorderStroke(1.dp, KothaColors.BetaBorder)
                ) {
                    Text(
                        text = "Offline · ${poolStats.eligible} saved",
                        color = KothaColors.BetaInk,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 9.dp, vertical = 5.dp)
                    )
                }
            } else {
                Text(
                    text = if (isDualActive) "Side-by-Side View" else "Swipe or tap to flip",
                    color = KothaColors.Muted,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Medium
                )
            }
        }
    }

    if (showJumpDialog) {
        var input by remember(cardNumberOneBased) { mutableStateOf(cardNumberOneBased.toString()) }
        AlertDialog(
            onDismissRequest = { showJumpDialog = false },
            containerColor = KothaColors.Surface,
            title = { Text("Go to card", fontWeight = FontWeight.Bold, color = KothaColors.Ink) },
            text = {
                OutlinedTextField(
                    value = input,
                    onValueChange = { ch -> input = ch.filter { it.isDigit() } },
                    label = { Text("Card 1 to $totalCards") },
                    singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Go),
                    keyboardActions = KeyboardActions(onGo = {
                        input.toIntOrNull()?.let { onJumpToCard(it) }
                        showJumpDialog = false
                    })
                )
            },
            confirmButton = {
                Button(
                    colors = ButtonDefaults.buttonColors(containerColor = KothaColors.Primary),
                    onClick = {
                        input.toIntOrNull()?.let { onJumpToCard(it) }
                        showJumpDialog = false
                    }
                ) { Text("Go") }
            },
            dismissButton = {
                TextButton(onClick = { showJumpDialog = false }) { Text("Cancel", color = KothaColors.Muted) }
            }
        )
    }
}

@Composable
private fun FooterActionPill(
    onClick: () -> Unit,
    filled: Boolean,
    content: @Composable () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(999.dp),
        color = if (filled) KothaColors.Primary else KothaColors.Surface,
        border = BorderStroke(1.dp, if (filled) KothaColors.Primary else KothaColors.Border),
        shadowElevation = 4.dp,
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.Center
        ) {
            content()
        }
    }
}
