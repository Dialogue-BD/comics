package com.bhalobhashay.kothacards.data

import kotlinx.serialization.json.Json

/**
 * Extracts raw JSON values from either clean `.json` payloads or live web `.js` files
 * containing `window.<VAR> = {...};` assignments (including files with multiple assignments
 * such as `deck-data.js`).
 */
object JsDataParser {
    val json = Json {
        ignoreUnknownKeys = true
        isLenient = true
        coerceInputValues = true
    }

    fun extractJsonSlice(rawText: String, windowVarName: String? = null): String {
        val trimmed = rawText.trimStart()
        if (windowVarName == null && (trimmed.startsWith("{") || trimmed.startsWith("["))) {
            return extractBalancedValue(trimmed, 0)
        }
        val startIndex = if (windowVarName != null) {
            val regex = Regex("""window\.\Q$windowVarName\E\s*=\s*""")
            val match = regex.find(rawText)
            if (match != null) {
                match.range.last + 1
            } else if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
                return extractBalancedValue(trimmed, 0)
            } else {
                throw IllegalArgumentException("window.$windowVarName assignment not found")
            }
        } else {
            val eqIdx = rawText.indexOf('=')
            if (eqIdx < 0) throw IllegalArgumentException("Expected JSON or window.<VAR> = ...")
            eqIdx + 1
        }
        return extractBalancedValue(rawText, startIndex)
    }

    inline fun <reified T> decode(rawText: String, windowVarName: String? = null): T {
        val slice = extractJsonSlice(rawText, windowVarName)
        return json.decodeFromString(slice)
    }

    private fun extractBalancedValue(text: String, fromIndex: Int): String {
        var i = fromIndex
        val len = text.length
        while (i < len && text[i].isWhitespace()) i++
        if (i >= len) throw IllegalArgumentException("Empty value after assignment")

        val openChar = text[i]
        val closeChar = when (openChar) {
            '{' -> '}'
            '[' -> ']'
            else -> throw IllegalArgumentException("Expected '{' or '[' at index $i, found '$openChar'")
        }

        var depth = 0
        var inString = false
        var escaped = false
        val start = i
        while (i < len) {
            val c = text[i]
            if (inString) {
                if (escaped) {
                    escaped = false
                } else if (c == '\\') {
                    escaped = true
                } else if (c == '"') {
                    inString = false
                }
            } else {
                when (c) {
                    '"' -> inString = true
                    openChar -> depth++
                    closeChar -> {
                        depth--
                        if (depth == 0) {
                            return text.substring(start, i + 1)
                        }
                    }
                }
            }
            i++
        }
        throw IllegalArgumentException("Unterminated JSON object/array starting at $start")
    }
}
