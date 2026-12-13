package com.bhalobhashay.kothacards.ui.components

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.ImageLoader
import coil.compose.AsyncImage
import com.bhalobhashay.kothacards.ui.theme.BengaliFontFamily
import com.bhalobhashay.kothacards.ui.theme.KothaColors

@Composable
fun AboutScreen(
    imageLoader: ImageLoader,
    onBack: () -> Unit
) {
    val context = LocalContext.current

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(KothaColors.Paper)
            .statusBarsPadding()
            .navigationBarsPadding()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 22.dp, vertical = 24.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        AsyncImage(
            model = "file:///android_asset/kotha/brand/svg/02A-Bhalo-Bhashay-Logo-No-Tagline-On-Light.svg",
            imageLoader = imageLoader,
            contentDescription = "Bhalo Bhashay",
            contentScale = ContentScale.Fit,
            modifier = Modifier
                .height(48.dp)
                .aspectRatio(920f / 275f)
                .clickable(onClick = onBack)
        )

        Spacer(Modifier.height(6.dp))
        Text(
            text = "About Bhalo Bhashay",
            color = KothaColors.PrimaryHover,
            fontSize = 20.sp,
            fontWeight = FontWeight.ExtraBold
        )
        Text(
            text = "Bangla is spoken by more than 250 million people across Bangladesh, West Bengal and beyond, yet anyone who sets out to learn it still finds very few good materials. Bhalo Bhashay aims to help close that gap. We focus on Bangladeshi Bangla, the everyday speech of Bangladesh’s Muslim majority, because it has had even fewer learning materials than the Bangla of West Bengal.",
            color = KothaColors.Ink,
            fontSize = 15.sp,
            lineHeight = 23.sp
        )
        Text(
            text = "We believe language proficiency grows out of understanding. Kotha Cards give learners plenty of everyday Bangla they can follow, through pictures, recordings and simple conversation with a Bangla speaker, so that speaking comes from first listening and understanding.",
            color = KothaColors.Ink,
            fontSize = 15.sp,
            lineHeight = 23.sp
        )

        Spacer(Modifier.height(4.dp))
        Text(
            text = "One name, three readings",
            color = KothaColors.PrimaryHover,
            fontSize = 17.sp,
            fontWeight = FontWeight.ExtraBold
        )

        ReadingBullet("ভালো ভাষায়", "bhalo bhashay", "“in good language”. Speak well: clearly, warmly and kindly, the way people really talk.")
        ReadingBullet("ভালো বাসায়", "bhalo bashay", "“in a good home”. Feel at home, learning in an environment of love and grace.")
        ReadingBullet("ভালোবাসায়", "bhalobashay", "“in love, by love”. Love is why we learn: love for Bangla, for all of Bengal and for the people we live among.")

        Text(
            text = "Together the name tells our story. We learn to love Bangla in an environment of love and grace, so that Bangladesh can become home and we can love our neighbours well.",
            color = KothaColors.Ink,
            fontSize = 15.sp,
            lineHeight = 23.sp
        )

        Spacer(Modifier.height(4.dp))
        Text(
            text = "What the logo says",
            color = KothaColors.PrimaryHover,
            fontSize = 17.sp,
            fontWeight = FontWeight.ExtraBold
        )

        Surface(
            shape = RoundedCornerShape(16.dp),
            color = Color.White,
            border = BorderStroke(1.dp, KothaColors.BorderSoft),
            modifier = Modifier.fillMaxWidth()
        ) {
            AsyncImage(
                model = "file:///android_asset/kotha/brand/about-logo-features.png",
                imageLoader = imageLoader,
                contentDescription = "Bhalo Bhashay logo annotated features",
                contentScale = ContentScale.FillWidth,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(14.dp)
            )
        }

        LogoFeatureItem(1, "A heart in the ল.", "The opening in ভালো forms a heart.")
        LogoFeatureItem(2, "Hearts in the B’s.", "Each B in Bhalo Bhashay is drawn as a heart on its side.")
        LogoFeatureItem(3, "Two sideways hearts in ভাষায়.", "The spaces beside ষ and য় echo them.")
        LogoFeatureItem(4, "A good home.", "The two facing roofs are speech bubbles that also hint at ভালো বাসা, a good home.")
        LogoFeatureItem(5, "Love and live.", "A small i is cut into the o in Love, so the tagline also reads “Live the language”.")

        Spacer(Modifier.height(4.dp))
        Text(
            text = "Made with the help of AI",
            color = KothaColors.PrimaryHover,
            fontSize = 17.sp,
            fontWeight = FontWeight.ExtraBold
        )
        Text(
            text = "We use AI tools to help make Kotha Cards. Many of the pictures, some of the recordings and parts of the text were created with their help. We aim to have everything checked by local Bangla experts, but that work is ongoing and mistakes can slip through. If something looks or sounds wrong, please tell us with Report a problem on any card.",
            color = KothaColors.Ink,
            fontSize = 15.sp,
            lineHeight = 23.sp
        )

        HorizontalDivider(color = KothaColors.Border, modifier = Modifier.padding(vertical = 8.dp))

        Row {
            Text(text = "Questions or feedback? Write to ", color = KothaColors.Muted, fontSize = 14.sp)
            Text(
                text = "hello@bhalo-bhashay.com",
                color = KothaColors.Primary,
                fontSize = 14.sp,
                fontWeight = FontWeight.Bold,
                textDecoration = TextDecoration.Underline,
                modifier = Modifier.clickable {
                    val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:hello@bhalo-bhashay.com"))
                    context.startActivity(intent)
                }
            )
        }

        Spacer(Modifier.height(6.dp))
        Surface(
            shape = RoundedCornerShape(999.dp),
            color = KothaColors.Surface,
            border = BorderStroke(1.dp, KothaColors.Border),
            modifier = Modifier
                .clip(RoundedCornerShape(999.dp))
                .clickable(onClick = onBack)
        ) {
            Text(
                text = "← Back to the cards",
                color = KothaColors.Primary,
                fontSize = 14.sp,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 18.dp, vertical = 10.dp)
            )
        }
    }
}

@Composable
private fun ReadingBullet(bn: String, translit: String, body: String) {
    Text(
        text = buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = BengaliFontFamily, fontWeight = FontWeight.Bold, color = KothaColors.PrimaryHover)) {
                append(bn)
            }
            append(" ")
            withStyle(SpanStyle(fontStyle = FontStyle.Italic, color = KothaColors.Muted)) {
                append(translit)
            }
            append(", ")
            append(body)
        },
        color = KothaColors.Ink,
        fontSize = 15.sp,
        lineHeight = 22.sp
    )
}

@Composable
private fun LogoFeatureItem(num: Int, title: String, desc: String) {
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Text("$num.", color = KothaColors.Primary, fontWeight = FontWeight.Bold, fontSize = 14.sp)
        Text(
            text = buildAnnotatedString {
                withStyle(SpanStyle(fontWeight = FontWeight.Bold)) { append(title) }
                append(" ")
                append(desc)
            },
            color = KothaColors.Ink,
            fontSize = 14.sp,
            lineHeight = 21.sp
        )
    }
}
