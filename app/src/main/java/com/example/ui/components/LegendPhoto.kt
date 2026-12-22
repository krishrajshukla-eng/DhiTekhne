package com.example.ui.components

import com.example.ui.tr

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import com.example.data.catalog.LegendCard
import kotlinx.coroutines.delay

/**
 * Legal Legend photo hi dikhegi — monogram sirf peeche ka sahara hai.
 * Sab Legends ki legal photo app ke andar bundle hai taaki bahar ka
 * link na khule tab bhi monogram na dikhe. Bundle na ho to photo
 * load fail par 2 baar dobara try hota hai, taaki ek pal ki
 * network dikkat se "SR" jaisa monogram chipka na reh jaye.
 */
@Composable
fun LegendPhoto(legend: LegendCard, sizeDp: Int = 64, modifier: Modifier = Modifier) {
    var attempt by remember(legend.id, legend.photoUrl) { mutableIntStateOf(0) }
    var showImage by remember(legend.id, legend.photoUrl) { mutableStateOf(true) }
    LaunchedEffect(attempt) {
        if (attempt in 1..2) {
            delay(1500)
            showImage = true
        }
    }
    Box(
        modifier = modifier.size(sizeDp.dp).clip(CircleShape).background(
            Brush.linearGradient(
                colors = listOf(Color(legend.gradientStartArgb), Color(legend.gradientEndArgb))
            )
        ),
        contentAlignment = Alignment.Center
    ) {
        Box(
            modifier = Modifier.fillMaxSize().background(Color.Black.copy(alpha = 0.28f), CircleShape),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = tr(legend.initials),
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
                color = Color.White
            )
        }
        val bundled = rememberLegendPhoto(legend.id)
        if (bundled != null) {
            bundled.let { bitmap ->
                Image(
                    bitmap = bitmap,
                    contentDescription = tr(legend.name),
                    modifier = Modifier.fillMaxSize(),
                    contentScale = ContentScale.Crop
                )
            }
        }
        val url = legend.photoUrl
        if (bundled == null && url != null && showImage && attempt <= 2) {
            val model = if (attempt == 0) url
                else url + (if (url.contains("?")) "&" else "?") + "dt-retry=" + attempt
            AsyncImage(
                model = model,
                contentDescription = tr(legend.name),
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop,
                onError = {
                    showImage = false
                    if (attempt < 2) attempt += 1
                }
            )
        }
    }
}

@Composable
fun LegendCreditText(legend: LegendCard, modifier: Modifier = Modifier, color: Color = MaterialTheme.colorScheme.onSurfaceVariant) {
    val lines = buildList {
        if (legend.photoUrl != null) {
            add("Photo: " + (legend.photoCredit ?: "") + " · " + (legend.photoLicense ?: "") + " · Wikimedia Commons")
        }
        legend.photoNote?.let { add(it) }
    }
    if (lines.isNotEmpty()) {
        Column(modifier = modifier) {
            lines.forEach { line ->
                Text(text = tr(line), style = MaterialTheme.typography.labelSmall, color = color)
            }
        }
    }
}
