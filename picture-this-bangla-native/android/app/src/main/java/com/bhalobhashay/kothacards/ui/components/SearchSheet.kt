package com.bhalobhashay.kothacards.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.ImageLoader
import coil.compose.AsyncImage
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.MediaResolver
import com.bhalobhashay.kothacards.domain.SearchEngine
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SearchSheet(
    query: String,
    results: List<SearchEngine.SearchEntry>,
    activeThemeName: String?,
    totalCardsInView: Int,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    activeControlId: String?,
    onQueryChange: (String) -> Unit,
    onSelectResult: (SearchEngine.SearchEntry) -> Unit,
    onPlayItem: (SearchEngine.SearchEntry, String) -> Unit,
    onDismiss: () -> Unit
) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val focusRequester = remember { FocusRequester() }

    LaunchedEffect(Unit) {
        focusRequester.requestFocus()
    }

    val trimmed = query.trim()
    val hintText = when {
        trimmed.isEmpty() -> "Type in English, বাংলা, or Bangla in English letters: pani, bhalo achi, dhonnobad. Related words work too: beverage, furniture, জল."
        results.isEmpty() -> "No matches. Try another spelling, a shorter word, or English."
        results.all { it.via is SearchEngine.SearchVia.Related } -> "“$trimmed” isn’t on the cards, but these are related. Tap one to go to its card."
        results.size == 1 -> "1 match. Tap it to go to the card."
        else -> "${results.size}${if (results.size >= 30) "+" else ""} matches. Tap one to go to its card."
    }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = KothaColors.Surface
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .fillMaxHeight(0.88f)
                .padding(horizontal = 16.dp)
                .navigationBarsPadding()
                .imePadding()
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Search words",
                    color = KothaColors.Ink,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.ExtraBold
                )
                IconButton(onClick = onDismiss) {
                    Icon(Icons.Rounded.Close, contentDescription = "Close search", tint = KothaColors.Muted)
                }
            }

            OutlinedTextField(
                value = query,
                onValueChange = onQueryChange,
                placeholder = { Text("water · পানি · pani") },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = KothaColors.Primary) },
                trailingIcon = {
                    if (query.isNotEmpty()) {
                        IconButton(onClick = { onQueryChange("") }) {
                            Icon(Icons.Rounded.Close, contentDescription = "Clear")
                        }
                    }
                },
                singleLine = true,
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                keyboardActions = KeyboardActions(onSearch = {
                    results.firstOrNull()?.let { onSelectResult(it) }
                }),
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .focusRequester(focusRequester)
            )

            Spacer(Modifier.height(8.dp))
            Text(text = hintText, color = KothaColors.Muted, fontSize = 12.sp)
            Spacer(Modifier.height(10.dp))

            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
            ) {
                itemsIndexed(results) { index, entry ->
                    SearchResultRow(
                        entry = entry,
                        activeThemeName = activeThemeName,
                        totalCardsInView = totalCardsInView,
                        snapshot = snapshot,
                        mediaResolver = mediaResolver,
                        imageLoader = imageLoader,
                        activeControlId = activeControlId,
                        rowIndex = index,
                        onSelect = { onSelectResult(entry) },
                        onPlay = { ctrlId -> onPlayItem(entry, ctrlId) }
                    )
                }
                item { Spacer(Modifier.height(16.dp)) }
            }
        }
    }
}

@Composable
private fun SearchResultRow(
    entry: SearchEngine.SearchEntry,
    activeThemeName: String?,
    totalCardsInView: Int,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    activeControlId: String?,
    rowIndex: Int,
    onSelect: () -> Unit,
    onPlay: (String) -> Unit
) {
    val ctrlId = "search-play-$rowIndex-${entry.itemId}"
    val isSpeaking = activeControlId == ctrlId

    Surface(
        shape = RoundedCornerShape(14.dp),
        color = KothaColors.SurfaceSoft,
        border = BorderStroke(1.dp, KothaColors.BorderSoft),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .clickable(onClick = onSelect)
    ) {
        Row(
            modifier = Modifier.padding(10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Thumbnail
            Box(
                contentAlignment = Alignment.Center,
                modifier = Modifier
                    .size(50.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(KothaColors.Surface)
            ) {
                when (entry.kind) {
                    SearchEngine.EntryKind.NUMBER -> Text("#", fontSize = 20.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Primary)
                    SearchEngine.EntryKind.THEME -> Text(entry.emoji.ifEmpty { "🗂️" }, fontSize = 24.sp)
                    SearchEngine.EntryKind.ITEM -> {
                        val model = remember(entry.front) { mediaResolver.imageModel(entry.front) }
                        CroppedCardItemImage(
                            imageModel = model,
                            imageLoader = imageLoader,
                            itemIndex = entry.itemIndex,
                            contentDescription = entry.label,
                            modifier = Modifier.size(50.dp)
                        )
                    }
                    SearchEngine.EntryKind.CARD -> {
                        val model = remember(entry.front) { mediaResolver.imageModel(entry.front) }
                        AsyncImage(
                            model = model,
                            imageLoader = imageLoader,
                            contentDescription = entry.title,
                            contentScale = ContentScale.Crop,
                            modifier = Modifier.size(50.dp)
                        )
                    }
                }
            }

            // Text
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                val mainTitle = when (entry.kind) {
                    SearchEngine.EntryKind.NUMBER -> "Go to card ${entry.position}"
                    SearchEngine.EntryKind.THEME -> entry.english
                    else -> entry.label
                }
                val subTitle = when (entry.kind) {
                    SearchEngine.EntryKind.NUMBER -> "of $totalCardsInView" + (activeThemeName?.let { " in $it" } ?: "")
                    SearchEngine.EntryKind.THEME -> entry.label
                    else -> entry.english
                }
                val where = when (entry.kind) {
                    SearchEngine.EntryKind.NUMBER -> ""
                    SearchEngine.EntryKind.THEME -> "Theme · ${entry.count} cards"
                    SearchEngine.EntryKind.CARD -> "Whole card"
                    SearchEngine.EntryKind.ITEM -> when (val via = entry.via) {
                        is SearchEngine.SearchVia.Alias -> "${via.from} → ${via.to}"
                        is SearchEngine.SearchVia.Related -> if (via.sibling) "on the card with ${via.from}" else "to “${via.from}”"
                        null -> "On the card “${entry.title}”"
                    }
                }

                Text(
                    text = mainTitle,
                    fontFamily = if (entry.kind == SearchEngine.EntryKind.ITEM || entry.kind == SearchEngine.EntryKind.CARD) BengaliFontFamily else MaterialThemeFontPlaceholder,
                    color = KothaColors.Ink,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = subTitle,
                    color = KothaColors.Muted,
                    fontSize = 13.sp,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                if (where.isNotEmpty() || entry.via != null) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        if (entry.via != null) {
                            val tagText = if (entry.via is SearchEngine.SearchVia.Alias) "Same word" else "Related"
                            Surface(
                                shape = RoundedCornerShape(999.dp),
                                color = KothaColors.AccentSoft,
                                border = BorderStroke(1.dp, KothaColors.AccentBorder)
                            ) {
                                Text(
                                    text = tagText,
                                    color = KothaColors.PrimaryHover,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 1.dp)
                                )
                            }
                        }
                        if (where.isNotEmpty()) {
                            Text(
                                text = where,
                                color = KothaColors.Muted,
                                fontSize = 11.sp,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            }

            if (entry.kind == SearchEngine.EntryKind.ITEM && entry.hasAudio) {
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = if (isSpeaking) KothaColors.Primary else KothaColors.Surface,
                    border = BorderStroke(1.dp, if (isSpeaking) KothaColors.Primary else KothaColors.Border),
                    modifier = Modifier
                        .clip(RoundedCornerShape(12.dp))
                        .clickable { onPlay(ctrlId) }
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
                        contentDescription = "Hear ${entry.label}",
                        tint = if (isSpeaking) Color.White else KothaColors.Primary,
                        modifier = Modifier
                            .padding(9.dp)
                            .size(20.dp)
                    )
                }
            }
        }
    }
}

private val MaterialThemeFontPlaceholder = com.bhalobhashay.kothacards.ui.theme.InterFontFamily
