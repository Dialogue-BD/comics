package com.bhalobhashay.kothacards.ui.components

import android.Manifest
import android.content.pm.PackageManager
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.core.content.ContextCompat
import coil.ImageLoader
import com.bhalobhashay.kothacards.audio.VoiceRecorder
import com.bhalobhashay.kothacards.data.CardEntry
import com.bhalobhashay.kothacards.data.DeckSnapshot
import com.bhalobhashay.kothacards.data.MediaResolver
import com.bhalobhashay.kothacards.data.PreferencesStore
import com.bhalobhashay.kothacards.data.ReportSubmitOutcome
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaColors
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.io.File

private val STRINGS_EN = mapOf(
    "title" to "Report a problem", "card" to "Card", "close" to "Close", "back" to "Back", "next" to "Next",
    "step" to "Step {n} of {t}",
    "whoQ" to "Who is reporting?", "whoNative" to "I speak Bangla as my first language", "whoLearner" to "I am learning Bangla",
    "nameLabel" to "Your name (optional)", "namePh" to "So we can ask you if we have a question",
    "partQ" to "Which part of this card has the problem?", "partPicture" to "A picture", "partTitle" to "The card's title",
    "partQuestion" to "A question on the back", "partCard" to "The whole card / something else",
    "pickPicture" to "Tap the picture with the problem.", "pickQuestion" to "Tap the question with the problem.",
    "problemQ" to "What is the problem?",
    "c_pronunciation" to "The recording doesn't sound right", "c_spelling" to "The word is spelled wrong",
    "c_wrongWord" to "The word doesn't match the picture", "c_uncommon" to "The word is correct, but people don't usually say it",
    "c_better" to "I know a better or more common word", "c_english" to "The English meaning is wrong",
    "c_picture" to "The picture is wrong or strange", "c_qUnclear" to "The question doesn't make sense",
    "c_qGrammar" to "Spelling or grammar mistake in the question", "c_qUnnatural" to "People wouldn't say it this way",
    "c_qHard" to "Too hard for beginners", "c_qSensitive" to "It could upset or offend someone",
    "c_title" to "The title is wrong or unnatural", "c_titleSpelling" to "The title is spelled wrong", "c_other" to "Something else",
    "detailsQ" to "Tell us more", "listen" to "Play the recording",
    "whatWrongSound" to "What sounds wrong? (tick any)",
    "s_endVowel" to "A sound is missing at the end (e.g. a final ও)", "s_extraVowel" to "An extra sound in the middle",
    "s_rr" to "ড় or ঢ় sounds like ড or ঢ", "s_vowel" to "A vowel sounds wrong", "s_consonant" to "A consonant sounds wrong",
    "s_stress" to "The rhythm or stress is wrong", "s_robotic" to "It sounds robotic, cut off or noisy", "s_differentWord" to "It says a different word",
    "howShouldSound" to "How should it sound? Write it the way it is said (optional)",
    "recordYours" to "Record how you would say it (optional)", "recStart" to "● Record", "recStop" to "■ Stop",
    "recAgain" to "Record again", "recPlay" to "Play your recording",
    "recNoMic" to "Microphone permission is needed to record. You can still send the report.",
    "correctSpelling" to "Correct spelling", "correctWord" to "The word it should be", "betterWord" to "Your suggested word",
    "whereUsed" to "Where is your word used?", "u_everyday" to "Everyday speech in Bangladesh", "u_formal" to "Formal or written Bangla",
    "u_regional" to "One region or district", "u_family" to "In families / with children", "regionPh" to "Which region? (optional)",
    "correctEnglish" to "The correct English meaning",
    "whatWrongPicture" to "What is wrong with the picture? (tick any)",
    "p_differentObject" to "It shows a different thing", "p_strange" to "Strange details (hands, faces, extra parts, odd text)",
    "p_notBd" to "It doesn't look like it does in Bangladesh", "p_culture" to "It isn't culturally appropriate",
    "p_hard" to "It's hard to recognise", "p_mismatch" to "It doesn't match the word",
    "betterQuestion" to "A better way to ask it (optional)", "describe" to "Describe the problem",
    "anythingElse" to "Anything else? (optional)", "describePh" to "Write in English or Bangla",
    "required" to "Please fill this in.", "pickOne" to "Please choose one.",
    "reviewQ" to "Check and send", "reviewPart" to "Part", "reviewProblem" to "Problem",
    "reviewDetails" to "Details", "reviewSuggest" to "Suggestion", "reviewRecording" to "Voice recording attached",
    "send" to "Send report", "sending" to "Sending…",
    "thanks" to "Thank you! Report #{id} was sent.",
    "thanksQueued" to "You seem to be offline. The report is saved on this device and will be sent next time you open the deck.",
    "sendFailed" to "The report couldn't be sent: {e}", "another" to "Report another problem",
    "picture" to "Picture", "question" to "Question", "titlePart" to "Title", "wholeCard" to "Whole card"
)

private val STRINGS_BN = mapOf(
    "title" to "সমস্যা জানান", "card" to "কার্ড", "close" to "বন্ধ করুন", "back" to "পেছনে", "next" to "পরের ধাপ",
    "step" to "ধাপ {n} / {t}",
    "whoQ" to "কে জানাচ্ছেন?", "whoNative" to "বাংলা আমার মাতৃভাষা", "whoLearner" to "আমি বাংলা শিখছি",
    "nameLabel" to "আপনার নাম (না দিলেও চলবে)", "namePh" to "কিছু জানার দরকার হলে যেন আপনাকে জিজ্ঞেস করতে পারি",
    "partQ" to "কার্ডের কোন অংশে সমস্যা?", "partPicture" to "একটা ছবি", "partTitle" to "কার্ডের শিরোনাম",
    "partQuestion" to "পেছনের একটা প্রশ্ন", "partCard" to "পুরো কার্ড / অন্য কিছু",
    "pickPicture" to "যে ছবিতে সমস্যা, সেটায় চাপ দিন।", "pickQuestion" to "যে প্রশ্নে সমস্যা, সেটায় চাপ দিন।",
    "problemQ" to "সমস্যাটা কী?",
    "c_pronunciation" to "রেকর্ডিংয়ের উচ্চারণ ঠিক নেই", "c_spelling" to "শব্দের বানান ভুল",
    "c_wrongWord" to "শব্দটা ছবির সাথে মেলে না", "c_uncommon" to "শব্দটা ঠিক, কিন্তু মানুষ সাধারণত এভাবে বলে না",
    "c_better" to "আমি এর চেয়ে ভালো বা বেশি চলতি শব্দ জানি", "c_english" to "ইংরেজি অর্থ ভুল",
    "c_picture" to "ছবিটা ভুল বা অদ্ভুত", "c_qUnclear" to "প্রশ্নটার মানে বোঝা যায় না",
    "c_qGrammar" to "প্রশ্নে বানান বা ব্যাকরণের ভুল", "c_qUnnatural" to "মানুষ এভাবে বলে না",
    "c_qHard" to "নতুন শিক্ষার্থীদের জন্য খুব কঠিন", "c_qSensitive" to "কেউ কষ্ট পেতে বা অসন্তুষ্ট হতে পারেন",
    "c_title" to "শিরোনাম ভুল বা অস্বাভাবিক", "c_titleSpelling" to "শিরোনামের বানান ভুল", "c_other" to "অন্য কিছু",
    "detailsQ" to "আরেকটু বলুন", "listen" to "রেকর্ডিংটা শুনুন",
    "whatWrongSound" to "কোথায় ভুল শোনাচ্ছে? (যতগুলো খাটে, টিক দিন)",
    "s_endVowel" to "শেষে একটা ধ্বনি বাদ পড়েছে (যেমন শেষের ও)", "s_extraVowel" to "মাঝখানে বাড়তি একটা ধ্বনি এসেছে",
    "s_rr" to "ড় বা ঢ় শুনতে ড বা ঢ-এর মতো লাগছে", "s_vowel" to "একটা স্বরধ্বনি ভুল", "s_consonant" to "একটা ব্যঞ্জনধ্বনি ভুল",
    "s_stress" to "ছন্দ বা জোর ভুল জায়গায়", "s_robotic" to "যান্ত্রিক, কাটা কাটা বা অস্পষ্ট শোনাচ্ছে", "s_differentWord" to "অন্য একটা শব্দ বলছে",
    "howShouldSound" to "কীভাবে বলা উচিত? যেভাবে উচ্চারণ হয়, সেভাবে লিখুন (না দিলেও চলবে)",
    "recordYours" to "আপনি নিজে কীভাবে বলেন, রেকর্ড করুন (না দিলেও চলবে)", "recStart" to "● রেকর্ড", "recStop" to "■ থামান",
    "recAgain" to "আবার রেকর্ড করুন", "recPlay" to "আপনার রেকর্ডিং শুনুন",
    "recNoMic" to "রেকর্ড করতে মাইক্রোফোনের অনুমতি দরকার। তবু রিপোর্টটা পাঠাতে পারবেন।",
    "correctSpelling" to "সঠিক বানান", "correctWord" to "যে শব্দটা হওয়া উচিত", "betterWord" to "আপনার প্রস্তাবিত শব্দ",
    "whereUsed" to "আপনার শব্দটা কোথায় চলে?", "u_everyday" to "বাংলাদেশে প্রতিদিনের কথাবার্তায়", "u_formal" to "আনুষ্ঠানিক বা লেখার ভাষায়",
    "u_regional" to "কোনো একটা অঞ্চল বা জেলায়", "u_family" to "পরিবারে / বাচ্চাদের সাথে", "regionPh" to "কোন অঞ্চল? (না দিলেও চলবে)",
    "correctEnglish" to "সঠিক ইংরেজি অর্থ",
    "whatWrongPicture" to "ছবিতে কী সমস্যা? (যতগুলো খাটে, টিক দিন)",
    "p_differentObject" to "অন্য একটা জিনিস দেখাচ্ছে", "p_strange" to "অদ্ভুত কিছু আছে (হাত, মুখ, বাড়তি অংশ, অদ্ভুত লেখা)",
    "p_notBd" to "বাংলাদেশে জিনিসটা এমন দেখতে না", "p_culture" to "সাংস্কৃতিকভাবে মানানসই না",
    "p_hard" to "চেনা কঠিন", "p_mismatch" to "শব্দের সাথে মেলে না",
    "betterQuestion" to "আরও ভালোভাবে প্রশ্নটা কীভাবে করা যায় (না দিলেও চলবে)", "describe" to "সমস্যাটা লিখুন",
    "anythingElse" to "আর কিছু? (না দিলেও চলবে)", "describePh" to "বাংলা বা ইংরেজিতে লিখুন",
    "required" to "এটা লিখতে হবে।", "pickOne" to "একটা বেছে নিন।",
    "reviewQ" to "দেখে নিয়ে পাঠান", "reviewPart" to "অংশ", "reviewProblem" to "সমস্যা",
    "reviewDetails" to "বিস্তারিত", "reviewSuggest" to "প্রস্তাব", "reviewRecording" to "কণ্ঠের রেকর্ডিং যুক্ত আছে",
    "send" to "রিপোর্ট পাঠান", "sending" to "পাঠানো হচ্ছে…",
    "thanks" to "ধন্যবাদ! রিপোর্ট নম্বর {id} পাঠানো হয়েছে।",
    "thanksQueued" to "মনে হচ্ছে ইন্টারনেট নেই। রিপোর্টটা এই ডিভাইসে রাখা হয়েছে, পরের বার ডেক খুললে পাঠানো হবে।",
    "sendFailed" to "রিপোর্টটা পাঠানো যায়নি: {e}", "another" to "আরেকটা সমস্যা জানান",
    "picture" to "ছবি", "question" to "প্রশ্ন", "titlePart" to "শিরোনাম", "wholeCard" to "পুরো কার্ড"
)

private val PROBLEMS_BY_KIND = mapOf(
    "item" to listOf(
        "pronunciation" to "c_pronunciation", "spelling" to "c_spelling", "wrong-word" to "c_wrongWord",
        "uncommon-word" to "c_uncommon", "better-word" to "c_better", "picture" to "c_picture",
        "english-meaning" to "c_english", "other" to "c_other"
    ),
    "question" to listOf(
        "question-unclear" to "c_qUnclear", "question-grammar" to "c_qGrammar", "question-unnatural" to "c_qUnnatural",
        "question-too-hard" to "c_qHard", "question-sensitive" to "c_qSensitive", "other" to "c_other"
    ),
    "title" to listOf("title" to "c_title", "spelling" to "c_titleSpelling", "other" to "c_other"),
    "card" to listOf("picture" to "c_picture", "other" to "c_other")
)

private val SOUND_FAULTS = listOf("s_endVowel", "s_extraVowel", "s_rr", "s_vowel", "s_consonant", "s_stress", "s_robotic", "s_differentWord")
private val PICTURE_FAULTS = listOf("p_differentObject", "p_strange", "p_notBd", "p_culture", "p_hard", "p_mismatch")
private val USAGE_OPTIONS = listOf("u_everyday", "u_formal", "u_regional", "u_family")

@Composable
fun ReportWizardDialog(
    card: CardEntry,
    snapshot: DeckSnapshot,
    mediaResolver: MediaResolver,
    imageLoader: ImageLoader,
    preferences: PreferencesStore,
    voiceRecorder: VoiceRecorder,
    onPlayItem: (Int) -> Unit,
    onSubmit: suspend (
        role: String, name: String, uiLang: String, kind: String, targetIndex: Int,
        category: String, faults: List<String>, usage: List<String>, region: String,
        suggestion: String, description: String, audioFile: File?
    ) -> ReportSubmitOutcome,
    onDismiss: () -> Unit
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()

    var uiLang by remember { mutableStateOf(preferences.reporterUiLang.ifEmpty { "en" }) }
    var role by remember { mutableStateOf(preferences.reporterRole) }
    var name by remember { mutableStateOf(preferences.reporterName) }
    var kind by remember { mutableStateOf("") }
    var targetIndex by remember { mutableIntStateOf(-1) }
    var category by remember { mutableStateOf("") }
    val faults = remember { mutableStateListOf<String>() }
    val usage = remember { mutableStateListOf<String>() }
    var region by remember { mutableStateOf("") }
    var suggestion by remember { mutableStateOf("") }
    var description by remember { mutableStateOf("") }
    var recordedFile by remember { mutableStateOf<File?>(null) }
    var isRecording by remember { mutableStateOf(false) }
    var micNotice by remember { mutableStateOf("") }
    var stepIdx by remember { mutableIntStateOf(if (role.isNotEmpty()) 1 else 0) }
    var errorMsg by remember { mutableStateOf("") }
    var sending by remember { mutableStateOf(false) }
    var doneMessage by remember { mutableStateOf<String?>(null) }

    val micPermLauncher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) {
            if (voiceRecorder.startRecording()) {
                isRecording = true
                micNotice = ""
                scope.launch {
                    delay(20_000L)
                    if (isRecording) {
                        recordedFile = voiceRecorder.stopRecording()
                        isRecording = false
                    }
                }
            }
        } else {
            micNotice = if (uiLang == "bn") STRINGS_BN["recNoMic"]!! else STRINGS_EN["recNoMic"]!!
        }
    }

    fun t(key: String, vars: Map<String, String> = emptyMap()): String {
        var str = (if (uiLang == "bn") STRINGS_BN[key] else STRINGS_EN[key]) ?: STRINGS_EN[key] ?: key
        vars.forEach { (k, v) -> str = str.replace("{$k}", v) }
        return str
    }

    val stepsList = buildList {
        add("who")
        add("part")
        if (kind == "item" || kind == "question") add("pick")
        add("problem")
        add("details")
        add("review")
    }
    val currentStep = stepsList.getOrElse(stepIdx) { "review" }

    fun validateStep(nameKey: String): String {
        return when (nameKey) {
            "who" -> if (role.isEmpty()) t("pickOne") else ""
            "part" -> if (kind.isEmpty()) t("pickOne") else ""
            "pick" -> if (targetIndex < 0) t("pickOne") else ""
            "problem" -> if (category.isEmpty()) t("pickOne") else ""
            "details" -> {
                if (category in listOf("spelling", "better-word", "english-meaning") && suggestion.trim().isEmpty()) {
                    return t("required")
                }
                if ((category == "other" || kind == "card") && description.trim().isEmpty()) {
                    return t("required")
                }
                if (category in listOf("pronunciation", "picture") &&
                    faults.isEmpty() && description.trim().isEmpty() && suggestion.trim().isEmpty() && recordedFile == null
                ) {
                    return t("pickOne")
                }
                ""
            }
            else -> ""
        }
    }

    fun resetWizard() {
        voiceRecorder.clearFile()
        kind = ""
        targetIndex = -1
        category = ""
        faults.clear()
        usage.clear()
        region = ""
        suggestion = ""
        description = ""
        recordedFile = null
        isRecording = false
        errorMsg = ""
        doneMessage = null
        stepIdx = if (role.isNotEmpty()) 1 else 0
    }

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            shape = RoundedCornerShape(20.dp),
            color = KothaColors.Surface,
            border = BorderStroke(1.dp, KothaColors.Border),
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 18.dp)
                .heightIn(max = 680.dp)
                .imePadding()
        ) {
            Column(modifier = Modifier.fillMaxWidth()) {
                // Header
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = if (doneMessage != null) t("title") else "${t("card")} ${card.number} · ${t("step", mapOf("n" to (stepIdx + 1).toString(), "t" to stepsList.size.toString()))}",
                            color = KothaColors.Primary,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = card.title,
                            fontFamily = BengaliFontFamily,
                            color = KothaColors.Ink,
                            fontSize = 16.sp,
                            fontWeight = FontWeight.ExtraBold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                        Surface(
                            shape = RoundedCornerShape(999.dp),
                            border = BorderStroke(1.dp, KothaColors.Border),
                            color = KothaColors.Surface
                        ) {
                            Row {
                                listOf("en" to "English", "bn" to "বাংলা").forEach { (code, lbl) ->
                                    Box(
                                        modifier = Modifier
                                            .background(if (uiLang == code) KothaColors.AccentSoft else Color.Transparent)
                                            .clickable { uiLang = code }
                                            .padding(horizontal = 10.dp, vertical = 6.dp)
                                    ) {
                                        Text(
                                            text = lbl,
                                            fontFamily = if (code == "bn") BengaliFontFamily else com.bhalobhashay.kothacards.ui.theme.InterFontFamily,
                                            fontSize = 12.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = KothaColors.Ink
                                        )
                                    }
                                }
                            }
                        }

                        Surface(
                            shape = RoundedCornerShape(999.dp),
                            color = KothaColors.SurfaceSoft,
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .clickable(onClick = onDismiss)
                        ) {
                            Text("×", fontSize = 18.sp, fontWeight = FontWeight.Bold, modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp))
                        }
                    }
                }
                HorizontalDivider(color = KothaColors.Border)

                // Body
                Column(
                    modifier = Modifier
                        .weight(1f, fill = false)
                        .fillMaxWidth()
                        .verticalScroll(rememberScrollState())
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    if (doneMessage != null) {
                        Text("✓", fontSize = 28.sp, color = KothaColors.Primary, fontWeight = FontWeight.Bold)
                        Text(doneMessage!!, color = KothaColors.Ink, fontSize = 15.sp, fontWeight = FontWeight.SemiBold)
                        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            Button(
                                colors = ButtonDefaults.buttonColors(containerColor = KothaColors.Primary),
                                onClick = { resetWizard() }
                            ) { Text(t("another")) }
                            OutlinedButton(onClick = onDismiss) { Text(t("close")) }
                        }
                    } else {
                        when (currentStep) {
                            "who" -> {
                                Text(t("whoQ"), fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Ink)
                                WizardChoiceRow(t("whoNative"), role == "bangla-speaker") { role = "bangla-speaker" }
                                WizardChoiceRow(t("whoLearner"), role == "learner") { role = "learner" }
                                Text(t("nameLabel"), fontWeight = FontWeight.Bold, fontSize = 13.sp, color = KothaColors.Ink)
                                OutlinedTextField(
                                    value = name,
                                    onValueChange = { name = it },
                                    placeholder = { Text(t("namePh")) },
                                    singleLine = true,
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }
                            "part" -> {
                                Text(t("partQ"), fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Ink)
                                val pickKind: (String) -> Unit = { next ->
                                    if (kind != next) {
                                        kind = next
                                        targetIndex = -1
                                        category = ""
                                    }
                                }
                                WizardChoiceRow(t("partPicture"), kind == "item") { pickKind("item") }
                                WizardChoiceRow(t("partTitle"), kind == "title") { pickKind("title") }
                                if (card.questions.isNotEmpty()) {
                                    WizardChoiceRow(t("partQuestion"), kind == "question") { pickKind("question") }
                                }
                                WizardChoiceRow(t("partCard"), kind == "card") { pickKind("card") }
                            }
                            "pick" -> {
                                if (kind == "item") {
                                    Text(t("pickPicture"), fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Ink)
                                    val frontModel = remember(card.front) { mediaResolver.imageModel(card.front) }
                                    LazyVerticalGrid(
                                        columns = GridCells.Fixed(3),
                                        verticalArrangement = Arrangement.spacedBy(8.dp),
                                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .height(230.dp)
                                    ) {
                                        items(card.items.size) { idx ->
                                            val item = card.items[idx]
                                            val selected = targetIndex == idx
                                            Surface(
                                                shape = RoundedCornerShape(12.dp),
                                                border = BorderStroke(if (selected) 2.5.dp else 1.dp, if (selected) KothaColors.Primary else KothaColors.Border),
                                                modifier = Modifier
                                                    .aspectRatio(1f)
                                                    .clip(RoundedCornerShape(12.dp))
                                                    .clickable { targetIndex = idx }
                                            ) {
                                                Box(modifier = Modifier.fillMaxSize()) {
                                                    CroppedCardItemImage(
                                                        imageModel = frontModel,
                                                        imageLoader = imageLoader,
                                                        itemIndex = idx,
                                                        contentDescription = item.label,
                                                        modifier = Modifier.fillMaxSize()
                                                    )
                                                    Surface(
                                                        shape = RoundedCornerShape(6.dp),
                                                        color = KothaColors.Glass,
                                                        modifier = Modifier
                                                            .align(Alignment.BottomCenter)
                                                            .fillMaxWidth()
                                                            .padding(4.dp)
                                                    ) {
                                                        Text(
                                                            text = item.label,
                                                            fontFamily = BengaliFontFamily,
                                                            fontSize = 11.sp,
                                                            fontWeight = FontWeight.Bold,
                                                            textAlign = TextAlign.Center,
                                                            maxLines = 1,
                                                            overflow = TextOverflow.Ellipsis,
                                                            modifier = Modifier.padding(2.dp)
                                                        )
                                                    }
                                                }
                                            }
                                        }
                                    }
                                } else {
                                    Text(t("pickQuestion"), fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Ink)
                                    card.questions.forEachIndexed { idx, q ->
                                        WizardChoiceRow("${idx + 1}. $q", targetIndex == idx, isBengali = true) { targetIndex = idx }
                                    }
                                }
                            }
                            "problem" -> {
                                Text(t("problemQ"), fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Ink)
                                if (kind == "item") {
                                    card.items.getOrNull(targetIndex)?.let { item ->
                                        Text("${item.label} — ${item.gloss}", fontFamily = BengaliFontFamily, color = KothaColors.Muted, fontSize = 13.sp)
                                    }
                                }
                                val choices = (PROBLEMS_BY_KIND[kind] ?: PROBLEMS_BY_KIND["card"]!!).filter { (code, _) ->
                                    if (kind == "item" && code == "pronunciation") {
                                        val id = card.items.getOrNull(targetIndex)?.id
                                        id != null && snapshot.wordAudioIds.contains(id)
                                    } else true
                                }
                                choices.forEach { (code, strKey) ->
                                    WizardChoiceRow(t(strKey), category == code) {
                                        category = code
                                        faults.clear()
                                    }
                                }
                            }
                            "details" -> {
                                Text(t("detailsQ"), fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Ink)
                                if (kind == "item") {
                                    card.items.getOrNull(targetIndex)?.let { item ->
                                        Text("${item.label} — ${item.gloss}", fontFamily = BengaliFontFamily, color = KothaColors.Muted, fontSize = 13.sp)
                                    }
                                } else if (kind == "question") {
                                    card.questions.getOrNull(targetIndex)?.let { q ->
                                        Text("${targetIndex + 1}. $q", fontFamily = BengaliFontFamily, color = KothaColors.Muted, fontSize = 13.sp)
                                    }
                                }

                                val toggleList: (MutableList<String>, String) -> Unit = { list, key ->
                                    if (list.contains(key)) list.remove(key) else list.add(key)
                                }

                                val showRecorder = category in listOf("pronunciation", "wrong-word", "uncommon-word", "better-word")

                                when (category) {
                                    "pronunciation" -> {
                                        OutlinedButton(onClick = { onPlayItem(targetIndex) }) {
                                            Text("🔊 ${t("listen")}")
                                        }
                                        Text(t("whatWrongSound"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        SOUND_FAULTS.forEach { k ->
                                            WizardCheckRow(t(k), faults.contains(k)) { toggleList(faults, k) }
                                        }
                                        Text(t("howShouldSound"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        OutlinedTextField(value = suggestion, onValueChange = { suggestion = it }, singleLine = true, modifier = Modifier.fillMaxWidth())
                                    }
                                    "spelling" -> {
                                        Text(t("correctSpelling"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        OutlinedTextField(value = suggestion, onValueChange = { suggestion = it }, singleLine = true, modifier = Modifier.fillMaxWidth())
                                    }
                                    "wrong-word", "uncommon-word", "better-word" -> {
                                        Text(t(if (category == "better-word") "betterWord" else "correctWord"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        OutlinedTextField(value = suggestion, onValueChange = { suggestion = it }, singleLine = true, modifier = Modifier.fillMaxWidth())
                                        Text(t("whereUsed"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        USAGE_OPTIONS.forEach { k ->
                                            WizardCheckRow(t(k), usage.contains(k)) { toggleList(usage, k) }
                                        }
                                        OutlinedTextField(
                                            value = region,
                                            onValueChange = { region = it },
                                            placeholder = { Text(t("regionPh")) },
                                            singleLine = true,
                                            modifier = Modifier.fillMaxWidth()
                                        )
                                    }
                                    "english-meaning" -> {
                                        Text(t("correctEnglish"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        OutlinedTextField(value = suggestion, onValueChange = { suggestion = it }, singleLine = true, modifier = Modifier.fillMaxWidth())
                                    }
                                    "picture" -> {
                                        Text(t("whatWrongPicture"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        PICTURE_FAULTS.forEach { k ->
                                            WizardCheckRow(t(k), faults.contains(k)) { toggleList(faults, k) }
                                        }
                                    }
                                    "question-unclear", "question-grammar", "question-unnatural", "question-too-hard", "question-sensitive" -> {
                                        Text(t("betterQuestion"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        OutlinedTextField(value = suggestion, onValueChange = { suggestion = it }, minLines = 2, modifier = Modifier.fillMaxWidth())
                                    }
                                    "title" -> {
                                        Text(t("correctWord"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        OutlinedTextField(value = suggestion, onValueChange = { suggestion = it }, singleLine = true, modifier = Modifier.fillMaxWidth())
                                    }
                                }

                                if (showRecorder) {
                                    Text(t("recordYours"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                        Button(
                                            colors = ButtonDefaults.buttonColors(
                                                containerColor = if (isRecording) Color(0xFF9F1239) else KothaColors.SurfaceSoft,
                                                contentColor = if (isRecording) Color.White else KothaColors.Ink
                                            ),
                                            onClick = {
                                                if (isRecording) {
                                                    recordedFile = voiceRecorder.stopRecording()
                                                    isRecording = false
                                                } else {
                                                    val granted = ContextCompat.checkSelfPermission(context, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED
                                                    if (granted) {
                                                        if (voiceRecorder.startRecording()) {
                                                            isRecording = true
                                                            micNotice = ""
                                                            scope.launch {
                                                                delay(20_000L)
                                                                if (isRecording) {
                                                                    recordedFile = voiceRecorder.stopRecording()
                                                                    isRecording = false
                                                                }
                                                            }
                                                        }
                                                    } else {
                                                        micPermLauncher.launch(Manifest.permission.RECORD_AUDIO)
                                                    }
                                                }
                                            }
                                        ) {
                                            Text(if (isRecording) t("recStop") else if (recordedFile != null) t("recAgain") else t("recStart"))
                                        }

                                        if (recordedFile != null && !isRecording) {
                                            OutlinedButton(onClick = { voiceRecorder.playPreview(recordedFile!!) }) {
                                                Text("▶ ${t("recPlay")}")
                                            }
                                        }
                                    }
                                    if (micNotice.isNotEmpty()) {
                                        Text(micNotice, color = KothaColors.Muted, fontSize = 12.sp)
                                    }
                                }

                                val mustDescribe = category == "other" || kind == "card"
                                Text(t(if (mustDescribe) "describe" else "anythingElse"), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                OutlinedTextField(
                                    value = description,
                                    onValueChange = { description = it },
                                    placeholder = { Text(t("describePh")) },
                                    minLines = 3,
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }
                            "review" -> {
                                Text(t("reviewQ"), fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = KothaColors.Ink)
                                val partSummary = when (kind) {
                                    "item" -> {
                                        val it = card.items.getOrNull(targetIndex)
                                        "${t("picture")} ${targetIndex + 1}: ${it?.label.orEmpty()} (${it?.gloss.orEmpty()})"
                                    }
                                    "question" -> "${t("question")} ${targetIndex + 1}: ${card.questions.getOrNull(targetIndex).orEmpty()}"
                                    "title" -> "${t("titlePart")}: ${card.title}"
                                    else -> t("wholeCard")
                                }
                                val probKey = (PROBLEMS_BY_KIND[kind] ?: emptyList()).firstOrNull { it.first == category }?.second
                                val probSummary = probKey?.let { t(it) } ?: category
                                val detailList = (faults + usage).map { t(it) } + listOfNotNull(region.takeIf { it.isNotBlank() })

                                ReviewLine(t("reviewPart"), partSummary)
                                ReviewLine(t("reviewProblem"), probSummary)
                                if (detailList.isNotEmpty()) ReviewLine(t("reviewDetails"), detailList.joinToString(" · "))
                                if (suggestion.isNotBlank()) ReviewLine(t("reviewSuggest"), suggestion)
                                if (description.isNotBlank()) ReviewLine("✎", description)
                                if (recordedFile != null) ReviewLine("🎙", t("reviewRecording"))
                            }
                        }

                        if (errorMsg.isNotEmpty()) {
                            Text(errorMsg, color = KothaColors.WrongInk, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                        }
                    }
                }

                // Footer buttons
                if (doneMessage == null) {
                    HorizontalDivider(color = KothaColors.Border)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp, vertical = 12.dp),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        OutlinedButton(
                            enabled = stepIdx > 0 && !sending,
                            onClick = {
                                if (isRecording) {
                                    recordedFile = voiceRecorder.stopRecording()
                                    isRecording = false
                                }
                                errorMsg = ""
                                stepIdx = (stepIdx - 1).coerceAtLeast(0)
                            }
                        ) { Text(t("back")) }

                        if (currentStep == "review") {
                            Button(
                                enabled = !sending,
                                colors = ButtonDefaults.buttonColors(containerColor = KothaColors.Primary),
                                onClick = {
                                    sending = true
                                    errorMsg = ""
                                    scope.launch {
                                        val res = onSubmit(
                                            role, name, uiLang, kind, targetIndex, category,
                                            faults.toList(), usage.toList(), region, suggestion, description, recordedFile
                                        )
                                        sending = false
                                        when (res) {
                                            is ReportSubmitOutcome.Sent -> doneMessage = t("thanks", mapOf("id" to (res.reportId?.toString() ?: "")))
                                            ReportSubmitOutcome.QueuedOffline -> doneMessage = t("thanksQueued")
                                            is ReportSubmitOutcome.Rejected -> errorMsg = t("sendFailed", mapOf("e" to res.message))
                                        }
                                    }
                                }
                            ) {
                                Text(if (sending) t("sending") else t("send"), fontWeight = FontWeight.Bold)
                            }
                        } else {
                            Button(
                                colors = ButtonDefaults.buttonColors(containerColor = KothaColors.Primary),
                                onClick = {
                                    if (isRecording) {
                                        recordedFile = voiceRecorder.stopRecording()
                                        isRecording = false
                                    }
                                    val err = validateStep(currentStep)
                                    if (err.isNotEmpty()) {
                                        errorMsg = err
                                    } else {
                                        errorMsg = ""
                                        stepIdx = (stepIdx + 1).coerceAtMost(stepsList.lastIndex)
                                    }
                                }
                            ) { Text(t("next"), fontWeight = FontWeight.Bold) }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun WizardChoiceRow(
    label: String,
    selected: Boolean,
    isBengali: Boolean = false,
    onClick: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = if (selected) KothaColors.AccentSoft else KothaColors.SurfaceSoft,
        border = BorderStroke(if (selected) 2.dp else 1.dp, if (selected) KothaColors.Primary else KothaColors.Border),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .clickable(onClick = onClick)
    ) {
        Text(
            text = label,
            fontFamily = if (isBengali) BengaliFontFamily else com.bhalobhashay.kothacards.ui.theme.InterFontFamily,
            color = KothaColors.Ink,
            fontSize = 14.sp,
            fontWeight = FontWeight.Medium,
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp)
        )
    }
}

@Composable
private fun WizardCheckRow(
    label: String,
    checked: Boolean,
    onToggle: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = if (checked) KothaColors.AccentSoft else KothaColors.SurfaceSoft,
        border = BorderStroke(1.dp, if (checked) KothaColors.Primary else KothaColors.Border),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .clickable(onClick = onToggle)
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
        ) {
            Checkbox(
                checked = checked,
                onCheckedChange = { onToggle() },
                colors = CheckboxDefaults.colors(checkedColor = KothaColors.Primary)
            )
            Text(text = label, color = KothaColors.Ink, fontSize = 14.sp)
        }
    }
}

@Composable
private fun ReviewLine(title: String, value: String) {
    Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
        Text(title, color = KothaColors.Primary, fontSize = 12.sp, fontWeight = FontWeight.ExtraBold)
        Text(value, fontFamily = BengaliFontFamily, color = KothaColors.Ink, fontSize = 14.sp)
    }
}
