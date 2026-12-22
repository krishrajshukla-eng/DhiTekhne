package com.example.ui.screens

import com.example.ui.tr
import com.example.ui.trf

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.ui.components.AccentPill
import com.example.ui.components.SectionHeader
import com.example.ui.theme.TrackDeAccent

private data class UpscAvatar(
    val post: String, val emoji: String, val dress: String, val kaam: String,
    val start: Color, val end: Color
)

private val UPSC_AVATARS = listOf(
    UpscAvatar("Collector (DM)", "🧑‍💼", "Band gala coat, safed shirt, naam plate",
        "Jile ka prashasan, vikas yojana aur aapda prabandhan", Color(0xFF1D4ED8), Color(0xFF0EA5E9)),
    UpscAvatar("IPS Officer", "👮", "Khaki vardi, kandhe par sitare, topi",
        "Rajya ki kanoon-vyavastha aur police netritva", Color(0xFF065F46), Color(0xFF10B981)),
    UpscAvatar("DSP", "🕵️", "Khaki vardi, belt aur badge",
        "Up-jile me police ka kaam aur jaanch ki dekh-rekh", Color(0xFF7C3AED), Color(0xFFDB2777)),
    UpscAvatar("SSP", "🎖️", "Khaki vardi, varishth adhikari ke chinh",
        "Bade jile ki police vyavastha ki zimmedari", Color(0xFF9A3412), Color(0xFFF97316)),
    UpscAvatar("Divisional Commissioner", "🏛️", "Band gala coat, varishth prashasak ki poshak",
        "Kai jilon ke prashasan ki dekh-rekh aur samanvay", Color(0xFF334155), Color(0xFF64748B))
)

/**
 * UPSC Civil Services — locked upcoming section.
 * AI avatar sirf prerna ke liye hain (asal adhikari ki photo nahi),
 * poora section jald aa raha hai.
 */
@Composable
fun UpscScreen(modifier: Modifier = Modifier) {
    LazyColumn(
        modifier = modifier.fillMaxSize().testTag("upsc_locked_section"),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 28.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            SectionHeader(
                title = "UPSC Civil Services",
                subtitle = "🔒 Locked — Coming Soon • Collector, IPS, DSP, SSP, Divisional Commissioner"
            )
        }
        item {
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                color = TrackDeAccent.copy(alpha = 0.12f)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(tr("Ye section jald aa raha hai"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text(
                        tr("Neeche 5 AI avatar hain — prerna ke liye, asal adhikariyon ki photo nahi. Taiyaari ka poora raasta (Prelims, Mains, Interview) yahin khulega."),
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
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
                    Box(
                        modifier = Modifier.size(84.dp)
                            .background(Brush.linearGradient(listOf(avatar.start, avatar.end)), CircleShape),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(avatar.emoji, style = MaterialTheme.typography.displaySmall)
                    }
                    Column(verticalArrangement = Arrangement.spacedBy(4.dp), modifier = Modifier.weight(1f)) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                            Text(tr(avatar.post), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                            AccentPill(text = "AI Avatar", accentColor = TrackDeAccent)
                        }
                        Text(trf("Professional dress: %1\$s", tr(avatar.dress)),
                            style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        Text(tr(avatar.kaam), style = MaterialTheme.typography.bodyMedium)
                        Text("🔒 " + tr("Coming Soon"), style = MaterialTheme.typography.labelLarge,
                            fontWeight = FontWeight.Bold, color = TrackDeAccent)
                    }
                }
            }
        }
        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                tr("Tab tak Reels aur Practice me GK/UPSC sawal milte rahenge."),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}
