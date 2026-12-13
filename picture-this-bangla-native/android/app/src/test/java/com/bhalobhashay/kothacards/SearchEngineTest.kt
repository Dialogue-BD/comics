package com.bhalobhashay.kothacards

import com.bhalobhashay.kothacards.data.AudioIndexFile
import com.bhalobhashay.kothacards.data.DeckFile
import com.bhalobhashay.kothacards.data.JsDataParser
import com.bhalobhashay.kothacards.data.ThemesFile
import com.bhalobhashay.kothacards.domain.SearchEngine
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/**
 * Exact Kotlin port of `upstream/picture-this-bangla/tests/search_check.mjs`,
 * running against the real synced Kotha Cards dataset.
 */
class SearchEngineTest {

    private fun resolveDataDir(): File {
        val candidates = listOf(
            File("src/main/assets/kotha/data"),
            File("app/src/main/assets/kotha/data")
        )
        return candidates.firstOrNull { it.isDirectory }
            ?: error("Could not locate assets/kotha/data from ${File(".").absolutePath}")
    }

    @Test
    fun allSearchCheckCasesMatchWebParity() {
        val dir = resolveDataDir()
        val deck = JsDataParser.json.decodeFromString<DeckFile>(File(dir, "deck-data.json").readText())
        val themes = JsDataParser.json.decodeFromString<ThemesFile>(File(dir, "card-themes.json").readText())
        val audio = JsDataParser.json.decodeFromString<AudioIndexFile>(File(dir, "audio-index.json").readText())
        val related = JsDataParser.json.decodeFromString<Map<String, String>>(File(dir, "search-related.json").readText())

        val index = SearchEngine.buildIndex(deck.cards, themes, audio, related)
        assertTrue("Expected at least 375 cards, got ${index.cardCount}", index.cardCount >= 375)

        val cases = listOf(
            "water" to "পানি", "bed" to "খাট", "pillows" to "বালিশ", "thank you" to "ধন্যবাদ",
            "older brother" to "ভাইয়া", "five" to "পাঁচ",
            "pani" to "পানি", "paani" to "পানি", "khat" to "খাট", "balish" to "বালিশ",
            "dhonnobad" to "ধন্যবাদ", "dhanyabad" to "ধন্যবাদ",
            "kemon achen" to "কেমন আছেন", "kemon asen" to "কেমন আছেন",
            "bhalo achi" to "ভালো আছি", "valo asi" to "ভালো আছি",
            "bhaiya" to "ভাইয়া", "majhe" to "মাঝে", "pach" to "পাঁচ",
            "ek sho taka" to "একশ টাকা", "ekhon jete hobe" to "এখন যেতে হবে",
            // Upstream card label "আমি এখানে নতুন" was replaced in deck-data.js; verify multi-word Banglish with an active card label:
            "notun kore den" to "নতুন করে দেন", "apnar nam ki" to "আপনার নাম কী", "bangla shikhchi" to "বাংলা শিখছি",
            "পানি" to "পানি", "পানী" to "পানি", "বালীশ" to "বালিশ", "কেমন" to "কেমন আছেন",
            "food" to "খাবার আর পানীয়", "kitchen" to "রান্নাঘর",
            "beverage" to "চা", "furniture" to "খাট", "insect" to "মশা",
            "cutlery" to "চামচ", "automobile" to "গাড়ি",
            "জল" to "পানি", "jol" to "পানি",
            "bhalo" to "ভালো", "valo" to "ভালো", "bon" to "বন", "boi" to "বই",
            "chobi" to "ছবি", "dokan" to "দোকান", "স্নান" to "গোসল", "snan" to "গোসল",
            "মাসি" to "খালা", "kaka" to "চাচা"
        )

        val failures = mutableListOf<String>()
        for ((query, want) in cases) {
            val results = SearchEngine.search(index, query, 40)
            val rank = results.indexOfFirst { it.label.contains(want) }
            if (rank < 0 || rank > 4) {
                val top5 = results.take(5).joinToString(" | ") { it.label }
                failures += "FAIL \"$query\" -> wanted $want, got: $top5"
            }
        }

        val nonsense = SearchEngine.search(index, "zzqx", 40)
        assertEquals("Expected 'zzqx' to return 0 results", 0, nonsense.size)

        val orderChecks = listOf(
            Triple("khat", "বালিশ", "খাতা"),
            Triple("bhalo", "কেমন আছেন", "বলা"),
            Triple("murgi", "হাঁস", "মুড়ি দিয়ে"),
            Triple("ভাত", "ডাল", "ভাতিজা")
        )
        for ((query, parallel, lookAlike) in orderChecks) {
            val labels = SearchEngine.search(index, query, 60).map { it.label }
            val p = labels.indexOfFirst { it.contains(parallel) }
            val l = labels.indexOfFirst { it.contains(lookAlike) }
            if (p < 0 || (l >= 0 && l < p)) {
                failures += "FAIL \"$query\": parallel $parallel (#${p + 1}) should come before look-alike $lookAlike (#${l + 1})"
            }
        }

        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }
}
