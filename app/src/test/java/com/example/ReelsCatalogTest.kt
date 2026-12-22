package com.example

import com.example.data.catalog.ReelsCatalog
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class ReelsCatalogTest {
    @Test fun rozSirfDoReels() {
        for (day in 0L..30L) assertEquals(2, ReelsCatalog.dailyReels(day).size)
    }
    @Test fun kalNayiReels() {
        assertNotEquals(ReelsCatalog.dailyReels(100).map { it.id }, ReelsCatalog.dailyReels(101).map { it.id })
    }
    @Test fun harReelMeSawalJawab() {
        assertTrue(ReelsCatalog.reels.all { it.question.isNotBlank() && it.answer.isNotBlank() })
    }
}
