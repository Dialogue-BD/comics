package com.bhalobhashay.kothacards.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.ExperimentalTextApi
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import com.bhalobhashay.kothacards.R

object KothaColors {
    val Paper = Color(0xFFFBF9F0)
    val BgMid = Color(0xFFEDF4E8)
    val BgWarm = Color(0xFFF5EBD8)
    val BgRadialGreen = Color(0xFFD9EBDA)
    val Primary = Color(0xFF245C42)
    val PrimaryHover = Color(0xFF194730)
    val AccentSoft = Color(0xFFE4EFE5)
    val AccentBorder = Color(0xFFC7DDCA)
    val Ink = Color(0xFF172B22)
    val Muted = Color(0xFF4A5D51)
    val Surface = Color(0xFFFFFFFF)
    val SurfaceSoft = Color(0xFFEEF1E9)
    val Glass = Color(0xF5FDFCF6)
    val Border = Color(0xFFCBD7CA)
    val BorderSoft = Color(0xFFDCE5DA)

    val BetaBg = Color(0xFFFEF3C7)
    val BetaBorder = Color(0xFFFCD34D)
    val BetaInk = Color(0xFF92400E)

    val LabelHighlightFill = Color(0x57FBBF24)
    val LabelHighlightStroke = Color(0xE6D69618)

    val CorrectBg = Color(0xFFDCFCE7)
    val CorrectBorder = Color(0xFF16A34A)
    val CorrectInk = Color(0xFF14532D)

    val RecastBg = Color(0xFFFEF3C7)
    val RecastBorder = Color(0xFFD97706)
    val RecastInk = Color(0xFF78350F)

    val WrongBg = Color(0xFFFFE4E6)
    val WrongBorder = Color(0xFFE11D48)
    val WrongInk = Color(0xFF881337)

    val CoachFooterMask = Color(0xFFF3F6F8)
    val HintAccent = Color(0xFF0686BA)
    val HintAccentSoft = Color(0x140686BA)
}

@OptIn(ExperimentalTextApi::class)
val InterFontFamily = FontFamily(
    Font(
        resId = R.font.inter_variable,
        weight = FontWeight.Normal,
        variationSettings = FontVariation.Settings(FontWeight.Normal, androidx.compose.ui.text.font.FontStyle.Normal)
    ),
    Font(
        resId = R.font.inter_variable,
        weight = FontWeight.Medium,
        variationSettings = FontVariation.Settings(FontWeight.Medium, androidx.compose.ui.text.font.FontStyle.Normal)
    ),
    Font(
        resId = R.font.inter_variable,
        weight = FontWeight.SemiBold,
        variationSettings = FontVariation.Settings(FontWeight.SemiBold, androidx.compose.ui.text.font.FontStyle.Normal)
    ),
    Font(
        resId = R.font.inter_variable,
        weight = FontWeight.Bold,
        variationSettings = FontVariation.Settings(FontWeight.Bold, androidx.compose.ui.text.font.FontStyle.Normal)
    ),
    Font(
        resId = R.font.inter_variable,
        weight = FontWeight.ExtraBold,
        variationSettings = FontVariation.Settings(FontWeight.ExtraBold, androidx.compose.ui.text.font.FontStyle.Normal)
    )
)

@OptIn(ExperimentalTextApi::class)
val BengaliFontFamily = FontFamily(
    Font(
        resId = R.font.noto_sans_bengali_variable,
        weight = FontWeight.Normal,
        variationSettings = FontVariation.Settings(FontWeight.Normal, androidx.compose.ui.text.font.FontStyle.Normal)
    ),
    Font(
        resId = R.font.noto_sans_bengali_variable,
        weight = FontWeight.SemiBold,
        variationSettings = FontVariation.Settings(FontWeight.SemiBold, androidx.compose.ui.text.font.FontStyle.Normal)
    ),
    Font(
        resId = R.font.noto_sans_bengali_variable,
        weight = FontWeight.Bold,
        variationSettings = FontVariation.Settings(FontWeight.Bold, androidx.compose.ui.text.font.FontStyle.Normal)
    )
)

private val KothaLightScheme = lightColorScheme(
    primary = KothaColors.Primary,
    onPrimary = Color.White,
    primaryContainer = KothaColors.AccentSoft,
    onPrimaryContainer = KothaColors.PrimaryHover,
    secondary = KothaColors.Muted,
    onSecondary = Color.White,
    secondaryContainer = KothaColors.SurfaceSoft,
    onSecondaryContainer = KothaColors.Ink,
    background = KothaColors.Paper,
    onBackground = KothaColors.Ink,
    surface = KothaColors.Surface,
    onSurface = KothaColors.Ink,
    surfaceVariant = KothaColors.SurfaceSoft,
    onSurfaceVariant = KothaColors.Muted,
    outline = KothaColors.Border,
    outlineVariant = KothaColors.BorderSoft
)

private val baseTypography = Typography()

val KothaTypography = Typography(
    displayLarge = baseTypography.displayLarge.copy(fontFamily = InterFontFamily),
    headlineLarge = baseTypography.headlineLarge.copy(fontFamily = InterFontFamily),
    headlineMedium = baseTypography.headlineMedium.copy(fontFamily = InterFontFamily),
    headlineSmall = baseTypography.headlineSmall.copy(fontFamily = InterFontFamily),
    titleLarge = baseTypography.titleLarge.copy(fontFamily = InterFontFamily),
    titleMedium = baseTypography.titleMedium.copy(fontFamily = InterFontFamily),
    titleSmall = baseTypography.titleSmall.copy(fontFamily = InterFontFamily),
    bodyLarge = baseTypography.bodyLarge.copy(fontFamily = InterFontFamily),
    bodyMedium = baseTypography.bodyMedium.copy(fontFamily = InterFontFamily),
    bodySmall = baseTypography.bodySmall.copy(fontFamily = InterFontFamily),
    labelLarge = baseTypography.labelLarge.copy(fontFamily = InterFontFamily),
    labelMedium = baseTypography.labelMedium.copy(fontFamily = InterFontFamily),
    labelSmall = baseTypography.labelSmall.copy(fontFamily = InterFontFamily)
)

@Composable
fun KothaCardsTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = KothaLightScheme,
        typography = KothaTypography,
        content = content
    )
}
