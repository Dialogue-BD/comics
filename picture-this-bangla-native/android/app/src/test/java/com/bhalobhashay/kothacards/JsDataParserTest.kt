package com.bhalobhashay.kothacards

import com.bhalobhashay.kothacards.data.AudioIndexFile
import com.bhalobhashay.kothacards.data.DeckFile
import com.bhalobhashay.kothacards.data.JsDataParser
import com.bhalobhashay.kothacards.data.NurturerDataFile
import com.bhalobhashay.kothacards.data.QuestionCardRecord
import com.bhalobhashay.kothacards.data.ThemesFile
import com.bhalobhashay.kothacards.data.TitleBoxRecord
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class JsDataParserTest {

    private fun resolveUpstreamWebDir(): File? {
        val candidates = listOf(
            File("../../upstream/picture-this-bangla/public/picture-this-bangla"),
            File("../../../upstream/picture-this-bangla/public/picture-this-bangla")
        )
        return candidates.firstOrNull { it.isDirectory }
    }

    @Test
    fun parsesAllLiveWebJsDataFilesForOtaSync() {
        val webDir = resolveUpstreamWebDir() ?: return

        val deck = JsDataParser.decode<DeckFile>(File(webDir, "deck-data.js").readText(), "PTB_DECK")
        val gameData = JsDataParser.decode<Map<String, List<String>>>(File(webDir, "deck-data.js").readText(), "PICTURE_THIS_GAME_DATA")
        val themes = JsDataParser.decode<ThemesFile>(File(webDir, "card-themes.js").readText(), "PTB_THEMES")
        val audio = JsDataParser.decode<AudioIndexFile>(File(webDir, "audio-index.js").readText(), "PTB_AUDIO")
        val questions = JsDataParser.decode<Map<String, QuestionCardRecord>>(File(webDir, "question-data.js").readText(), "PICTURE_THIS_QUESTION_DATA")
        val nurturer = JsDataParser.decode<NurturerDataFile>(File(webDir, "nurturer-data.js").readText(), "PTB_NURTURER")
        val labelBoxes = JsDataParser.decode<Map<String, List<List<Float>>>>(File(webDir, "label-boxes.js").readText(), "PT_LABEL_BOXES")
        val titleBoxes = JsDataParser.decode<Map<String, TitleBoxRecord>>(File(webDir, "title-boxes.js").readText(), "PTB_TITLE_BOXES")
        val related = JsDataParser.decode<Map<String, String>>(File(webDir, "search-related.js").readText(), "PTB_SEARCH_RELATED")

        assertTrue(deck.cards.size >= 375)
        assertEquals(deck.cards.size, gameData.size)
        assertEquals(17, themes.themes.size)
        assertTrue(audio.ids.size >= 2250)
        assertTrue(questions.size >= 375)
        assertTrue(nurturer.cards.size >= 375)
        assertTrue(labelBoxes.isNotEmpty())
        assertTrue(titleBoxes.isNotEmpty())
        assertTrue(related.isNotEmpty())
    }
}
