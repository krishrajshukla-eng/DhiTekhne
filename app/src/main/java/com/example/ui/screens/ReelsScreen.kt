package com.example.ui.screens

import com.example.ui.tr

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.pager.VerticalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.data.catalog.ReelsCatalog
import com.example.ui.components.AccentPill
import com.example.ui.theme.TrackDaAccent
import com.example.ui.theme.TrackDeAccent
import com.example.ui.theme.TrackDsAccent

/**
 * 30-second Reels: upar-neeche slide karo, har reel 30 second ki
 * jaankari hai (progress patti se samay dikhta hai). Sab original
 * likha hai — koi copy kiya video ya gaana nahi.
 */
@Composable
fun ReelsScreen(modifier: Modifier = Modifier) {
    val reels = ReelsCatalog.reels
    val pagerState = rememberPagerState(pageCount = { reels.size })
    var secondsLeft by remember { mutableIntStateOf(30) }
    var paused by remember { mutableStateOf(false) }

    LaunchedEffect(pagerState.currentPage, paused) {
        secondsLeft = 30
        if (!paused) {
            while (secondsLeft > 0) {
                kotlinx.coroutines.delay(1000)
                secondsLeft--
            }
            if (pagerState.currentPage < reels.lastIndex) {
                pagerState.animateScrollToPage(pagerState.currentPage + 1)
            }
        }
    }

    Column(modifier = modifier.fillMaxSize()) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text(tr("Reels — 30 second seekh"), style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
                Text(
                    tr("Upar-neeche slide karo • Informative, Motivational, Industrial, GK, UPSC, SSC, Tricky, Incident"),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            OutlinedButton(onClick = { paused = !paused }, modifier = Modifier.testTag("reels_pause")) {
                Text(tr(if (paused) "Chalao" else "Roko"))
            }
        }
        LinearProgressIndicator(
            progress = { secondsLeft / 30f },
            modifier = Modifier.fillMaxWidth().height(4.dp),
            color = TrackDeAccent,
            trackColor = MaterialTheme.colorScheme.surfaceVariant
        )
        VerticalPager(
            state = pagerState,
            modifier = Modifier.fillMaxSize().testTag("reels_pager")
        ) { page ->
            val reel = reels[page]
            var showAnswer by remember(reel.id) { mutableStateOf(false) }
            val colors = listOf(
                listOf(Color(0xFF1D4ED8), Color(0xFF0EA5E9)),
                listOf(Color(0xFF7C3AED), Color(0xFFDB2777)),
                listOf(Color(0xFF065F46), Color(0xFF10B981)),
                listOf(Color(0xFF9A3412), Color(0xFFF97316))
            )[page % 4]
            Box(
                modifier = Modifier.fillMaxSize().padding(16.dp)
                    .background(Brush.verticalGradient(colors), RoundedCornerShape(28.dp))
                    .padding(24.dp)
            ) {
                Column(
                    modifier = Modifier.fillMaxSize(),
                    verticalArrangement = Arrangement.Center
                ) {
                    AccentPill(text = reel.category, accentColor = Color.White)
                    Spacer(modifier = Modifier.height(16.dp))
                    Text(reel.emoji, style = MaterialTheme.typography.displayMedium)
                    Spacer(modifier = Modifier.height(12.dp))
                    Text(
                        tr(reel.title),
                        style = MaterialTheme.typography.headlineMedium,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                    Spacer(modifier = Modifier.height(12.dp))
                    Text(tr(reel.body), style = MaterialTheme.typography.titleMedium, color = Color.White)
                    Spacer(modifier = Modifier.height(20.dp))
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = Color.White.copy(alpha = 0.16f)
                    ) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text(tr(reel.question), style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold, color = Color.White)
                            if (showAnswer) {
                                Text(tr(reel.answer), style = MaterialTheme.typography.bodyLarge, color = Color.White)
                            } else {
                                Button(onClick = { showAnswer = true }, modifier = Modifier.testTag("reel_answer_${reel.id}")) {
                                    Text(tr("Jawab dekho"))
                                }
                            }
                        }
                    }
                    Spacer(modifier = Modifier.height(16.dp))
                    Text(
                        "${page + 1} / ${reels.size} • 30s",
                        style = MaterialTheme.typography.labelLarge,
                        color = Color.White.copy(alpha = 0.85f)
                    )
                }
            }
        }
    }
}
