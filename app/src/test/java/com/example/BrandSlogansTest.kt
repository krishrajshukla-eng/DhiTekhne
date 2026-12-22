package com.example

import com.example.data.catalog.BrandSlogans
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** DT slogan apne aur relevant rahein: Dhi + Techne ka matlab har jagah. */
class BrandSlogansTest {

    @Test
    fun slogans_areOriginalAndMentionDt() {
        assertTrue(BrandSlogans.slogans.size >= 4)
        assertTrue(BrandSlogans.slogans.all { it.isNotBlank() })
        assertTrue(BrandSlogans.slogans.all { it.contains("DT") || it.contains("DhiTekhne") })
        assertTrue(BrandSlogans.accountLine.contains("Buddhi"))
        assertTrue(BrandSlogans.accountLine.contains("kaushal"))
    }

    @Test
    fun sloganSong_hasLinesAndMatchingNotes() {
        assertTrue(BrandSlogans.songLines.size >= 6)
        assertEquals(BrandSlogans.songLines.size, BrandSlogans.songNotesHz.size)
        assertTrue(BrandSlogans.songNotesHz.all { it > 0 })
    }
}
