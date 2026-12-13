package com.bhalobhashay.kothacards.data

import android.content.Context

class PreferencesStore(context: Context) {
    private val prefs = context.getSharedPreferences("kotha_cards_prefs", Context.MODE_PRIVATE)

    var lastCardId: String
        get() = prefs.getString("last_card_id", "") ?: ""
        set(value) = prefs.edit().putString("last_card_id", value).apply()

    var activeThemeId: String
        get() = prefs.getString("active_theme_id", "") ?: ""
        set(value) = prefs.edit().putString("active_theme_id", value).apply()

    var nurturerSlowMode: Boolean
        get() = prefs.getBoolean("nurturer_slow_mode", false)
        set(value) = prefs.edit().putBoolean("nurturer_slow_mode", value).apply()

    var nurturerAutoVoice: Boolean
        get() = prefs.getBoolean("nurturer_auto_voice", true)
        set(value) = prefs.edit().putBoolean("nurturer_auto_voice", value).apply()

    var reporterRole: String
        get() = prefs.getString("reporter_role", "") ?: ""
        set(value) = prefs.edit().putString("reporter_role", value).apply()

    var reporterName: String
        get() = prefs.getString("reporter_name", "") ?: ""
        set(value) = prefs.edit().putString("reporter_name", value).apply()

    var reporterUiLang: String
        get() = prefs.getString("reporter_ui_lang", "en") ?: "en"
        set(value) = prefs.edit().putString("reporter_ui_lang", value).apply()
}
