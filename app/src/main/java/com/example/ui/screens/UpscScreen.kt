package com.example.ui.screens

import com.example.ui.L10n
import com.example.ui.tr

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.ui.components.AccentPill
import com.example.ui.components.SectionHeader
import com.example.ui.components.rememberTiranga
import com.example.ui.components.rememberUpscOfficer
import com.example.ui.theme.TrackDeAccent
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

private data class UpscAvatar(
    val id: String, val post: String, val kaam: String,
    val start: Color, val end: Color,
    val uniform: Boolean, val stars: Int, val coat: Color
)

private val UPSC_AVATARS = listOf(
    UpscAvatar("collector", "Collector (DM)",
        "Collector (DM) jile ka prashasanik pramukh hota hai — kanoon-vyavastha, vikas yojana, aapda prabandhan aur sarkari vibhagon ka samanvay uski zimmedari hai.",
        Color(0xFF1D4ED8), Color(0xFF0EA5E9), uniform = false, stars = 0, coat = Color(0xFF1E3A5F)),
    UpscAvatar("ips", "IPS Officer",
        "IPS Officer police seva ka varishth adhikari hota hai — kanoon-vyavastha, apradh roktham, jaanch ki nigrani aur police bal ka netritva karta hai.",
        Color(0xFF065F46), Color(0xFF10B981), uniform = true, stars = 3, coat = Color(0xFF8A7B4F)),
    UpscAvatar("dsp", "DSP",
        "DSP up-jile (sub-division) ki police vyavastha sambhalta hai — thano ki nigrani, jaanch ki dekh-rekh aur shanti-vyavastha banaye rakhna uska kaam hai.",
        Color(0xFF7C3AED), Color(0xFFDB2777), uniform = true, stars = 2, coat = Color(0xFF8A7B4F)),
    UpscAvatar("ssp", "SSP",
        "SSP bade jile ki police ka pramukh hota hai — poore jile ki suraksha, thano ka niyantran aur badi ghatnaon me netritva uski zimmedari hai.",
        Color(0xFF9A3412), Color(0xFFF97316), uniform = true, stars = 3, coat = Color(0xFF7C6A42)),
    UpscAvatar("divisional", "Divisional Commissioner",
        "Divisional Commissioner kai jilon wale mandal ka varishth prashasak hota hai — jilon ke kaam ki nigrani, vikas yojanaon ka samanvay aur apeel sambandhi kaam dekhta hai.",
        Color(0xFF334155), Color(0xFF64748B), uniform = false, stars = 0, coat = Color(0xFF2F3E55))
)

/**
 * Civil Services & Recruitment — abhi lock, Coming Soon
 * (levantine, 2026-12-23). Taiyaar content neeche surakshit hai;
 * kholna ho to UpscScreen se UpscScreenContent bulao.
 */
@Composable
fun UpscScreen(modifier: Modifier = Modifier) {
    Column(
        modifier = modifier.fillMaxSize().padding(24.dp).testTag("upsc_locked_section"),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Text("🔒", style = MaterialTheme.typography.displayLarge)
        Spacer(modifier = Modifier.height(16.dp))
        Text(
            tr("Civil Services & Recruitment"),
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.Bold
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            tr("Coming Soon — jald aa raha hai"),
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.testTag("upsc_coming_soon")
        )
        Spacer(modifier = Modifier.height(12.dp))
        Text(
            tr("Ye section abhi band hai. UPSC, SSC, Banking aur Income Tax ki taiyaari wala hissa taiyaar hote hi yahin khulega — tab tak News aur Career section me taaza jaankari milti rahegi."),
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}

@Suppress("unused")
@Composable
private fun UpscScreenContent(modifier: Modifier = Modifier) {
    LazyColumn(
        modifier = modifier.fillMaxSize().testTag("upsc_locked_section"),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 28.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            SectionHeader(
                title = "Civil Services & Recruitment",
                subtitle = "UPSC, SSC, Banking, Income Tax — official source aur roadmap, News/Hackathon se alag section"
            )
        }
        item {
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                color = TrackDeAccent.copy(alpha = 0.12f)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(tr("Bharti ki asal jaankari sirf official site se"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text(
                        tr("Neeche official recruitment source, roadmap aur har adhikari ke role ki paribhasha hai. Naukri ke naam par paisa maange to woh dhokha hai."),
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }
        item {
            // Bharat ka jhanda (apni drawing) + UPSC/SSC naam badge.
            // Asal logo copy nahi — naam sach me dikhana legal hai.
            Surface(
                modifier = Modifier.fillMaxWidth().testTag("upsc_flag_badges"),
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLow
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Canvas(modifier = Modifier.size(width = 84.dp, height = 56.dp)) {
                        val fw = size.width; val fh = size.height
                        // Danda (pole) aur lehrata tiranga — customize photo jaisa
                        drawLine(Color(0xFF6B4A2B), Offset(fw * 0.04f, 0f), Offset(fw * 0.04f, fh),
                            strokeWidth = fw * 0.035f, cap = StrokeCap.Round)
                        drawCircle(Color(0xFFF6C453), fw * 0.035f, Offset(fw * 0.04f, fh * 0.03f))
                        fun waveBand(top: Float, color: Color) {
                            val band = Path().apply {
                                moveTo(fw * 0.06f, fh * top)
                                quadraticBezierTo(fw * 0.5f, fh * (top - 0.07f), fw * 0.98f, fh * (top + 0.03f))
                                lineTo(fw * 0.98f, fh * (top + 0.30f))
                                quadraticBezierTo(fw * 0.5f, fh * (top + 0.23f), fw * 0.06f, fh * (top + 0.30f))
                                close()
                            }
                            drawPath(band, color)
                        }
                        waveBand(0.06f, Color(0xFFF59E0B))
                        waveBand(0.36f, Color.White)
                        waveBand(0.66f, Color(0xFF138808))
                        drawCircle(Color(0xFF000080), fh * 0.13f, Offset(fw / 2f, fh / 2f), style = Stroke(width = fh * 0.035f))
                        for (i in 0 until 12) {
                            val ang = i * PI / 6
                            drawLine(Color(0xFF000080), Offset(fw / 2f, fh / 2f),
                                Offset(fw / 2f + (fh * 0.13f * cos(ang)).toFloat(), fh / 2f + (fh * 0.13f * sin(ang)).toFloat()),
                                strokeWidth = fh * 0.02f)
                        }
                    }
                    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            AccentPill(text = "UPSC", accentColor = Color(0xFF1D4ED8))
                            AccentPill(text = "SSC", accentColor = Color(0xFF138808))
                            AccentPill(text = "IBPS", accentColor = Color(0xFFF59E0B))
                        }
                        Text(tr("Bharat ki seva, imaandaari ke saath"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
        item {
            Surface(
                modifier = Modifier.fillMaxWidth().testTag("upsc_punctuality_manners"),
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.primaryContainer
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(tr("Samay ki pabandi aur official manner"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text(tr("1) Samay se 15 minute pehle pahuncho — der matlab pehla impression kharab. 2) Dress saaf aur official rakho, jute chamke hue. 3) File me kagaz kram se: photo, ID, certificate ki copy. 4) Phone silent, baat shaant aur saaf shabdo me. 5) Kataar ka samman karo, kisi se behes nahi. 6) Kaam khatm par dhanyavaad kaho — yahi adhikari wala vyavhaar hai."),
                        style = MaterialTheme.typography.bodyMedium)
                }
            }
        }
        item {
            Text(tr("Har photo ke upar field work aur neeche office me baithe kaam dikhaya gaya hai."),
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        items(UPSC_AVATARS, key = { it.post }) { avatar ->
            Surface(
                modifier = Modifier.fillMaxWidth().testTag("upsc_avatar_" + avatar.post.lowercase().replace(" ", "_")),
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLow
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    OfficerAvatar(avatar)
                    Column(verticalArrangement = Arrangement.spacedBy(4.dp), modifier = Modifier.weight(1f)) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                            Text(tr(avatar.post), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                        }
                        Text(tr(avatar.kaam), style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
        item {
            val context = LocalContext.current
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(tr("Official recruitment sources"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                listOf(
                    "UPSC — Civil Services" to "https://upsc.gov.in",
                    "SSC — CGL/CHSL/JE" to "https://ssc.gov.in",
                    "IBPS — Bank PO/Clerk" to "https://www.ibps.in",
                    "SBI Careers" to "https://sbi.co.in/web/careers",
                    "RBI — Opportunities" to "https://opportunities.rbi.org.in",
                    "Income Tax Department" to "https://incometaxindia.gov.in",
                    "National Career Service (Govt Jobs)" to "https://www.ncs.gov.in"
                ).forEach { (name, url) ->
                    Surface(
                        modifier = Modifier.fillMaxWidth().clickable {
                            runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
                        },
                        shape = RoundedCornerShape(14.dp),
                        color = MaterialTheme.colorScheme.surfaceContainerLow
                    ) {
                        Text(tr(name) + " ↗", modifier = Modifier.padding(14.dp),
                            style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                    }
                }
                Text(tr("Roadmap guide"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Text(tr("1) Ek lakshya chuno: UPSC / SSC / Banking. 2) Official syllabus aur pichhle paper dekho. 3) Roz quant/reasoning/English ya GS ki practice. 4) Hafte me mock test, galtiyon ki copy. 5) Interview/HR ke liye apni kahani taiyaar rakho. Form, tareekh aur fees sirf official site se pakki karo."),
                    style = MaterialTheme.typography.bodyMedium)
                Text(tr("Banking guide: IBPS/SBI/RBI ke official notification dekho, quant-reasoning speed banao, banking awareness (RBI, budget, yojana) roz padho. Career section me Banking & Govt Exams ka poora approach bhi hai."),
                    style = MaterialTheme.typography.bodyMedium)
            }
        }
        item {
            Surface(
                modifier = Modifier.fillMaxWidth().testTag("upsc_upcoming_board"),
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.primaryContainer
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(tr("Upcoming board — aane wali bhartiyan"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text(tr("Neeche woh bhartiyan hain jinpar nazar rakhni hai. Form, tareekh aur fees sirf official notification se pakki karo — yahan koi tareekh ka daava nahi hai."),
                        style = MaterialTheme.typography.bodyMedium)
                    listOf(
                        "UPSC Civil Services — official notification ka intezaar karo",
                        "SSC CGL / CHSL / JE — official notification ka intezaar karo",
                        "IBPS PO / Clerk — official notification ka intezaar karo",
                        "SBI PO / Clerk — official notification ka intezaar karo",
                        "RBI Grade B / Assistant — official notification ka intezaar karo",
                        "Income Tax bharti — official notification ka intezaar karo"
                    ).forEach { line ->
                        Text("• " + tr(line), style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
        item {
            // Page ki ending: bhasha ke hisaab se tiranga photo, poori chaudai me fit
            val tiranga = rememberTiranga(L10n.lang)
            if (tiranga != null) {
                Image(bitmap = tiranga, contentDescription = tr("Tiranga"),
                    modifier = Modifier.fillMaxWidth().aspectRatio(16f / 9f).clip(RoundedCornerShape(20.dp)).testTag("upsc_tiranga_ending"),
                    contentScale = ContentScale.Crop)
            }
        }
        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                tr("Roz ki trending khabar News me aur hackathon Hackathon section me alag milti hai."),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}

/** Adhikari avatar ki original drawing: coat/vardi, topi, sitare, badge. */
@Composable
private fun OfficerAvatar(avatar: UpscAvatar) {
    Box(
        modifier = Modifier.size(width = 112.dp, height = 316.dp).clip(RoundedCornerShape(24.dp))
            .background(Brush.linearGradient(listOf(avatar.start, avatar.end)))
            .testTag("upsc_avatar_canvas_" + avatar.post.lowercase().replace(" ", "_")),
        contentAlignment = Alignment.Center
    ) {
        val officerPhoto = rememberUpscOfficer(avatar.id)
        if (officerPhoto != null) {
            Image(bitmap = officerPhoto, contentDescription = tr(avatar.post),
                modifier = Modifier.fillMaxSize(), contentScale = ContentScale.Fit)
        } else Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            val cx = w / 2f
            val skin = Color(0xFFC98A5E)
            val hair = Color(0xFF2D211B)
            val gold = Color(0xFFF6C453)
            // Kandhe aur coat/vardi
            val coatPath = Path().apply {
                moveTo(w * 0.14f, h)
                quadraticBezierTo(w * 0.16f, h * 0.68f, cx - w * 0.20f, h * 0.62f)
                lineTo(cx + w * 0.20f, h * 0.62f)
                quadraticBezierTo(w * 0.84f, h * 0.68f, w * 0.86f, h)
                close()
            }
            drawPath(coatPath, avatar.coat)
            // Safed shirt aur tie / vardi ka gala
            val shirtPath = Path().apply {
                moveTo(cx - w * 0.10f, h * 0.62f)
                lineTo(cx + w * 0.10f, h * 0.62f)
                lineTo(cx, h * 0.86f)
                close()
            }
            drawPath(shirtPath, if (avatar.uniform) avatar.coat.copy(alpha = 0.85f) else Color.White)
            if (!avatar.uniform) {
                drawLine(Color(0xFFB91C1C), Offset(cx, h * 0.66f), Offset(cx, h * 0.84f),
                    strokeWidth = w * 0.045f, cap = StrokeCap.Round)
            }
            // Coat ke button
            for (i in 0..2) {
                drawCircle(gold, w * 0.018f, Offset(cx - w * 0.13f, h * (0.74f + i * 0.09f)))
                drawCircle(gold, w * 0.018f, Offset(cx + w * 0.13f, h * (0.74f + i * 0.09f)))
            }
            // Dress-up: kandhe ki patti (epaulette), jeb, belt aur collar
            drawRect(gold, Offset(cx - w * 0.38f, h * 0.635f), Size(w * 0.20f, h * 0.035f))
            drawRect(gold, Offset(cx + w * 0.18f, h * 0.635f), Size(w * 0.20f, h * 0.035f))
            drawRect(avatar.coat.copy(alpha = 0.75f), Offset(cx - w * 0.34f, h * 0.80f), Size(w * 0.16f, h * 0.10f))
            drawRect(avatar.coat.copy(alpha = 0.75f), Offset(cx + w * 0.18f, h * 0.80f), Size(w * 0.16f, h * 0.10f))
            drawRect(Color(0xFF2B2118), Offset(w * 0.14f, h * 0.94f), Size(w * 0.72f, h * 0.045f))
            drawRect(gold, Offset(cx - w * 0.05f, h * 0.935f), Size(w * 0.10f, h * 0.055f))
            drawLine(Color.White, Offset(cx - w * 0.10f, h * 0.62f), Offset(cx, h * 0.70f),
                strokeWidth = w * 0.03f, cap = StrokeCap.Round)
            drawLine(Color.White, Offset(cx + w * 0.10f, h * 0.62f), Offset(cx, h * 0.70f),
                strokeWidth = w * 0.03f, cap = StrokeCap.Round)
            // Naam plate aur badge
            drawRect(Color.White, Offset(cx + w * 0.16f, h * 0.72f), Size(w * 0.16f, h * 0.045f))
            drawCircle(gold, w * 0.035f, Offset(cx - w * 0.24f, h * 0.74f))
            drawCircle(Color(0xFF92400E), w * 0.018f, Offset(cx - w * 0.24f, h * 0.74f))
            // Kandhe ke sitare (vardi wale adhikari)
            if (avatar.uniform) {
                for (side in listOf(-1f, 1f)) {
                    for (i in 0 until avatar.stars) {
                        val sx = cx + side * w * (0.24f + i * 0.07f)
                        val sy = h * 0.66f
                        val star = Path()
                        for (p in 0 until 10) {
                            val ang = -PI / 2 + p * PI / 5
                            val rad = if (p % 2 == 0) w * 0.028f else w * 0.013f
                            val px = sx + (rad * cos(ang)).toFloat()
                            val py = sy + (rad * sin(ang)).toFloat()
                            if (p == 0) star.moveTo(px, py) else star.lineTo(px, py)
                        }
                        star.close()
                        drawPath(star, gold)
                    }
                }
            }
            // Gardan aur chehra
            drawRect(skin, Offset(cx - w * 0.07f, h * 0.50f), Size(w * 0.14f, h * 0.14f))
            drawCircle(skin, w * 0.085f, Offset(cx - w * 0.20f, h * 0.40f))
            drawCircle(skin, w * 0.085f, Offset(cx + w * 0.20f, h * 0.40f))
            drawCircle(skin, w * 0.20f, Offset(cx, h * 0.38f))
            // Baal ya police topi
            if (avatar.uniform) {
                drawArc(avatar.coat, 180f, 180f, true,
                    Offset(cx - w * 0.21f, h * 0.10f), Size(w * 0.42f, h * 0.34f))
                drawRect(avatar.coat, Offset(cx - w * 0.24f, h * 0.27f), Size(w * 0.48f, h * 0.045f))
                drawRect(gold, Offset(cx - w * 0.24f, h * 0.255f), Size(w * 0.48f, h * 0.018f))
                drawCircle(gold, w * 0.035f, Offset(cx, h * 0.20f))
            } else {
                drawArc(hair, 180f, 180f, true,
                    Offset(cx - w * 0.20f, h * 0.13f), Size(w * 0.40f, h * 0.32f))
            }
            // Aankhen, naak, muskurahat — "coming soon" wala ishara haath se
            drawCircle(Color.White, w * 0.035f, Offset(cx - w * 0.075f, h * 0.39f))
            drawCircle(Color.White, w * 0.035f, Offset(cx + w * 0.075f, h * 0.39f))
            drawCircle(Color(0xFF241A14), w * 0.018f, Offset(cx - w * 0.075f, h * 0.39f))
            drawCircle(Color(0xFF241A14), w * 0.018f, Offset(cx + w * 0.075f, h * 0.39f))
            drawLine(Color(0xFFA96B42), Offset(cx, h * 0.41f), Offset(cx - w * 0.02f, h * 0.46f),
                strokeWidth = w * 0.016f, cap = StrokeCap.Round)
            drawArc(Color(0xFF7C3F2C), 20f, 140f, false,
                Offset(cx - w * 0.08f, h * 0.42f), Size(w * 0.16f, h * 0.12f),
                style = Stroke(width = w * 0.02f, cap = StrokeCap.Round))
            // Neeche tiranga patti — photo customize, desh ki pehchan
            drawRect(Color(0xFFF59E0B), Offset(0f, h * 0.925f), Size(w, h * 0.025f))
            drawRect(Color.White, Offset(0f, h * 0.95f), Size(w, h * 0.025f))
            drawRect(Color(0xFF138808), Offset(0f, h * 0.975f), Size(w, h * 0.025f))
            drawCircle(Color(0xFF000080), w * 0.016f, Offset(cx, h * 0.962f), style = Stroke(width = w * 0.008f))
            // Utha hua haath (rukho, jald aa raha hai)
            drawLine(avatar.coat, Offset(w * 0.80f, h * 0.78f), Offset(w * 0.88f, h * 0.52f),
                strokeWidth = w * 0.11f, cap = StrokeCap.Round)
            drawCircle(skin, w * 0.055f, Offset(w * 0.89f, h * 0.48f))
        }
    }
}
