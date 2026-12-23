package com.example.ui.screens

import com.example.ui.tr

import android.content.Intent
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import android.net.Uri
import android.speech.tts.TextToSpeech
import android.util.Base64
import android.widget.VideoView
import androidx.compose.foundation.Canvas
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.data.catalog.BrandSlogans
import com.example.data.catalog.ReelCard
import com.example.data.catalog.ReelsCatalog
import com.example.ui.L10n
import com.example.ui.components.AccentPill
import com.example.ui.theme.TrackDeAccent
import kotlin.math.PI
import kotlin.math.sin
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * 30-second Reels videography ke saath: har reel par animated scene
 * (sooraj, baadal, pahadi, raasta, student dost) chalti hai, upar-neeche
 * slide hota hai. Pehli reel DT ka apna slogan-gaana hai jo app me
 * bajta hai. Asal app video bane to catalog ke videoUrl se khulega.
 * Sab original hai — koi copy kiya video ya gaana nahi.
 */
@Composable
fun ReelsScreen(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val prefs = remember { context.getSharedPreferences("dhitekhne_reels", android.content.Context.MODE_PRIVATE) }
    var savedIds by remember { mutableStateOf((prefs.getStringSet("saved_reel_ids", emptySet()) ?: emptySet()).toSet()) }
    var showSaved by remember { mutableStateOf(false) }
    // Saari reels post karke rakhi hain — schedule user ko nahi
    // dikhta, jo post hai woh seedha dikhta hai (2026-12-23).
    val reels = if (showSaved) ReelsCatalog.reels.filter { it.id in savedIds } else ReelsCatalog.reels
    val pagerState = rememberPagerState(pageCount = { reels.size })
    var secondsLeft by remember { mutableIntStateOf(30) }
    var paused by remember { mutableStateOf(false) }

    // Tab badalte hi pehle page par — purana page number chhoti Saved
    // list par atke/crash na kare (Save glitch).
    LaunchedEffect(showSaved) {
        if (pagerState.currentPage != 0) pagerState.scrollToPage(0)
    }
    LaunchedEffect(pagerState.currentPage, showSaved) {
        secondsLeft = 30
        while (secondsLeft > 0) {
            if (!paused) {
                delay(1000)
                secondsLeft -= 1
            } else {
                delay(200)
            }
        }
        if (pagerState.currentPage < reels.lastIndex) {
            pagerState.animateScrollToPage(pagerState.currentPage + 1)
        }
    }

    Column(modifier = modifier.fillMaxSize()) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(tr("Reels — 30 second seekh"), style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
                Text(
                    tr(BrandSlogans.accountLine),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            OutlinedButton(onClick = { paused = !paused }, modifier = Modifier.testTag("reels_pause")) {
                Text(tr(if (paused) "Chalao" else "Roko"))
            }
        }
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            OutlinedButton(onClick = { showSaved = false }, modifier = Modifier.testTag("reels_daily_tab")) {
                Text(tr("Reels"))
            }
            OutlinedButton(onClick = { showSaved = true }, modifier = Modifier.testTag("reels_saved_tab")) {
                Text(tr("Saved — hamesha") + " (" + savedIds.size + ")")
            }
        }
        LinearProgressIndicator(
            progress = { secondsLeft / 30f },
            modifier = Modifier.fillMaxWidth().height(4.dp),
            color = TrackDeAccent,
            trackColor = MaterialTheme.colorScheme.surfaceVariant
        )
        if (reels.isEmpty()) {
            Text(
                tr("Abhi koi reel save nahi hai. Reel par Save dabao — woh hamesha yahan rahegi."),
                modifier = Modifier.padding(16.dp),
                style = MaterialTheme.typography.bodyMedium
            )
        }
        VerticalPager(
            state = pagerState,
            modifier = Modifier.fillMaxSize().testTag("reels_pager")
        ) { page ->
            val safePage = page.coerceIn(0, (reels.size - 1).coerceAtLeast(0))
            if (reels.isNotEmpty()) ReelPage(
                reel = reels[safePage],
                page = safePage,
                total = reels.size,
                progress = 1f - secondsLeft / 30f,
                isCurrent = pagerState.currentPage == page,
                saved = reels[safePage].id in savedIds,
                onToggleSave = {
                    val id = reels[safePage].id
                    savedIds = if (id in savedIds) savedIds - id else savedIds + id
                    // commit: Save turant pakka, app band ho jaye tab bhi rahe.
                    prefs.edit().putStringSet("saved_reel_ids", savedIds.toSet()).commit()
                }
            )
        }
    }
}

@Composable
private fun ReelPage(reel: ReelCard, page: Int, total: Int, progress: Float, isCurrent: Boolean, saved: Boolean = false, onToggleSave: () -> Unit = {}) {
    var showAnswer by remember(reel.id) { mutableStateOf(false) }
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var songJob by remember(reel.id) { mutableStateOf<Job?>(null) }
    var songPlaying by remember(reel.id) { mutableStateOf(false) }
    LaunchedEffect(isCurrent) {
        if (!isCurrent && songPlaying) {
            songJob?.cancel()
            songPlaying = false
        }
    }
    // Ladka-ladki awaaz: baari-baari, phone ki apni muft TTS awaaz.
    val girlVoice = (reel.id.removePrefix("r").toIntOrNull() ?: 0) % 2 == 1
    var speaking by remember(reel.id) { mutableStateOf(false) }
    var tts by remember(reel.id) { mutableStateOf<TextToSpeech?>(null) }
    DisposableEffect(reel.id) {
        onDispose {
            tts?.stop()
            tts?.shutdown()
            tts = null
        }
    }
    LaunchedEffect(isCurrent) {
        if (!isCurrent && speaking) {
            tts?.stop()
            speaking = false
        }
    }
    val colors = listOf(
        listOf(Color(0xFF1D4ED8), Color(0xFF0EA5E9)),
        listOf(Color(0xFF7C3AED), Color(0xFFDB2777)),
        listOf(Color(0xFF065F46), Color(0xFF10B981)),
        listOf(Color(0xFF9A3412), Color(0xFFF97316))
    )[page % 4]
    Box(
        modifier = Modifier.fillMaxSize().padding(16.dp)
            .background(Brush.verticalGradient(colors), RoundedCornerShape(28.dp))
            .padding(20.dp)
    ) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                AccentPill(text = tr(reel.category), accentColor = Color.White)
                OutlinedButton(onClick = onToggleSave, modifier = Modifier.testTag("reel_save_" + reel.id)) {
                    Text(tr(if (saved) "★ Saved" else "☆ Save — hamesha"))
                }
                Text(
                    "${page + 1} / $total • 30s",
                    style = MaterialTheme.typography.labelLarge,
                    color = Color.White.copy(alpha = 0.9f)
                )
            }
            Box(
                modifier = Modifier.fillMaxWidth().height(190.dp)
                    .clip(RoundedCornerShape(20.dp))
                    .testTag("reel_scene_" + reel.id)
            ) {
                ReelScene(progress = if (isCurrent) progress else 0f, emoji = reel.emoji, question = tr(reel.question))
            }
            Text(
                tr(reel.title),
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.Bold,
                color = Color.White
            )
            Text(tr(reel.body), style = MaterialTheme.typography.titleMedium, color = Color.White)
            OutlinedButton(
                onClick = {
                    if (speaking) {
                        tts?.stop()
                        speaking = false
                    } else {
                        val text = tr(reel.title) + ". " + tr(reel.body) + " " + tr(reel.question)
                        val existing = tts
                        if (existing != null) {
                            existing.setAudioAttributes(android.media.AudioAttributes.Builder().setUsage(android.media.AudioAttributes.USAGE_GAME).setContentType(android.media.AudioAttributes.CONTENT_TYPE_SPEECH).build())
                            existing.language = if (L10n.lang == "english") java.util.Locale("en", "IN") else java.util.Locale("hi", "IN")
                            existing.setPitch(if (girlVoice) 1.25f else 0.85f)
                            existing.speak(text, TextToSpeech.QUEUE_FLUSH, null, "reel-" + reel.id)
                        } else {
                            tts = TextToSpeech(context) { status ->
                                if (status == TextToSpeech.SUCCESS) {
                                    tts?.setAudioAttributes(android.media.AudioAttributes.Builder().setUsage(android.media.AudioAttributes.USAGE_GAME).setContentType(android.media.AudioAttributes.CONTENT_TYPE_SPEECH).build())
                                    tts?.language = if (L10n.lang == "english") java.util.Locale("en", "IN") else java.util.Locale("hi", "IN")
                                    tts?.setPitch(if (girlVoice) 1.25f else 0.85f)
                                    tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "reel-" + reel.id)
                                }
                            }
                        }
                        speaking = true
                    }
                },
                modifier = Modifier.testTag("reel_voice_" + reel.id)
            ) {
                Text(tr(if (speaking) "⏹ Awaaz roko" else if (girlVoice) "🔊 Ladki awaaz suno" else "🔊 Ladka awaaz suno"))
            }
            if (reel.id == "r0") {
                Button(
                    onClick = {
                        if (songPlaying) {
                            songJob?.cancel()
                            songPlaying = false
                        } else {
                            songPlaying = true
                            songJob = scope.launch {
                                try {
                                    playSloganSong()
                                } finally {
                                    songPlaying = false
                                }
                            }
                        }
                    },
                    modifier = Modifier.testTag("reel_slogan_song")
                ) {
                    Text(tr(if (songPlaying) "Gaana roko" else "🎵 Slogan song suno"))
                }
            }
            if (reel.videoAsset.isNotBlank()) {
                ReelVideoPlayer(asset = reel.videoAsset, isCurrent = isCurrent)
            }
            if (reel.videoUrl.isNotBlank()) {
                Button(
                    onClick = {
                        runCatching {
                            context.startActivity(
                                Intent(Intent.ACTION_VIEW, Uri.parse(reel.videoUrl))
                            )
                        }
                    },
                    modifier = Modifier.testTag("reel_video_" + reel.id)
                ) {
                    Text(tr("▶ Video dekho"))
                }
            }
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = Color.White.copy(alpha = 0.16f)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        tr(reel.question), style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.Bold, color = Color.White
                    )
                    if (showAnswer) {
                        Text(tr(reel.answer), style = MaterialTheme.typography.bodyLarge, color = Color.White)
                    } else {
                        Button(
                            onClick = { showAnswer = true },
                            modifier = Modifier.testTag("reel_answer_" + reel.id)
                        ) {
                            Text(tr("Jawab dekho"))
                        }
                    }
                }
            }
            Spacer(modifier = Modifier.height(4.dp))
        }
    }
}

/** Animated scene: aasmaan, chalta sooraj/baadal, pahadi, raasta, student. */
@Composable
private fun ReelScene(progress: Float, emoji: String, question: String) {
    Box(modifier = Modifier.fillMaxSize()) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            drawRect(
                Brush.verticalGradient(listOf(Color(0xFFBAE6FD), Color(0xFFEFF6FF))),
                size = Size(w, h)
            )
            val sunX = w * (0.12f + 0.76f * progress)
            val sunY = h * (0.34f - 0.16f * sin(progress * PI).toFloat())
            drawCircle(Color(0xFFFDE68A), w * 0.075f, Offset(sunX, sunY))
            drawCircle(Color(0xFFF59E0B), w * 0.052f, Offset(sunX, sunY))
            for (i in 0..2) {
                val cloudX = ((w * (0.18f + i * 0.34f) + progress * w * 0.22f) % (w * 1.15f)) - w * 0.07f
                val cloudY = h * (0.16f + i * 0.09f)
                drawCircle(Color.White.copy(alpha = 0.92f), w * 0.055f, Offset(cloudX, cloudY))
                drawCircle(Color.White.copy(alpha = 0.92f), w * 0.042f, Offset(cloudX + w * 0.055f, cloudY + h * 0.02f))
                drawCircle(Color.White.copy(alpha = 0.92f), w * 0.04f, Offset(cloudX - w * 0.055f, cloudY + h * 0.02f))
            }
            val hill = Path().apply {
                moveTo(0f, h * 0.78f)
                quadraticBezierTo(w * 0.25f, h * 0.52f, w * 0.52f, h * 0.74f)
                quadraticBezierTo(w * 0.78f, h * 0.56f, w, h * 0.76f)
                lineTo(w, h)
                lineTo(0f, h)
                close()
            }
            drawPath(hill, Color(0xFF86EFAC))
            val road = Path().apply {
                moveTo(w * 0.42f, h)
                quadraticBezierTo(w * 0.48f, h * 0.82f, w * 0.56f, h * 0.72f)
                lineTo(w * 0.64f, h * 0.72f)
                quadraticBezierTo(w * 0.58f, h * 0.84f, w * 0.62f, h)
                close()
            }
            drawPath(road, Color(0xFF334155))
            for (i in 0..3) {
                val t = (progress * 2f + i * 0.25f) % 1f
                drawLine(
                    Color.White,
                    Offset(w * (0.52f + 0.05f * t), h * (0.74f + 0.24f * t)),
                    Offset(w * (0.52f + 0.05f * t), h * (0.78f + 0.24f * t)),
                    strokeWidth = w * 0.012f, cap = StrokeCap.Round
                )
            }
            val bob = sin(progress * PI * 8).toFloat() * h * 0.012f
            fun student(cx: Float, shirt: Color, skin: Color, hair: Color) {
                drawLine(shirt, Offset(cx, h * 0.70f + bob), Offset(cx, h * 0.84f + bob),
                    strokeWidth = w * 0.055f, cap = StrokeCap.Round)
                drawLine(Color(0xFF1E3A5F), Offset(cx, h * 0.84f + bob), Offset(cx - w * 0.035f, h * 0.96f),
                    strokeWidth = w * 0.035f, cap = StrokeCap.Round)
                drawLine(Color(0xFF1E3A5F), Offset(cx, h * 0.84f + bob), Offset(cx + w * 0.035f, h * 0.96f),
                    strokeWidth = w * 0.035f, cap = StrokeCap.Round)
                drawCircle(skin, w * 0.045f, Offset(cx, h * 0.63f + bob))
                drawArc(hair, 180f, 180f, true,
                    Offset(cx - w * 0.045f, h * 0.545f + bob), Size(w * 0.09f, h * 0.11f))
            }
            student(w * 0.34f, Color(0xFF0B4FD6), Color(0xFFC98A5E), Color(0xFF2D211B))
            // Sawal poochhta character: ek haath upar uthaya hua.
            drawLine(Color(0xFF0B4FD6), Offset(w * 0.34f, h * 0.72f + bob),
                Offset(w * 0.43f, h * 0.52f + bob), strokeWidth = w * 0.035f, cap = StrokeCap.Round)
            student(w * 0.72f, Color(0xFFF97316), Color(0xFFBD7F4F), Color(0xFF3A241A))
        }
        Surface(
            shape = RoundedCornerShape(14.dp),
            color = Color.White.copy(alpha = 0.94f),
            modifier = Modifier.align(Alignment.TopStart).padding(10.dp).fillMaxWidth(0.72f)
        ) {
            Text(
                "❓ " + question,
                style = MaterialTheme.typography.labelLarge,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF0A1F44),
                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
            )
        }
        Text(
            emoji,
            style = MaterialTheme.typography.headlineMedium,
            modifier = Modifier.align(Alignment.TopEnd).padding(10.dp)
        )
        Text(
            "DT",
            style = MaterialTheme.typography.titleLarge,
            fontWeight = FontWeight.Black,
            color = Color(0xFF0B4FD6),
            modifier = Modifier.align(Alignment.BottomStart).padding(12.dp)
        )
    }
}

/** Apni dhun: har line ke liye ek sur, phone par hi banta hai. */
private suspend fun playSloganSong() {
    withContext(Dispatchers.IO) {
        val sampleRate = 44100
        val noteSeconds = 0.45
        val samplesPerNote = (sampleRate * noteSeconds).toInt()
        val notes = BrandSlogans.songNotesHz
        val buffer = ShortArray(samplesPerNote * notes.size)
        notes.forEachIndexed { index, freq ->
            for (i in 0 until samplesPerNote) {
                val t = i.toDouble() / sampleRate
                val envelope = sin(PI * i / samplesPerNote)
                val value = sin(2 * PI * freq * t) * envelope * 0.55 +
                    sin(2 * PI * freq * 2 * t) * envelope * 0.15
                buffer[index * samplesPerNote + i] = (value * Short.MAX_VALUE).toInt().toShort()
            }
        }
        val track = AudioTrack.Builder()
            .setAudioAttributes(
                AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_GAME)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build()
            )
            .setAudioFormat(
                AudioFormat.Builder().setSampleRate(sampleRate)
                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build()
            )
            .setBufferSizeInBytes(buffer.size * 2)
            .setTransferMode(AudioTrack.MODE_STATIC)
            .build()
        try {
            track.write(buffer, 0, buffer.size)
            track.play()
            delay((noteSeconds * notes.size * 1000).toLong() + 150)
        } finally {
            runCatching { track.stop() }
            track.release()
        }
    }
}

/**
 * App ke andar bundle video: assets ki .b64 file pehli baar phone ke
 * cache me khulti hai, phir VideoView se yahin chalti hai — bahar ka
 * link nahi, internet ke bina bhi chalti hai.
 */
@Composable
private fun ReelVideoPlayer(asset: String, isCurrent: Boolean) {
    val context = LocalContext.current
    var videoPath by remember(asset) { mutableStateOf<String?>(null) }
    var playing by remember(asset) { mutableStateOf(false) }
    LaunchedEffect(asset) {
        videoPath = withContext(Dispatchers.IO) {
            runCatching {
                val name = asset.substringAfterLast('/').removeSuffix(".b64") + ".mp4"
                val out = java.io.File(context.cacheDir, name)
                if (!out.exists() || out.length() == 0L) {
                    val encoded = context.assets.open(asset).bufferedReader().use { it.readText() }
                    out.writeBytes(Base64.decode(encoded, Base64.DEFAULT))
                }
                out.absolutePath
            }.getOrNull()
        }
    }
    LaunchedEffect(isCurrent) { if (!isCurrent) playing = false }
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Box(
            modifier = Modifier.fillMaxWidth().height(220.dp)
                .clip(RoundedCornerShape(16.dp))
                .background(Color.Black)
                .testTag("reel_video_player")
        ) {
            val path = videoPath
            if (path != null) {
                AndroidView(
                    factory = { ctx ->
                        VideoView(ctx).apply {
                            setVideoPath(path)
                            setOnPreparedListener { it.seekTo(1) }
                        }
                    },
                    update = { view ->
                        if (playing) { if (!view.isPlaying) view.start() }
                        else if (view.isPlaying) view.pause()
                    },
                    modifier = Modifier.fillMaxSize()
                )
            }
        }
        Button(
            onClick = { playing = !playing },
            enabled = videoPath != null,
            modifier = Modifier.testTag("reel_video_toggle")
        ) {
            Text(tr(if (playing) "⏸ Video roko" else "▶ Video chalao"))
        }
    }
}
