package com.example

import com.example.data.catalog.ReelsCatalog
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class ReelsCatalogTest {
    @Test fun saariReelsPostHain() {
        assertTrue(ReelsCatalog.reels.size >= 20)
        assertEquals(ReelsCatalog.reels.size, ReelsCatalog.reels.map { it.id }.toSet().size)
    }
    @Test fun puraniChaarVideoHain() {
        val videos = ReelsCatalog.reels.filter { it.videoAsset.isNotBlank() }
        assertEquals(4, videos.size)
        assertTrue(videos.all { it.videoAsset.startsWith("reels/") && it.videoAsset.endsWith(".b64") })
    }
    @Test fun trickyMcqCardsSahiHain() {
        val mcq = ReelsCatalog.reels.filter { it.options.isNotEmpty() }
        assertTrue(mcq.size >= 8)
        assertTrue(mcq.all { it.options.size in 3..4 && it.correctOption in it.options.indices })
    }
    @Test fun harReelMeSawalJawab() {
        assertTrue(ReelsCatalog.reels.all { it.question.isNotBlank() && it.answer.isNotBlank() })
    }
}
