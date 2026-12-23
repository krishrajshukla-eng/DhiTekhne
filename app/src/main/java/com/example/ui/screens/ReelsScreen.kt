package com.example.ui.screens

import com.example.ui.tr

import android.content.Intent
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import android.net.Uri
import android.util.Base64
import android.widget.VideoView
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.FilterChip
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.TextButton
import androidx.compose.material3.MaterialTheme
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
import com.example.ui.components.AccentPill
import kotlin.math.PI
import kotlin.math.sin
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * Reels: poora page ek hi scroll (AI Helper jaisa) — upar koi
 * fixed header/explanation nahi, engineer khud explore kare.
 * Har card me tricky sawal: options ho to tap par turant
 * sahi/galat aur wajah; warna jawab reveal. Koi awaaz button nahi.
 */
@Composable
fun ReelsScreen(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val prefs = remember { context.getSharedPreferences("dhitekhne_reels", android.content.Context.MODE_PRIVATE) }
    var savedIds by remember { mutableStateOf((prefs.getStringSet("saved_reel_ids", emptySet()) ?: emptySet()).toSet()) }
    var likedIds by remember { mutableStateOf((prefs.getStringSet("liked_reel_ids", emptySet()) ?: emptySet()).toSet()) }
    var reelFilter by remember { mutableStateOf("all") }
    val reels = when (reelFilter) {
        "saved" -> ReelsCatalog.reels.filter { it.id in savedIds }
        "liked" -> ReelsCatalog.reels.filter { it.id in likedIds }
        else -> ReelsCatalog.reels
    }

    // Insta Shorts jaisa: ek reel poori screen, upar-neeche swipe
    // par agli reel snap hoti hai. Upar sirf Reels + Saved chip,
    // koi explanation nahi — engineer khud explore kare.
    val pagerState = rememberPagerState(pageCount = { reels.size.coerceAtLeast(1) })
    LaunchedEffect(reelFilter) {
        if (pagerState.currentPage != 0) pagerState.scrollToPage(0)
    }
    Box(modifier = modifier.fillMaxSize().testTag("reels_shorts")) {
        if (reels.isEmpty()) {
            Text(
                tr(if (reelFilter == "liked") "Abhi koi reel pasand nahi ki hai. Kisi reel par Like chunein — woh yahan dikhegi." else "Abhi koi reel save nahi hai. Kisi reel par Save chunein — woh yahan surakshit rahegi."),
                modifier = Modifier.padding(16.dp),
                style = MaterialTheme.typography.bodyMedium
            )
        } else {
            VerticalPager(state = pagerState, beyondViewportPageCount = 1, modifier = Modifier.fillMaxSize()) { page ->
                val reel = reels[page.coerceIn(0, reels.lastIndex)]
                ReelPage(
                    reel = reel,
                    page = page,
                    isCurrent = page == pagerState.currentPage,
                    saved = reel.id in savedIds,
                    liked = reel.id in likedIds,
                    onToggleLike = {
                        likedIds = if (reel.id in likedIds) likedIds - reel.id else likedIds + reel.id
                        prefs.edit().putStringSet("liked_reel_ids", likedIds.toSet()).commit()
                    },
                    onToggleSave = {
                        savedIds = if (reel.id in savedIds) savedIds - reel.id else savedIds + reel.id
                        prefs.edit().putStringSet("saved_reel_ids", savedIds.toSet()).commit()
                    }
                )
            }
        }
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(tr("Reels"), style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(selected = reelFilter == "all", onClick = { reelFilter = "all" }, label = { Text(tr("Reels")) }, modifier = Modifier.testTag("reels_daily_tab"))
                FilterChip(selected = reelFilter == "liked", onClick = { reelFilter = "liked" }, label = { Text(tr("Liked") + " (" + likedIds.size + ")") }, modifier = Modifier.testTag("reels_liked_tab"))
                FilterChip(selected = reelFilter == "saved", onClick = { reelFilter = "saved" }, label = { Text(tr("Saved") + " (" + savedIds.size + ")") }, modifier = Modifier.testTag("reels_saved_tab"))
            }
        }
    }
}

@Composable
private fun ReelPage(reel: ReelCard, page: Int, isCurrent: Boolean = false, saved: Boolean = false, liked: Boolean = false, onToggleLike: () -> Unit = {}, onToggleSave: () -> Unit = {}) {
    var showAnswer by remember(reel.id) { mutableStateOf(false) }
    var chosen by remember(reel.id) { mutableIntStateOf(-1) }
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var songJob by remember(reel.id) { mutableStateOf<Job?>(null) }
    var songPlaying by remember(reel.id) { mutableStateOf(false) }
    val reelPrefs = remember { context.getSharedPreferences("dhitekhne_reels", android.content.Context.MODE_PRIVATE) }
    var showComments by remember(reel.id) { mutableStateOf(false) }
    var commentText by remember(reel.id) { mutableStateOf("") }
    var myComments by remember(reel.id) {
        mutableStateOf((reelPrefs.getString("comments_" + reel.id, "") ?: "").split("\n").filter { it.isNotBlank() })
    }
    DisposableEffect(reel.id) {
        onDispose { songJob?.cancel() }
    }
    val colors = listOf(
        listOf(Color(0xFF1D4ED8), Color(0xFF0EA5E9)),
        listOf(Color(0xFF7C3AED), Color(0xFFDB2777)),
        listOf(Color(0xFF065F46), Color(0xFF10B981)),
        listOf(Color(0xFF9A3412), Color(0xFFF97316))
    )[page % 4]
    Box(
        modifier = Modifier.fillMaxSize()
            .background(Brush.verticalGradient(colors))
    ) {
        Column(
            modifier = Modifier.fillMaxSize()
                .padding(start = 16.dp, end = 76.dp, top = 64.dp, bottom = 24.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                AccentPill(text = tr(reel.category), accentColor = Color.White)
            }
            if (reel.videoAsset.isBlank()) {
                Box(
                    modifier = Modifier.fillMaxWidth().height(170.dp)
                        .clip(RoundedCornerShape(20.dp))
                        .testTag("reel_scene_" + reel.id)
                ) {
                    ReelScene(progress = 0.35f, emoji = reel.emoji, question = tr(reel.question))
                }
            }
            Text(
                tr(reel.title),
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.Bold,
                color = Color.White
            )
            Text(tr(reel.body), style = MaterialTheme.typography.titleMedium, color = Color.White)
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
                    Text(tr(if (songPlaying) "Geet rokiye" else "Slogan geet suniye"))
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
                    Text(tr("Video dekhiye"))
                }
            }
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = Color.White.copy(alpha = 0.16f)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text(
                        tr(reel.question), style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold, color = Color.White
                    )
                    if (reel.options.isNotEmpty()) {
                        reel.options.forEachIndexed { idx, option ->
                            val isCorrect = idx == reel.correctOption
                            val isChosen = idx == chosen
                            val bg = when {
                                chosen < 0 -> Color.White.copy(alpha = 0.14f)
                                isCorrect -> Color(0xFF16A34A).copy(alpha = 0.85f)
                                isChosen -> Color(0xFFDC2626).copy(alpha = 0.85f)
                                else -> Color.White.copy(alpha = 0.10f)
                            }
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = bg,
                                modifier = Modifier.fillMaxWidth()
                                    .clickable { if (chosen < 0) chosen = idx }
                                    .testTag("reel_option_" + reel.id + "_" + idx)
                            ) {
                                Text(
                                    ("ABCD"[idx].toString()) + ".  " + tr(option),
                                    style = MaterialTheme.typography.bodyLarge,
                                    fontWeight = FontWeight.SemiBold,
                                    color = Color.White,
                                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp)
                                )
                            }
                        }
                        if (chosen >= 0) {
                            Text(
                                tr(if (chosen == reel.correctOption) "Sahi jawab" else "Galat chayan") + " — " + tr(reel.answer),
                                style = MaterialTheme.typography.bodyLarge,
                                fontWeight = FontWeight.Bold,
                                color = Color.White
                            )
                        }
                    } else if (showAnswer) {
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
            Spacer(modifier = Modifier.height(2.dp))
        }
        // Shorts jaisa right rail: Save gol button kinare par.
        Column(
            modifier = Modifier.align(Alignment.BottomEnd).padding(end = 12.dp, bottom = 96.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(50),
                color = Color.Black.copy(alpha = 0.35f),
                modifier = Modifier.clickable { onToggleLike() }.testTag("reel_like_" + reel.id)
            ) {
                Text(
                    if (liked) "♥" else "♡",
                    style = MaterialTheme.typography.headlineMedium,
                    color = if (liked) Color(0xFFF43F5E) else Color.White,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)
                )
            }
            Text(tr(if (liked) "Liked" else "Like"), style = MaterialTheme.typography.labelSmall, color = Color.White)
            Surface(
                shape = RoundedCornerShape(50),
                color = Color.Black.copy(alpha = 0.35f),
                modifier = Modifier.clickable { showComments = true }.testTag("reel_comment_" + reel.id)
            ) {
                Text(
                    "💬",
                    style = MaterialTheme.typography.headlineSmall,
                    color = Color.White,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp)
                )
            }
            Text(tr("Comment") + if (myComments.isNotEmpty()) " (" + myComments.size + ")" else "", style = MaterialTheme.typography.labelSmall, color = Color.White)
            Surface(
                shape = RoundedCornerShape(50),
                color = Color.Black.copy(alpha = 0.35f),
                modifier = Modifier.clickable { onToggleSave() }.testTag("reel_save_" + reel.id)
            ) {
                Text(
                    if (saved) "★" else "☆",
                    style = MaterialTheme.typography.headlineMedium,
                    color = if (saved) Color(0xFFFACC15) else Color.White,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)
                )
            }
            Text(tr(if (saved) "★ Saved" else "☆ Save — hamesha"), style = MaterialTheme.typography.labelSmall, color = Color.White)
        }
    }
    if (showComments) {
        AlertDialog(
            onDismissRequest = { showComments = false },
            title = { Text(tr("Comment")) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    if (myComments.isEmpty()) {
                        Text(tr("Abhi aapki koi tippani nahi hai. Pehli tippani likhiye."))
                    } else {
                        myComments.forEach { c -> Text("• " + c) }
                    }
                    OutlinedTextField(
                        value = commentText,
                        onValueChange = { commentText = it.take(300) },
                        label = { Text(tr("Apni tippani likhiye")) },
                        modifier = Modifier.fillMaxWidth().testTag("reel_comment_input_" + reel.id)
                    )
                    Text(
                        tr("Tippani abhi is phone par surakshit rehti hai."),
                        style = MaterialTheme.typography.bodySmall
                    )
                }
            },
            confirmButton = {
                TextButton(
                    enabled = commentText.isNotBlank(),
                    onClick = {
                        myComments = myComments + commentText.trim()
                        reelPrefs.edit().putString("comments_" + reel.id, myComments.joinToString("\n")).commit()
                        commentText = ""
                    },
                    modifier = Modifier.testTag("reel_comment_post_" + reel.id)
                ) { Text(tr("Post")) }
            },
            dismissButton = {
                TextButton(onClick = { showComments = false }) { Text(tr("Band kijiye")) }
            }
        )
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
