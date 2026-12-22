package com.example

import com.example.data.catalog.SpecialGreetings
import org.junit.Assert.assertTrue
import org.junit.Test

/** Chatkaare greetings: aate hi, 1 ghanta, 2 ghanta — teeno bhasha. */
class SpecialGreetingsTest {

    @Test
    fun oneHour_malikLine_allLanguages() {
        assertTrue(SpecialGreetings.message(60, "hinglish", "Krish Raj", 10)
            .contains("lage raho malik, achha karoge"))
        assertTrue(SpecialGreetings.message(60, "hindi", "Krish", 10)
            .contains("लगे रहो मालिक, अच्छा करोगे"))
        assertTrue(SpecialGreetings.message(75, "english", "Krish", 10)
            .contains("keep going, boss, you will do great"))
    }

    @Test
    fun twoHours_dhoomLine_allLanguages() {
        assertTrue(SpecialGreetings.message(120, "hinglish", "Krish", 20)
            .contains("aaj to mood me hi ho, dhoom macha doge"))
        assertTrue(SpecialGreetings.message(120, "hindi", "Krish", 20)
            .contains("धूम मचा दोगे"))
        assertTrue(SpecialGreetings.message(150, "english", "Krish", 20)
            .contains("full mood today"))
    }

    @Test
    fun arrival_usesFirstNameAndTimeOfDay() {
        val morning = SpecialGreetings.message(0, "hinglish", "Krish Raj Shukla", 8)
        assertTrue(morning.contains("Krish"))
        assertTrue(morning.contains("Subah-subah"))
        assertTrue(SpecialGreetings.message(0, "hindi", "", 19).contains("दोस्त"))
        assertTrue(SpecialGreetings.message(0, "english", "", 23).contains("friend"))
    }

    @Test
    fun periodic_everyQuarterHourChanges() {
        val seen = listOf(0, 15, 30, 45, 60, 90, 120, 180)
            .map { SpecialGreetings.message(it, "hinglish", "Krish", 10) }
        assertTrue(seen.all { it.isNotBlank() })
        assertTrue(seen.distinct().size == seen.size)
    }
}
