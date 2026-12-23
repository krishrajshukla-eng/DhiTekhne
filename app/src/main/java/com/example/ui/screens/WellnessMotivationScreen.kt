package com.example.ui.screens

import com.example.ui.tr
import com.example.ui.trf

import android.content.Intent
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.runtime.rememberCoroutineScope
import kotlinx.coroutines.launch
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.OpenInNew
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.MusicNote
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.SelfImprovement
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.data.catalog.LegendCard
import com.example.data.catalog.PlaylistCategory
import com.example.data.catalog.RefreshmentCatalog
import com.example.ui.components.AccentPill
import com.example.ui.components.LegendCreditText
import com.example.ui.components.LegendPhoto
import com.example.ui.components.SectionHeader
import com.example.ui.theme.TrackDaAccent
import com.example.ui.theme.TrackDeAccent
import com.example.ui.theme.TrackDsAccent
import java.util.Calendar
import java.util.Locale
import kotlin.math.PI
import kotlin.math.sin
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.withContext

/**
 * Refreshment section: padhai ke beech saans lene ki jagah.
 * Teen hisse — Legend cards, Mind Chill exercises, Legend Playlist.
 * Koi tracking nahi, koi data bahar nahi jata.
 */
@Composable
fun WellnessMotivationScreen(
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    var activeTab by remember { mutableIntStateOf(0) } // 0 Legends, 1 Mind Chill, 2 Playlist
    var selectedCategory by remember { mutableStateOf("Sab") }

    val openUrl: (String) -> Unit = { url ->
        runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
    }

    val todayLegend = remember {
        RefreshmentCatalog.legendOfTheDay(Calendar.getInstance().get(Calendar.DAY_OF_YEAR))
    }

    // Poora page ek hi scroll (AI Helper jaisa): header, hero aur
    // tab bhi scroll ke saath upar jate hain — kuch fixed nahi atakta.
    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 28.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(text = tr("Refreshment"), style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = MaterialTheme.colorScheme.primaryContainer,
                    modifier = Modifier.fillMaxWidth().testTag("refreshment_hero")
                ) {
                    Row(
                        modifier = Modifier.padding(14.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(horizontalArrangement = Arrangement.spacedBy((-14).dp)) {
                            listOf("kalam", "ramanujan", "aryabhata", "marie_curie").forEach { id ->
                                RefreshmentCatalog.legends.firstOrNull { it.id == id }?.let { legend ->
                                    LegendPhoto(legend = legend, sizeDp = 52)
                                }
                            }
                        }
                        Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            Text(
                                text = tr("Padhai ke beech professional reset"),
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = tr("51 Legends ki seekh, Mind Chill aur playlist — 2 minute ruko, phir taaza mann se wapas padho."),
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
                Spacer(Modifier.height(4.dp))
                SingleChoiceSegmentedButtonRow(modifier = Modifier.fillMaxWidth()) {
                    SegmentedButton(selected = activeTab == 0, onClick = { activeTab = 0 }, shape = SegmentedButtonDefaults.itemShape(0, 3), modifier = Modifier.weight(1f).testTag("refreshment_tab_legends")) { Text(tr("Legends"), maxLines = 1, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis) }
                    SegmentedButton(selected = activeTab == 1, onClick = { activeTab = 1 }, shape = SegmentedButtonDefaults.itemShape(1, 3), modifier = Modifier.weight(1f).testTag("refreshment_tab_mind_chill")) { Text(tr("Mind Chill"), maxLines = 1, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis) }
                    SegmentedButton(selected = activeTab == 2, onClick = { activeTab = 2 }, shape = SegmentedButtonDefaults.itemShape(2, 3), modifier = Modifier.weight(1f).testTag("refreshment_tab_playlist")) { Text(tr("Playlist"), maxLines = 1, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis) }
                }
            }
        }
        when (activeTab) {
            0 -> {
                item { SectionHeader(title = "Aaj ke Legend", subtitle = "Roz ek naya legend, card par tap karke seekh kholo") }
                item { LegendFlipCard(legend = todayLegend, isToday = true) }
                item { SectionHeader(title = "Sab Legends", subtitle = "Har card me ek seekh aur aaj ka ek chhota action") }
                item {
                    Row(modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        RefreshmentCatalog.categories.forEach { category ->
                            FilterChip(selected = selectedCategory == category, onClick = { selectedCategory = category }, label = { Text(tr(category)) }, modifier = Modifier.testTag("legend_category_$category"))
                        }
                    }
                }
                items(RefreshmentCatalog.legendsInCategory(selectedCategory), key = { it.id }) { legend ->
                    LegendFlipCard(legend = legend, isToday = legend.id == todayLegend.id)
                }
            }
            1 -> {
                item { BreathingCard() }
                item { EyeRuleCard() }
                item { StretchCard() }
            }
            else -> {
                item { SectionHeader(title = "Legend Playlist", subtitle = "Pehle hamara apna gaana, phir YouTube par official channel ke gaane — app me kuch download nahi hota") }
                item { ExcitementSongCard() }
                        item { MotivationSongCard() }
                items(RefreshmentCatalog.playlist, key = { it.id }) { category ->
                    PlaylistCard(category = category, onOpen = { openUrl(category.youtubeSearchUrl) })
                }
            }
        }
    }
}

@Composable
private fun LegendMonogram(legend: LegendCard, sizeDp: Int = 64) {
    LegendPhoto(legend = legend, sizeDp = sizeDp)
}

@Composable
private fun LegendFlipCard(legend: LegendCard, isToday: Boolean) {
    var flipped by remember(legend.id) { mutableStateOf(false) }
    val rotation by animateFloatAsState(
        targetValue = if (flipped) 180f else 0f,
        animationSpec = tween(durationMillis = 450),
        label = "legend_card_flip"
    )
    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .clickable { flipped = !flipped }
            .testTag("legend_card_${legend.id}"),
        shape = RoundedCornerShape(18.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLow,
        border = BorderStroke(
            1.dp,
            if (isToday) TrackDeAccent.copy(alpha = 0.6f)
            else MaterialTheme.colorScheme.outlineVariant
        )
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .graphicsLayer {
                    rotationY = rotation
                    cameraDistance = 14f * density
                }
        ) {
            if (rotation <= 90f) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    LegendMonogram(legend = legend)
                    Spacer(modifier = Modifier.width(14.dp))
                    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        if (isToday) {
                            AccentPill(
                                text = "AAJ KE LEGEND",
                                accentColor = TrackDeAccent,
                                icon = Icons.Rounded.AutoAwesome
                            )
                        }
                        Text(tr(legend.name), style = MaterialTheme.typography.titleMedium)
                        Text(
                            trf("Desh: %1\$s", tr(legend.country)),
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.primary,
                            fontWeight = FontWeight.ExtraBold
                        )
                        Text(
                            tr(legend.category),
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.tertiary,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            tr(legend.field),
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.secondary,
                            fontWeight = FontWeight.Bold
                        )
                        LegendCreditText(legend = legend)
                        Text(
                            tr("Seekh dekhne ke liye card par tap karo"),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            } else {
                Column(
                    modifier = Modifier
                        .padding(16.dp)
                        .graphicsLayer { rotationY = 180f },
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        tr(legend.name),
                        style = MaterialTheme.typography.titleSmall,
                        color = TrackDeAccent
                    )
                    Text(tr(legend.seekh), style = MaterialTheme.typography.bodyMedium)
                    Surface(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(10.dp),
                        color = TrackDsAccent.copy(alpha = 0.10f)
                    ) {
                        Text(
                            text = trf("Aaj ka action: %1\$s", tr(legend.aajKaAction)),
                            style = MaterialTheme.typography.bodySmall,
                            modifier = Modifier.padding(10.dp)
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun BreathingCard() {
    var running by remember { mutableStateOf(false) }
    var secondInCycle by remember { mutableIntStateOf(0) } // 4-4-4 = 12 second ka cycle
    var rounds by remember { mutableIntStateOf(0) }

    LaunchedEffect(running) {
        while (running) {
            delay(1000L)
            val next = secondInCycle + 1
            if (next >= 12) {
                secondInCycle = 0
                rounds += 1
            } else {
                secondInCycle = next
            }
        }
    }

    val phaseLabel = when {
        !running -> "Start dabao, 4-4-4 saans shuru karo"
        secondInCycle < 4 -> trf("Saans andar lo (%1\$s)", 4 - secondInCycle)
        secondInCycle < 8 -> trf("Roko, shaant raho (%1\$s)", 8 - secondInCycle)
        else -> trf("Saans bahar chhodo (%1\$s)", 12 - secondInCycle)
    }
    val targetScale = when {
        !running -> 0.85f
        secondInCycle < 4 -> 1.18f
        secondInCycle < 8 -> 1.18f
        else -> 0.78f
    }
    val orbScale by animateFloatAsState(
        targetValue = targetScale,
        animationSpec = tween(durationMillis = 900),
        label = "breath_orb_scale"
    )

    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(18.dp),
        color = TrackDaAccent.copy(alpha = 0.08f),
        border = BorderStroke(1.dp, TrackDaAccent.copy(alpha = 0.35f))
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(18.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text(
                tr("4-4-4 Breathing"),
                style = MaterialTheme.typography.titleMedium,
                color = TrackDaAccent
            )
            Box(
                modifier = Modifier
                    .size(110.dp)
                    .scale(orbScale)
                    .background(
                        Brush.radialGradient(
                            listOf(TrackDaAccent.copy(alpha = 0.6f), TrackDsAccent.copy(alpha = 0.15f))
                        ),
                        shape = CircleShape
                    ),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.SelfImprovement,
                    contentDescription = tr("Saans ka sanket"),
                    tint = Color.White,
                    modifier = Modifier.size(38.dp)
                )
            }
            Text(
                tr(phaseLabel),
                style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.Bold)
            )
            if (rounds > 0) {
                Text(
                    trf("Poore round: %1\$s", rounds),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            Button(
                onClick = {
                    running = !running
                    if (!running) secondInCycle = 0
                },
                modifier = Modifier.testTag("toggle_breathing_button")
            ) {
                Icon(
                    imageVector = if (running) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                    contentDescription = null,
                    modifier = Modifier.size(18.dp)
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text(tr(if (running) "Roko" else "Start karo"))
            }
        }
    }
}

@Composable
private fun EyeRuleCard() {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(18.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLow,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Text(tr("20-20-20 Aankhon ka niyam"), style = MaterialTheme.typography.titleMedium)
            Text(
                tr("Har 20 minute screen ke baad, 20 feet door ki cheez ko 20 second dekho. ") +
                    tr("Aankhein thakegi nahi, dhyaan bhi taaza rahega."),
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}

@Composable
private fun StretchCard() {
    val steps = listOf(
        "Gardan ko dheere se daayein ghumao, 5 second ruko, phir baayein.",
        "Kandhe kaan tak uthao, 3 second roko, phir dheere chhodo. 3 baar karo.",
        "Kalaai ko gol ghumao, dono haathon se, 10-10 baar.",
        "Khade hokar 2 minute idhar-udhar chalo, paani piyo."
    )
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(18.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLow,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Text(tr("Gardan-Kandha Stretch"), style = MaterialTheme.typography.titleMedium)
            steps.forEachIndexed { index, step ->
                Text(
                    trf("%1\$s. %2\$s", index + 1, tr(step)),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

@Composable
private fun PlaylistCard(category: PlaylistCategory, onOpen: () -> Unit) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLow,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
    ) {
        Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            // Gaane ka cover picture: apna original design (kisi album
            // cover ki copy nahi), har category ka alag rang aur chinh.
            val cover = when (category.id) {
                "dhitekhne-instrumental" -> Triple("🎵", androidx.compose.ui.graphics.Color(0xFF7C2D12), androidx.compose.ui.graphics.Color(0xFFF59E0B))
                "focus" -> Triple("🎧", androidx.compose.ui.graphics.Color(0xFF1D4ED8), androidx.compose.ui.graphics.Color(0xFF0EA5E9))
                "motivation" -> Triple("🔥", androidx.compose.ui.graphics.Color(0xFF9A3412), androidx.compose.ui.graphics.Color(0xFFF97316))
                else -> Triple("🌿", androidx.compose.ui.graphics.Color(0xFF065F46), androidx.compose.ui.graphics.Color(0xFF10B981))
            }
            Box(
                modifier = Modifier.fillMaxWidth().height(110.dp)
                    .background(
                        androidx.compose.ui.graphics.Brush.linearGradient(listOf(cover.second, cover.third)),
                        RoundedCornerShape(14.dp)
                    )
                    .testTag("playlist_cover_${category.id}"),
                contentAlignment = Alignment.Center
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(cover.first, style = MaterialTheme.typography.displaySmall)
                    Text(tr(category.title), style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold, color = androidx.compose.ui.graphics.Color.White)
                }
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    Icons.Rounded.MusicNote,
                    contentDescription = null,
                    tint = TrackDaAccent,
                    modifier = Modifier.size(20.dp)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(tr(category.title), style = MaterialTheme.typography.titleSmall)
            }
            Text(
                tr(category.description),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            if (category.id == "dhitekhne-instrumental") {
                var playing by remember { mutableStateOf(false) }
                val scope = rememberCoroutineScope()
                Button(
                    onClick = {
                        if (playing) { DhiTekhneSong.stop(); playing = false }
                        else {
                            playing = true
                            scope.launch(kotlinx.coroutines.Dispatchers.IO) {
                                DhiTekhneSong.play()
                                kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.Main) { playing = false }
                            }
                        }
                    },
                    modifier = Modifier.fillMaxWidth().testTag("playlist_play_dhitekhne_instrumental")
                ) {
                    Icon(
                        if (playing) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                        contentDescription = null, modifier = Modifier.size(16.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(tr(if (playing) "Gaana roko" else "Gaana suno"))
                }
            } else OutlinedButton(
                onClick = onOpen,
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("playlist_open_${category.id}")
            ) {
                Icon(
                    Icons.AutoMirrored.Rounded.OpenInNew,
                    contentDescription = null,
                    modifier = Modifier.size(16.dp)
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text(tr("YouTube par suno (bahar khulega)"))
            }
        }
    }
}

/** DhiTekhne ka apna original excitement poetry song (2026-12-23).
 *  Bol original Hindi kavita hain; awaaz phone ki apni Hindi TTS se
 *  lay me aati hai aur halki beat app ke andar AudioTrack synth se
 *  bajti hai — koi copyrighted gaana/sample nahi, kuch download nahi. */
private val EXCITEMENT_LYRICS = listOf(
        "रुको! सुनो! ये कैसी रोशनी आई है!",
        "धीटेख्ने ने नई सुबह जगाई है!",
        "बुद्धि है धी, कौशल है टेख्ने,",
        "अपना रास्ता खुद बनाना सिखाई है!",
        "सीखो यहाँ, अभ्यास करो,",
        "करियर की ऊँची उड़ान भरो!",
        "गेट हो, कोडिंग हो, डेटा की दुनिया,",
        "हर सवाल का जवाब यहाँ खोजो!",
        "वांडा साथ है, दोस्त की तरह,",
        "ए आई के औज़ार, एक ही जगह!",
        "खबरें ताज़ा, हैकाथॉन का जोश,",
        "सिविल सेवा, बैंकिंग, सबका होश!",
        "रोज़ थोड़ा बेहतर, यही काइज़ेन है,",
        "रिफ्रेशमेंट में मुस्कान का मौसम है!",
        "रील्स में ज्ञान, दिल में उमंग,",
        "धीटेख्ने के साथ, हर दिन नया रंग!",
        "आओ, खोलो, एक्सप्लोर करो!",
        "सपनों को सच में बदल कर दिखाओ!",
        "धीटेख्ने! धीटेख्ने!",
        "बुद्धि और कौशल, अपना रास्ता बनाओ!"
)

@Composable
private fun ExcitementSongCard() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var playing by remember { mutableStateOf(false) }
    var showLyrics by remember { mutableStateOf(false) }
    var tts by remember { mutableStateOf<TextToSpeech?>(null) }
    var beatJob by remember { mutableStateOf<Job?>(null) }

    fun stopSong() {
        tts?.stop()
        beatJob?.cancel()
        beatJob = null
        playing = false
    }

    DisposableEffect(Unit) {
        onDispose {
            tts?.stop()
            tts?.shutdown()
            tts = null
            beatJob?.cancel()
        }
    }

    Surface(
        modifier = Modifier.fillMaxWidth().testTag("excitement_song_card"),
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLow,
        border = BorderStroke(1.dp, TrackDeAccent.copy(alpha = 0.55f))
    ) {
        Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier.fillMaxWidth().height(110.dp)
                    .background(
                        Brush.linearGradient(listOf(Color(0xFF7C2D12), Color(0xFFF97316), Color(0xFF16A34A))),
                        RoundedCornerShape(14.dp)
                    )
                    .testTag("excitement_song_cover"),
                contentAlignment = Alignment.Center
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("🎵", style = MaterialTheme.typography.displaySmall)
                    Text(
                        tr("DhiTekhne Excitement Poetry Song"),
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }
            }
            AccentPill(text = tr("Apna original gaana"), accentColor = TrackDeAccent, icon = Icons.Rounded.MusicNote)
            Text(
                tr("Hamara apna original Hindi josh-geet — Play dabao, phone ki Hindi awaaz lay ke saath gaayegi aur halki beat app ke andar hi bajegi. Koi copyrighted gaana nahi, kuch download nahi hota."),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Button(
                onClick = {
                    if (playing) {
                        stopSong()
                    } else {
                        playing = true
                        beatJob = scope.launch { playExcitementBeat() }
                        val speakAll: (TextToSpeech) -> Unit = { engine ->
                            engine.setAudioAttributes(
                                AudioAttributes.Builder()
                                    .setUsage(AudioAttributes.USAGE_GAME)
                                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                                    .build()
                            )
                            engine.language = Locale("hi", "IN")
                            engine.setPitch(1.1f)
                            engine.setSpeechRate(0.92f)
                            engine.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                                override fun onStart(utteranceId: String?) {}
                                override fun onDone(utteranceId: String?) {
                                    if (utteranceId == "excitement-last") {
                                        Handler(Looper.getMainLooper()).post { stopSong() }
                                    }
                                }
                                @Deprecated("Deprecated in Java")
                                override fun onError(utteranceId: String?) {}
                            })
                            EXCITEMENT_LYRICS.forEachIndexed { index, line ->
                                val mode = if (index == 0) TextToSpeech.QUEUE_FLUSH else TextToSpeech.QUEUE_ADD
                                val id = if (index == EXCITEMENT_LYRICS.lastIndex) "excitement-last" else "excitement-$index"
                                engine.speak(line, mode, null, id)
                            }
                        }
                        val existing = tts
                        if (existing != null) {
                            speakAll(existing)
                        } else {
                            tts = TextToSpeech(context) { status ->
                                if (status == TextToSpeech.SUCCESS) {
                                    tts?.let(speakAll)
                                }
                            }
                        }
                    }
                },
                modifier = Modifier.fillMaxWidth().testTag("excitement_song_toggle")
            ) {
                Icon(
                    imageVector = if (playing) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                    contentDescription = null,
                    modifier = Modifier.size(18.dp)
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text(tr(if (playing) "⏹ Gaana roko" else "▶ Gaana chalao"))
            }
            OutlinedButton(
                onClick = { showLyrics = !showLyrics },
                modifier = Modifier.fillMaxWidth().testTag("excitement_lyrics_toggle")
            ) {
                Text(tr(if (showLyrics) "Bol band karo" else "Bol (lyrics) dekho"))
            }
            if (showLyrics) {
                Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    EXCITEMENT_LYRICS.forEach { line ->
                        Text(line, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
    }
}


/** DhiTekhne Motivation Song — poora original bol + dhun (2026-12-23).
 *  Koi copyrighted gaana/sample nahi, isliye YouTube par upload
 *  karne par bhi copyright claim ka khatra nahi (asal recording
 *  file alag se di gayi hai). Awaaz phone ki Hindi TTS + app beat. */
private val MOTIVATION_LYRICS = listOf(
        "उठो साथी, सुबह तुम्हारी है,",
        "मंज़िल अब भी पास तुम्हारी है।",
        "गिरकर उठना ही तो जीत है,",
        "हार मानना कब रीत है?",
        "रोज़ एक कदम, रोज़ सुधार,",
        "मेहनत से खुलता हर द्वार।",
        "किताब खोलो, कलम उठाओ,",
        "अपने सपनों को सच बनाओ।",
        "धी बुद्धि है, टेक्ने कौशल,",
        "रास्ता अपना, हौसला अटल।",
        "धीटेख्ने साथ चलेगा,",
        "अंधेरों में दीप जलेगा।",
        "चलते रहो, रुकना नहीं,",
        "मंज़िल से पहले झुकना नहीं!"
)

@Composable
private fun MotivationSongCard() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var playing by remember { mutableStateOf(false) }
    var showLyrics by remember { mutableStateOf(false) }
    var tts by remember { mutableStateOf<TextToSpeech?>(null) }
    var beatJob by remember { mutableStateOf<Job?>(null) }
    fun stopSong() {
        tts?.stop()
        beatJob?.cancel()
        beatJob = null
        playing = false
    }
    DisposableEffect(Unit) {
        onDispose {
            tts?.stop()
            tts?.shutdown()
            tts = null
            beatJob?.cancel()
        }
    }
    Surface(
        modifier = Modifier.fillMaxWidth().testTag("motivation_song_card"),
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLow,
        border = BorderStroke(1.dp, TrackDeAccent.copy(alpha = 0.55f))
    ) {
        Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier.fillMaxWidth().height(110.dp)
                    .background(
                        Brush.linearGradient(listOf(Color(0xFF1D4ED8), Color(0xFF0EA5E9), Color(0xFFF97316))),
                        RoundedCornerShape(14.dp)
                    )
                    .testTag("motivation_song_cover"),
                contentAlignment = Alignment.Center
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("🔥", style = MaterialTheme.typography.displaySmall)
                    Text(
                        tr("DhiTekhne Motivation Song"),
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }
            }
            AccentPill(text = tr("Apna original gaana"), accentColor = TrackDeAccent, icon = Icons.Rounded.MusicNote)
            Text(
                tr("Poora original motivation gaana — bol aur dhun hamare apne hain, koi copyrighted gaana/sample nahi. YouTube par upload karne ke liye bhi surakshit hai."),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Button(
                onClick = {
                    if (playing) {
                        stopSong()
                    } else {
                        playing = true
                        beatJob = scope.launch { playExcitementBeat() }
                        val speakAll: (TextToSpeech) -> Unit = { engine ->
                            engine.setAudioAttributes(
                                AudioAttributes.Builder()
                                    .setUsage(AudioAttributes.USAGE_GAME)
                                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                                    .build()
                            )
                            engine.language = Locale("hi", "IN")
                            engine.setPitch(1.05f)
                            engine.setSpeechRate(0.9f)
                            engine.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                                override fun onStart(utteranceId: String?) {}
                                override fun onDone(utteranceId: String?) {
                                    if (utteranceId == "motivation-last") {
                                        Handler(Looper.getMainLooper()).post { stopSong() }
                                    }
                                }
                                @Deprecated("Deprecated in Java")
                                override fun onError(utteranceId: String?) {}
                            })
                            MOTIVATION_LYRICS.forEachIndexed { index, line ->
                                val mode = if (index == 0) TextToSpeech.QUEUE_FLUSH else TextToSpeech.QUEUE_ADD
                                val id = if (index == MOTIVATION_LYRICS.lastIndex) "motivation-last" else "motivation-$index"
                                engine.speak(line, mode, null, id)
                            }
                        }
                        val existing = tts
                        if (existing != null) {
                            speakAll(existing)
                        } else {
                            tts = TextToSpeech(context) { status ->
                                if (status == TextToSpeech.SUCCESS) {
                                    tts?.let(speakAll)
                                }
                            }
                        }
                    }
                },
                modifier = Modifier.fillMaxWidth().testTag("motivation_song_toggle")
            ) {
                Icon(
                    imageVector = if (playing) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                    contentDescription = null,
                    modifier = Modifier.size(18.dp)
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text(tr(if (playing) "⏹ Gaana roko" else "▶ Gaana chalao"))
            }
            OutlinedButton(
                onClick = { showLyrics = !showLyrics },
                modifier = Modifier.fillMaxWidth().testTag("motivation_lyrics_toggle")
            ) {
                Text(tr(if (showLyrics) "Bol band karo" else "Bol (lyrics) dekho"))
            }
            if (showLyrics) {
                Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    MOTIVATION_LYRICS.forEach { line ->
                        Text(line, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
    }
}

/** Halki original synth beat: ek bar ka buffer baar-baar, rokne par band. */
private suspend fun playExcitementBeat() {
    withContext(Dispatchers.IO) {
        val sampleRate = 44100
        val noteSeconds = 0.30
        val samplesPerNote = (sampleRate * noteSeconds).toInt()
        // Sa-Re-Ga-Pa jaisi original dhun, kisi gaane ki copy nahi.
        val notes = listOf(261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 293.66, 392.00)
        val buffer = ShortArray(samplesPerNote * notes.size)
        notes.forEachIndexed { index, freq ->
            for (i in 0 until samplesPerNote) {
                val t = i.toDouble() / sampleRate
                val envelope = sin(PI * i / samplesPerNote)
                val value = sin(2 * PI * freq * t) * envelope * 0.22 +
                    sin(2 * PI * freq * 2 * t) * envelope * 0.06
                buffer[index * samplesPerNote + i] = (value * Short.MAX_VALUE).toInt().toShort()
            }
        }
        // USAGE_GAME: app ke andar ki beat, bada media notification nahi.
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
            while (isActive) {
                track.stop()
                track.reloadStaticData()
                track.write(buffer, 0, buffer.size)
                track.play()
                delay((noteSeconds * notes.size * 1000).toLong())
            }
        } finally {
            runCatching { track.stop() }
            track.release()
        }
    }
}
