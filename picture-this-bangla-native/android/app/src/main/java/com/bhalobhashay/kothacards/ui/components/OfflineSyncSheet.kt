package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.material.icons.rounded.CloudSync
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.Download
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.ThemePackStatus
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun OfflineSyncSheet(
    snapshot: DeckSnapshot,
    packStatuses: Map<String, ThemePackStatus>,
    isOnline: Boolean,
    otaChecking: Boolean,
    otaStatusMessage: String?,
    totalCacheBytes: Long,
    queuedReportCount: Int,
    onCheckUpdates: () -> Unit,
    onDownloadTheme: (String) -> Unit,
    onClearCache: () -> Unit,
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
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Offline packs & Web sync",
                    color = KothaColors.Ink,
                    fontSize = 19.sp,
                    fontWeight = FontWeight.ExtraBold
                )
                IconButton(onClick = onDismiss) {
                    Icon(Icons.Rounded.Close, contentDescription = "Close", tint = KothaColors.Muted)
                }
            }

            // Deck & OTA status card
            Surface(
                shape = RoundedCornerShape(14.dp),
                color = KothaColors.SurfaceSoft,
                border = BorderStroke(1.dp, KothaColors.BorderSoft),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(12.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = "${snapshot.deck.cards.size} cards · ${snapshot.themes.themes.size} themes",
                        color = KothaColors.Ink,
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "Deck version: ${snapshot.audioIndex.version.ifEmpty { "bundled" }}" +
                            if (snapshot.isOtaActive) " (OTA updated)" else " (Bundled ${snapshot.syncManifest.bundleMode})",
                        color = KothaColors.Muted,
                        fontSize = 12.sp
                    )
                    if (queuedReportCount > 0) {
                        Text(
                            text = "$queuedReportCount problem report(s) queued for next connection.",
                            color = KothaColors.BetaInk,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                    if (!otaStatusMessage.isNullOrBlank()) {
                        Text(
                            text = otaStatusMessage,
                            color = KothaColors.Primary,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }

                    Row(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        modifier = Modifier.padding(top = 4.dp)
                    ) {
                        Button(
                            enabled = isOnline && !otaChecking,
                            colors = ButtonDefaults.buttonColors(containerColor = KothaColors.Primary),
                            onClick = onCheckUpdates,
                            modifier = Modifier.weight(1f)
                        ) {
                            if (otaChecking) {
                                CircularProgressIndicator(
                                    strokeWidth = 2.dp,
                                    color = androidx.compose.ui.graphics.Color.White,
                                    modifier = Modifier.size(16.dp)
                                )
                            } else {
                                Icon(Icons.Rounded.CloudSync, contentDescription = null, modifier = Modifier.size(17.dp))
                            }
                            Text("  Check web updates", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        }

                        OutlinedButton(
                            onClick = onClearCache
                        ) {
                            Icon(Icons.Rounded.DeleteOutline, contentDescription = null, modifier = Modifier.size(16.dp))
                            Text(
                                text = " ${formatMegabytes(totalCacheBytes)}",
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }
            }

            HorizontalDivider(color = KothaColors.BorderSoft)
            Text(
                text = "Download theme audio & Coach Me! for offline study:",
                color = KothaColors.Muted,
                fontSize = 12.sp,
                fontWeight = FontWeight.SemiBold
            )

            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = 320.dp)
            ) {
                items(snapshot.themes.themes, key = { it.id }) { theme ->
                    val st = packStatuses[theme.id]
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = KothaColors.SurfaceSoft,
                        border = BorderStroke(1.dp, KothaColors.BorderSoft),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 9.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Text(theme.emoji, fontSize = 20.sp)
                            Column(modifier = Modifier.weight(1f)) {
                                Text(theme.en, color = KothaColors.Ink, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                                if (st != null) {
                                    Text(
                                        text = "${st.localFiles}/${st.totalFiles} files saved",
                                        color = KothaColors.Muted,
                                        fontSize = 11.sp
                                    )
                                }
                            }
                            when {
                                st?.isDownloading == true -> {
                                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                        CircularProgressIndicator(strokeWidth = 2.dp, color = KothaColors.Primary, modifier = Modifier.size(16.dp))
                                        Text("${st.progressDone}/${st.progressTotal}", fontSize = 11.sp, color = KothaColors.Primary, fontWeight = FontWeight.Bold)
                                    }
                                }
                                st?.isComplete == true -> {
                                    Icon(Icons.Rounded.CheckCircle, contentDescription = "Complete", tint = KothaColors.Primary)
                                }
                                else -> {
                                    OutlinedButton(
                                        enabled = isOnline,
                                        onClick = { onDownloadTheme(theme.id) }
                                    ) {
                                        Icon(Icons.Rounded.Download, contentDescription = null, modifier = Modifier.size(15.dp))
                                        Text(" Save", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                                    }
                                }
                            }
                        }
                    }
                }
                item { Spacer(Modifier.height(12.dp)) }
            }
        }
    }
}

private fun formatMegabytes(bytes: Long): String {
    val mb = bytes / (1024.0 * 1024.0)
    return if (mb < 0.1) "0 MB" else String.format("%.1f MB", mb)
}
