package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Download
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.ThemeEntry
import com.bhalobhashay.kothacards.data.ThemePackStatus
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ThemePickerSheet(
    snapshot: DeckSnapshot,
    activeThemeId: String,
    packStatuses: Map<String, ThemePackStatus>,
    isOnline: Boolean,
    onSelectTheme: (String) -> Unit,
    onDownloadTheme: (String) -> Unit,
    onDismiss: () -> Unit
) {
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        containerColor = KothaColors.Surface
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 18.dp)
                .navigationBarsPadding()
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Themes",
                    color = KothaColors.Ink,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.ExtraBold
                )
                IconButton(onClick = onDismiss) {
                    Icon(Icons.Rounded.Close, contentDescription = "Close themes", tint = KothaColors.Muted)
                }
            }
            Text(
                text = "Browse only the cards on one theme. Cards keep their deck order, and Coach Me! and the games use the chosen theme too.",
                color = KothaColors.Muted,
                fontSize = 13.sp
            )
            Spacer(Modifier.height(12.dp))

            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = 520.dp)
            ) {
                item(key = "all") {
                    ThemeOptionRow(
                        emoji = "🗂️",
                        en = "All cards",
                        bn = "সব কার্ড",
                        count = snapshot.deck.cards.size,
                        selected = activeThemeId.isEmpty(),
                        packStatus = null,
                        isOnline = isOnline,
                        onSelect = { onSelectTheme("") },
                        onDownload = null
                    )
                }

                items(snapshot.themes.themes, key = { it.id }) { theme ->
                    val count = snapshot.cardsInTheme(theme.id).size
                    ThemeOptionRow(
                        emoji = theme.emoji,
                        en = theme.en,
                        bn = theme.bn,
                        count = count,
                        selected = theme.id == activeThemeId,
                        packStatus = packStatuses[theme.id],
                        isOnline = isOnline,
                        onSelect = { onSelectTheme(theme.id) },
                        onDownload = { onDownloadTheme(theme.id) }
                    )
                }

                item { Spacer(Modifier.height(16.dp)) }
            }
        }
    }
}

@Composable
private fun ThemeOptionRow(
    emoji: String,
    en: String,
    bn: String,
    count: Int,
    selected: Boolean,
    packStatus: ThemePackStatus?,
    isOnline: Boolean,
    onSelect: () -> Unit,
    onDownload: (() -> Unit)?
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = if (selected) KothaColors.AccentSoft else KothaColors.SurfaceSoft,
        border = BorderStroke(if (selected) 2.dp else 1.dp, if (selected) KothaColors.Primary else KothaColors.BorderSoft),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .clickable(onClick = onSelect)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Text(text = emoji, fontSize = 22.sp)
            Column(modifier = Modifier.weight(1f)) {
                Text(en, color = KothaColors.Ink, fontSize = 14.sp, fontWeight = FontWeight.Bold)
                Text(bn, fontFamily = BengaliFontFamily, color = KothaColors.Muted, fontSize = 13.sp)
            }
            if (packStatus != null && onDownload != null) {
                when {
                    packStatus.isDownloading -> {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            CircularProgressIndicator(
                                strokeWidth = 2.dp,
                                color = KothaColors.Primary,
                                modifier = Modifier.size(16.dp)
                            )
                            Text(
                                text = "${packStatus.progressDone}/${packStatus.progressTotal}",
                                color = KothaColors.Primary,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                    packStatus.isComplete -> {
                        Icon(
                            imageVector = Icons.Rounded.CheckCircle,
                            contentDescription = "Offline ready",
                            tint = KothaColors.Primary,
                            modifier = Modifier.size(18.dp)
                        )
                    }
                    isOnline -> {
                        IconButton(
                            onClick = onDownload,
                            modifier = Modifier.size(30.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Download,
                                contentDescription = "Save theme for offline",
                                tint = KothaColors.Muted,
                                modifier = Modifier.size(18.dp)
                            )
                        }
                    }
                }
            }
            Surface(
                shape = RoundedCornerShape(999.dp),
                color = KothaColors.Surface,
                border = BorderStroke(1.dp, KothaColors.BorderSoft)
            ) {
                Text(
                    text = count.toString(),
                    color = KothaColors.Ink,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                )
            }
        }
    }
}
