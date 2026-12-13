package com.bhalobhashay.kothacards.domain

import com.bhalobhashay.kothacards.data.AudioIndexFile
import com.bhalobhashay.kothacards.data.CardEntry
import com.bhalobhashay.kothacards.data.ThemesFile
import java.text.Normalizer
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/**
 * Exact Kotlin port of `public/picture-this-bangla/search.js`.
 * Supports English, বাংলা, Banglish phonetic sound-key matching, regional aliases,
 * WordNet related terms, card-mate semantic parallels, theme matches, and card numbers.
 */
object SearchEngine {

    sealed interface SearchVia {
        data class Alias(val from: String, val to: String) : SearchVia
        data class Related(val from: String, val sibling: Boolean = false) : SearchVia
    }

    enum class EntryKind { ITEM, CARD, THEME, NUMBER }

    data class SearchEntry(
        val kind: EntryKind,
        val cardId: String = "",
        val number: Int = 0,
        val title: String = "",
        val front: String = "",
        val itemIndex: Int = -1,
        val itemId: String = "",
        val themeId: String = "",
        val emoji: String = "",
        val count: Int = 0,
        val position: Int = 0,
        val label: String = "",
        val english: String = "",
        val hasAudio: Boolean = false,
        val main: SearchFields = SearchFields(),
        val extra: SearchFields = SearchFields(),
        val related: List<String> = emptyList(),
        val via: SearchVia? = null
    )

    data class SearchFields(
        val bnText: String = "",
        val bnSpell: List<String> = emptyList(),
        val bnKeys: List<String> = emptyList(),
        val enWords: List<String> = emptyList()
    )

    data class SearchIndex(
        val entries: List<SearchEntry>,
        val itemsByCard: Map<String, List<SearchEntry>>,
        val cardCount: Int,
        val englishVocab: Set<String>
    )

    private val INDEPENDENT = mapOf(
        'অ' to "o", 'আ' to "a", 'ই' to "i", 'ঈ' to "i", 'উ' to "u", 'ঊ' to "u", 'ঋ' to "ri",
        'এ' to "e", 'ঐ' to "oi", 'ও' to "o", 'ঔ' to "ou"
    )
    private val SIGNS = mapOf(
        'া' to "a", 'ি' to "i", 'ী' to "i", 'ু' to "u", 'ূ' to "u", 'ৃ' to "ri",
        'ে' to "e", 'ৈ' to "oi", 'ো' to "o", 'ৌ' to "ou"
    )
    private val CONSONANTS = mapOf(
        'ক' to "k", 'খ' to "kh", 'গ' to "g", 'ঘ' to "gh", 'ঙ' to "ng", 'চ' to "ch", 'ছ' to "chh", 'জ' to "j",
        '\u099D' to "jh", '\u099E' to "n", '\u099F' to "t", '\u09A0' to "th", '\u09A1' to "d", '\u09A2' to "dh",
        '\u09A3' to "n", '\u09A4' to "t", 'থ' to "th", 'দ' to "d", 'ধ' to "dh", 'ন' to "n", 'প' to "p",
        'ফ' to "ph", 'ব' to "b", 'ভ' to "bh", '\u09AE' to "m", '\u09AF' to "j", '\u09B0' to "r",
        '\u09B2' to "l", '\u09B6' to "sh", '\u09B7' to "sh", '\u09B8' to "s", '\u09B9' to "h",
        '\u09DC' to "r", '\u09DD' to "rh", '\u09DF' to "y"
    )
    private const val HASANTA = '্'
    private const val DIGITS = "০১২৩৪৫৬৭৮৯"

    private val BN_ALIASES = listOf(
        "জল" to "পানি", "স্নান" to "গোসল", "চান" to "গোসল", "নিমন্ত্রণ" to "দাওয়াত", "মাসি" to "খালা",
        "মাসিমা" to "খালা", "মেসো" to "খালু", "পিসি" to "ফুপু", "পিসিমা" to "ফুপু", "পিসেমশাই" to "ফুপা",
        "কাকা" to "চাচা", "কাকু" to "চাচা", "জেঠু" to "চাচা", "কাকিমা" to "চাচি", "বৌদি" to "ভাবি",
        "দিদি" to "আপা", "দিদি" to "আপু", "ঠাকুমা" to "দাদি", "ঠাকুরমা" to "দাদি", "ঠাকুরদা" to "দাদা",
        "দিদিমা" to "নানি", "দাদু" to "নানা", "নুন" to "লবণ", "লঙ্কা" to "মরিচ", "মাংস" to "গোশত",
        "জলখাবার" to "নাস্তা", "টিফিন" to "নাস্তা", "শৌচাগার" to "টয়লেট", "পায়খানা" to "টয়লেট",
        "বিদ্যালয়" to "স্কুল", "চিকিৎসক" to "ডাক্তার", "শুকরিয়া" to "ধন্যবাদ", "আব্বা" to "বাবা",
        "আম্মা" to "মা", "আম্মু" to "মা", "আব্বু" to "বাবা", "জামাইবাবু" to "দুলাভাই", "ননদ" to "ননাস"
    )

    private val STOP = setOf(
        "a", "an", "the", "to", "of", "for", "in", "on", "at", "and", "or",
        "is", "are", "be", "it", "its", "your", "you", "with", "by", "as", "that", "this"
    )

    private val NON_BN_DIGIT_REGEX = Regex("""[^\u0980-\u09FF0-9]+""")
    private val BN_SPLIT_MIXED_REGEX = Regex("""[^\u0980-\u09FF0-9a-zA-Z]+""")
    private val LATIN_SPLIT_REGEX = Regex("""[^a-z0-9\u00C0-\u024F]+""")
    private val NON_ALNUM_REGEX = Regex("""[^a-z0-9]""")
    private val NON_ALPHA_REGEX = Regex("""[^a-z]""")
    private val DOUBLE_CHAR_REGEX = Regex("""(.)\1+""")
    private val INHERENT_O_REGEX = Regex("""([^aeiou])o(?=[^aeiou])""")
    private val BANGLA_CHAR_REGEX = Regex("""[\u0980-\u09FF]""")
    private val DIACRITIC_REGEX = Regex("""[\u0300-\u036F]""")
    private val ZERO_WIDTH_REGEX = Regex("""[\u200B-\u200D\uFEFF]""")
    private val BN_DIGIT_REGEX = Regex("""[\u09E6-\u09EF]""")
    private val ENDINGS_REGEX = Regex(
        """^(?:\u09DF\u09C7\u09B0|\u09C7\u09B0|\u098F\u09B0|\u09C7|\u09DF|\u099F\u09BE|\u099F\u09BF|\u0997\u09C1\u09B2\u09CB|\u0997\u09C1\u09B2\u09BF|\u09B0\u09BE|\u09A6\u09C7\u09B0|\u0995\u09C7|\u0993|\u0987|\u09A4\u09C7|\u09B0)"""
    )
    private val SHORT_ENDINGS_REGEX = Regex(
        """^(?:\u09DF\u09C7\u09B0|\u09C7\u09B0|\u0995\u09C7|\u09DF|\u09A6\u09C7\u09B0)$"""
    )
    private val VOWEL_SIGN_REGEX = Regex("""^[\u09BE-\u09CC\u09CD\u09D7]""")

    private val aliasByBangla = mutableMapOf<String, MutableList<String>>()
    private val aliasByKey = mutableMapOf<String, MutableList<String>>()

    init {
        for ((a, b) in BN_ALIASES) {
            for ((from, to) in listOf(a to b, b to a)) {
                val word = normalizeBangla(from)
                val target = normalizeBangla(to)
                aliasByBangla.getOrPut(word) { mutableListOf() }.add(target)
                val key = soundKey(romanizeWord(word))
                if (key.length >= 2) {
                    aliasByKey.getOrPut(key) { mutableListOf() }.add(target)
                }
            }
        }
    }

    fun normalizeBangla(text: String?): String {
        val raw = text ?: ""
        val nfc = Normalizer.normalize(raw, Normalizer.Form.NFC)
            .replace("\u09A1\u09BC", "\u09DC")
            .replace("\u09A2\u09BC", "\u09DD")
            .replace("\u09AF\u09BC", "\u09DF")
            .replace(ZERO_WIDTH_REGEX, "")
        return BN_DIGIT_REGEX.replace(nfc) { mr ->
            DIGITS.indexOf(mr.value[0]).toString()
        }
    }

    fun romanizeWord(word: String): String {
        val out = StringBuilder()
        val n = word.length
        var i = 0
        while (i < n) {
            val ch = word[i]
            val next = if (i + 1 < n) word[i + 1] else null
            val indep = INDEPENDENT[ch]
            if (indep != null) {
                out.append(indep)
                i++
                continue
            }
            val sign = SIGNS[ch]
            if (sign != null) {
                out.append(sign)
                i++
                continue
            }
            if (ch == 'ং') {
                out.append("ng")
                i++
                continue
            }
            if (ch == 'ঃ' || ch == 'ঁ' || ch == HASANTA || ch == '\u09BC') {
                i++
                continue
            }
            if (ch == 'ৎ') {
                out.append("t")
                i++
                continue
            }
            val sound = CONSONANTS[ch]
            if (sound == null) {
                out.append(ch)
                i++
                continue
            }
            if (ch == '\u09AF' && i > 0 && word[i - 1] == HASANTA) {
                if (next == 'া') {
                    out.append('a')
                    i += 2
                    continue
                }
                if (next != null && SIGNS.containsKey(next)) {
                    i++
                    continue
                }
                if (i + 1 < n) out.append('o')
                i++
                continue
            }
            out.append(sound)
            if (next == HASANTA || (next != null && SIGNS.containsKey(next))) {
                i++
                continue
            }
            if (next == 'ঁ' || next == '\u09BC') {
                val after = if (i + 2 < n) word[i + 2] else null
                if (after == HASANTA || (after != null && SIGNS.containsKey(after))) {
                    i++
                    continue
                }
            }
            if (next != null && (CONSONANTS.containsKey(next) || INDEPENDENT.containsKey(next) ||
                        next == 'ৎ' || next == 'ং' || next == 'ঃ')
            ) {
                out.append('o')
            }
            i++
        }
        return out.toString()
    }

    fun romanize(text: String?): String {
        return normalizeBangla(text)
            .split(NON_BN_DIGIT_REGEX)
            .filter { it.isNotEmpty() }
            .joinToString(" ") { romanizeWord(it) }
    }

    fun soundKey(latin: String?): String {
        var s = Normalizer.normalize((latin ?: "").lowercase(), Normalizer.Form.NFD)
            .replace(DIACRITIC_REGEX, "")
            .replace(NON_ALNUM_REGEX, "")
        s = s
            .replace(Regex("ph|f"), "p")
            .replace("v", "b")
            .replace("z", "j")
            .replace(Regex("q|x"), "k")
            .replace(Regex("sh|ss"), "s")
            .replace(Regex("chh|ch|c"), "s")
            .replace(Regex("([bdgjklmnprst])h"), "$1")
            .replace(Regex("([bdgjklmnprst])y(?=[aeiou])"), "$1")
            .replace(Regex("ee|ii|y(?=[^aeiou]|$)"), "i")
            .replace(Regex("oo|uu"), "u")
            .replace(Regex("ou|au"), "o")
            .replace("w", "")
            .replace("y", "")
            .replace(Regex("[aoe]+"), "a")
            .replace(DOUBLE_CHAR_REGEX, "$1")
        return s
    }

    private fun skeleton(key: String): String = key.replace(Regex("[aiu]"), "").ifEmpty { key }

    private fun spellForm(latin: String?): String {
        return (latin ?: "").lowercase()
            .replace(NON_ALPHA_REGEX, "")
            .replace("v", "bh")
            .replace("f", "ph")
            .replace("z", "j")
            .replace("q", "k")
            .replace("chh", "ch")
            .replace("ee", "i")
            .replace("oo", "u")
            .replace("w", "o")
            .replace(DOUBLE_CHAR_REGEX, "$1")
    }

    private fun dropInherent(word: String): String = word.replace(INHERENT_O_REGEX, "$1")

    private fun spellBonus(spell: String, words: List<String>): Double {
        if (spell.length < 2) return 0.0
        var best = 0.0
        for (word in words) {
            val b = when {
                word == spell || dropInherent(word) == dropInherent(spell) -> 3.0
                spell.length >= 3 && word.startsWith(spell) -> 2.5
                else -> {
                    val d = editDistance(spell, word, 2)
                    when {
                        d == 1 -> if (spell.length >= 5) 1.5 else 1.0
                        d == 2 && spell.length >= 5 -> 0.5
                        else -> 0.0
                    }
                }
            }
            if (b > best) best = b
            if (best == 3.0) break
        }
        return best
    }

    private fun englishWords(text: String?): List<String> {
        return (text ?: "").lowercase()
            .replace("\u201C", "")
            .replace("\u201D", "")
            .replace("\"", "")
            .replace("'", "")
            .replace("\u2019", "")
            .split(Regex("[^a-z0-9]+"))
            .filter { it.isNotEmpty() }
    }

    private fun stem(word: String): String {
        if (word.length <= 3) return word
        if (word.endsWith("ies")) return word.dropLast(3) + "y"
        if (Regex("(s|x|z|ch|sh)es$").containsMatchIn(word)) return word.dropLast(2)
        if (Regex("[^s]s$").containsMatchIn(word)) return word.dropLast(1)
        return word
    }

    fun editDistance(a: String, b: String, limit: Int): Int {
        if (abs(a.length - b.length) > limit) return limit + 1
        var prev = IntArray(b.length + 1) { it }
        for (i in 1..a.length) {
            val row = IntArray(b.length + 1)
            row[0] = i
            var best = row[0]
            for (j in 1..b.length) {
                val cost = if (a[i - 1] == b[j - 1]) 0 else 1
                row[j] = min(min(prev[j] + 1, row[j - 1] + 1), prev[j - 1] + cost)
                best = min(best, row[j])
            }
            if (best > limit) return limit + 1
            prev = row
        }
        return prev[b.length]
    }

    private fun englishScore(token: String, words: List<String>, complete: Boolean = false): Double {
        var best = 0.0
        val t = stem(token)
        for (word in words) {
            val w = stem(word)
            val s = when {
                word == token || w == t -> 4.0
                token.length >= 2 && word.startsWith(token) -> if (complete) 1.4 else 3.0
                token.length >= 5 && editDistance(t, w, 1) <= 1 -> 1.5
                else -> 0.0
            }
            if (s > best) best = s
            if (best == 4.0) break
        }
        return best
    }

    private fun soundScore(key: String, keys: List<String>): Double {
        if (key.isEmpty()) return 0.0
        val bare = if (key.length > 2) key.replace(Regex("[aiu]$"), "") else key
        val skel = skeleton(key)
        var best = 0.0
        for (word in keys) {
            val s = when {
                word == key -> 4.0
                word.startsWith(key) -> if (key.length >= 2) 3.0 else 0.0
                bare.length >= 2 && word == bare -> 3.5
                bare.length >= 3 && word.startsWith(bare) -> 2.5
                key.length >= 3 && word.contains(key) -> 2.0
                key.length >= 4 && editDistance(key, word.take(key.length + 1), 1) <= 1 -> 1.5
                skel.length >= 3 && skeleton(word).startsWith(skel) -> 1.0
                else -> 0.0
            }
            if (s > best) best = s
            if (best == 4.0) break
        }
        return best
    }

    fun buildIndex(
        cards: List<CardEntry>,
        themeData: ThemesFile,
        audio: AudioIndexFile,
        related: Map<String, String> = emptyMap()
    ): SearchIndex {
        val themeById = themeData.themes.associateBy { it.id }
        val cardThemes = themeData.cards
        val audioIds = audio.ids.toHashSet()
        val entries = mutableListOf<SearchEntry>()

        fun fields(bn: String, en: String): SearchFields {
            val bnWords = normalizeBangla(bn).split(NON_BN_DIGIT_REGEX).filter { it.isNotEmpty() }
            return SearchFields(
                bnText = bnWords.joinToString(" "),
                bnSpell = bnWords.map { spellForm(romanizeWord(it)) },
                bnKeys = bnWords.map { soundKey(romanizeWord(it)) }.filter { it.isNotEmpty() },
                enWords = englishWords(en)
            )
        }

        for (card in cards) {
            val themeNames = (cardThemes[card.id] ?: emptyList()).mapNotNull { themeById[it] }
            val cardEnglish = card.id.replace('-', ' ')
            entries += SearchEntry(
                kind = EntryKind.CARD,
                cardId = card.id,
                number = card.number,
                title = card.title,
                front = card.front,
                label = card.title,
                english = cardEnglish,
                main = fields(card.title, cardEnglish),
                extra = fields(
                    themeNames.joinToString(" ") { it.bn },
                    themeNames.joinToString(" ") { it.en }
                )
            )
            card.items.forEachIndexed { itemIndex, item ->
                val english = item.gloss.ifEmpty { item.id.replace('-', ' ') }
                entries += SearchEntry(
                    kind = EntryKind.ITEM,
                    cardId = card.id,
                    number = card.number,
                    title = card.title,
                    front = card.front,
                    itemIndex = itemIndex,
                    itemId = item.id,
                    label = item.label,
                    english = english,
                    hasAudio = audioIds.contains(item.id),
                    main = fields(item.label, "${item.id.replace('-', ' ')} $english"),
                    extra = fields(card.title, ""),
                    related = englishWords(related[item.id] ?: "")
                )
            }
        }

        for (theme in themeData.themes) {
            val count = cards.count { (cardThemes[it.id] ?: emptyList()).contains(theme.id) }
            entries += SearchEntry(
                kind = EntryKind.THEME,
                themeId = theme.id,
                emoji = theme.emoji,
                count = count,
                label = theme.bn,
                english = theme.en,
                main = fields(theme.bn, "${theme.en} ${theme.id.replace('-', ' ')}"),
                extra = fields("", "")
            )
        }

        val englishVocab = HashSet<String>()
        for (entry in entries) {
            for (list in listOf(entry.main.enWords, entry.extra.enWords, entry.related)) {
                for (word in list) {
                    englishVocab.add(word)
                    englishVocab.add(stem(word))
                }
            }
        }

        val itemsByCard = entries.filter { it.kind == EntryKind.ITEM }.groupBy { it.cardId }
        return SearchIndex(
            entries = entries,
            itemsByCard = itemsByCard,
            cardCount = cards.size,
            englishVocab = englishVocab
        )
    }

    private fun banglaWordScore(token: String, words: List<String>): Double {
        var best = 0.0
        for (word in words) {
            val s = when {
                word == token -> 6.5
                word.startsWith(token) -> {
                    val rest = word.substring(token.length)
                    if (token.length <= 2) {
                        if (SHORT_ENDINGS_REGEX.containsMatchIn(rest)) 6.5 else 3.0
                    } else {
                        when {
                            ENDINGS_REGEX.containsMatchIn(rest) -> 6.5
                            VOWEL_SIGN_REGEX.containsMatchIn(rest) -> 3.0
                            else -> 6.0
                        }
                    }
                }
                word.contains(token) -> if (token.length <= 2) 3.0 else 5.0
                else -> 0.0
            }
            if (s > best) best = s
        }
        return best
    }

    private data class PreparedToken(
        val token: String,
        val bangla: Boolean,
        val key: String,
        val aliases: List<String>,
        val english: Boolean,
        val spell: String,
        val spelled: MutableSet<String> = mutableSetOf()
    )

    private data class TokenScore(
        val score: Double,
        val via: SearchVia?,
        val typedName: Boolean,
        val spelling: String
    )

    private data class ScoredResult(
        val entry: SearchEntry,
        var score: Double,
        val via: SearchVia? = null,
        val startsOnly: Boolean = false
    )

    private const val BAND_A = 5.0
    private const val PIVOT = 6.4

    fun search(index: SearchIndex, rawQuery: String, limit: Int = 40): List<SearchEntry> {
        val query = rawQuery.trim()
        if (query.isEmpty()) return emptyList()

        val hasBangla = BANGLA_CHAR_REGEX.containsMatchIn(query)
        val bnQuery = normalizeBangla(query).split(NON_BN_DIGIT_REGEX).filter { it.isNotEmpty() }.joinToString(" ")
        var tokens = if (hasBangla) {
            bnQuery.split(BN_SPLIT_MIXED_REGEX).filter { it.isNotEmpty() }
        } else {
            query.lowercase().split(LATIN_SPLIT_REGEX).filter { it.isNotEmpty() }
        }
        if (tokens.isEmpty()) return emptyList()

        val meaningful = tokens.filter { !STOP.contains(it) }
        if (meaningful.isNotEmpty()) tokens = meaningful

        val prepared = tokens.map { token ->
            val bangla = BANGLA_CHAR_REGEX.containsMatchIn(token)
            val roman = if (bangla) romanizeWord(token) else token
            val key = soundKey(roman)
            val aliases = (if (bangla) aliasByBangla[token] else aliasByKey[key]) ?: emptyList()
            val english = !bangla && (index.englishVocab.contains(token) || index.englishVocab.contains(stem(token)))
            PreparedToken(
                token = token,
                bangla = bangla,
                key = key,
                aliases = aliases,
                english = english,
                spell = spellForm(roman)
            )
        }

        val latinRun = prepared.filter { !it.bangla }.joinToString("") { it.key }.replace(DOUBLE_CHAR_REGEX, "$1")
        val runSkeleton = skeleton(latinRun)

        fun typeWeight(kind: EntryKind): Double = when (kind) {
            EntryKind.ITEM -> 1.0
            EntryKind.CARD -> 0.9
            EntryKind.THEME -> 0.8
            EntryKind.NUMBER -> 1.0
        }

        fun scoreToken(p: PreparedToken, entry: SearchEntry): TokenScore {
            var s = 0.0
            var via: SearchVia? = null
            var typedName = false
            if (p.bangla) {
                when {
                    entry.main.bnText == bnQuery -> {
                        s = 8.0
                        typedName = true
                    }
                    entry.main.bnText.contains(p.token) -> {
                        s = banglaWordScore(p.token, entry.main.bnText.split(' '))
                        typedName = s >= 6.0
                    }
                    entry.extra.bnText.contains(p.token) -> {
                        s = 3.0
                    }
                }
            } else {
                val en = englishScore(p.token, entry.main.enWords, p.english)
                when {
                    en == 4.0 -> {
                        s = 6.5
                        typedName = true
                    }
                    en == 3.0 -> {
                        s = if (p.token.length >= 3) 5.2 else 2.5
                    }
                    en > 0.0 -> {
                        s = en + 0.5
                    }
                }
                val extra = englishScore(p.token, entry.extra.enWords)
                if (extra == 4.0) s = max(s, 3.4)
            }

            val sound = soundScore(p.key, entry.main.bnKeys)
            var spelling = ""
            if (sound > 0.0) {
                val spell = spellBonus(p.spell, entry.main.bnSpell)
                spelling = when (spell) {
                    3.0 -> "exact"
                    2.5 -> "start"
                    else -> ""
                }
                val soundS = if (spell >= 1.5) {
                    if (p.english) min(BAND_A, 2.0 + spell) else 4.5 + spell
                } else {
                    min(3.0, sound * 0.7 + spell) * (if (p.english) 0.5 else 1.0)
                }
                if (soundS > s) {
                    s = soundS
                    if (spelling.isNotEmpty()) p.spelled.add(spelling)
                } else {
                    spelling = ""
                }
            }

            if (p.aliases.isNotEmpty() && s < 7.0) {
                val entryWords = entry.main.bnText.split(' ')
                val target = p.aliases.firstOrNull { entryWords.contains(it) }
                if (target != null) {
                    s = 7.0
                    via = SearchVia.Alias(from = p.token, to = target)
                }
            }

            if (s < 4.4 && !p.bangla && entry.related.isNotEmpty() && englishScore(p.token, entry.related) == 4.0) {
                s = 4.4
                via = SearchVia.Related(from = p.token, sibling = false)
            }

            return TokenScore(s, via, typedName, if (typedName) "" else spelling)
        }

        val scored = LinkedHashMap<SearchEntry, ScoredResult>()
        for (entry in index.entries) {
            var total = 0.0
            var ok = true
            var typedAll = true
            var via: SearchVia? = null
            var startsOnly = false

            for (p in prepared) {
                val ts = scoreToken(p, entry)
                if (ts.score <= 0.0) {
                    ok = false
                    break
                }
                total += ts.score
                via = via ?: ts.via
                typedAll = typedAll && ts.typedName
                if (ts.spelling == "start") startsOnly = true
            }

            if (!ok) {
                if (runSkeleton.length >= 3 && prepared.size > 1 && prepared.all { !it.bangla }) {
                    val joined = entry.main.bnKeys.joinToString("").replace(DOUBLE_CHAR_REGEX, "$1")
                    val whole = skeleton(joined)
                    val limitD = if (latinRun.length >= 7) 2 else 1
                    if (whole.startsWith(runSkeleton) &&
                        editDistance(latinRun, joined.take(latinRun.length + 2), limitD) <= limitD
                    ) {
                        val runScore = (if (whole == runSkeleton) 6.0 else 3.0) * typeWeight(entry.kind)
                        scored[entry] = ScoredResult(entry, runScore, via = null)
                    }
                }
                continue
            }

            val average = total / prepared.size
            val weight = if (entry.kind == EntryKind.THEME && typedAll) 1.3 else typeWeight(entry.kind)
            var score = average * weight
            if (average >= BAND_A) {
                val length = max(1, entry.main.bnKeys.size)
                val lenBonus = if (prepared.size >= length) 0.4 else 0.0
                val enBonus = if (prepared.any { !it.bangla }) 0.3 / max(1, entry.main.enWords.size - 2) else 0.0
                score += lenBonus + enBonus
            }
            scored[entry] = ScoredResult(entry, score, via, startsOnly)
        }

        if (prepared.any { it.spelled.contains("exact") }) {
            for (result in scored.values) {
                if (result.startsOnly && result.score >= BAND_A) {
                    result.score = 3.3
                }
            }
        }

        val pivots = scored.values
            .filter {
                it.entry.kind == EntryKind.ITEM &&
                    it.score >= PIVOT &&
                    it.via !is SearchVia.Related &&
                    (it.entry.main.bnKeys.size <= 2 || it.entry.english.split(' ').size <= 3)
            }
            .sortedWith(compareByDescending<ScoredResult> { it.score }.thenBy { it.entry.number })

        val pivotCards = mutableListOf<SearchEntry>()
        for (res in pivots) {
            if (pivotCards.none { it.cardId == res.entry.cardId }) {
                pivotCards += res.entry
            }
            if (pivotCards.size == 3) break
        }

        pivotCards.forEachIndexed { rank, pivot ->
            val score = 4.2 - rank * 0.2
            for (entry in index.itemsByCard[pivot.cardId].orEmpty()) {
                if (entry === pivot) continue
                val current = scored[entry]
                if (current != null && current.score >= score) continue
                scored[entry] = ScoredResult(
                    entry = entry,
                    score = score,
                    via = SearchVia.Related(from = pivot.label, sibling = true)
                )
            }
        }

        val sorted = scored.values.sortedWith(
            compareByDescending<ScoredResult> { it.score }.thenBy { it.entry.number }
        )
        return sorted.take(limit).map { res ->
            if (res.via != null) res.entry.copy(via = res.via) else res.entry
        }
    }
}
