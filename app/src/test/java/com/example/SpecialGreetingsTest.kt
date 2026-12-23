package com.example

import com.example.data.catalog.SpecialGreetings
import org.junit.Assert.assertTrue
import org.junit.Test

/** Professional greetings: aate hi, 1 ghanta, 2 ghanta — teeno bhasha, koi slang nahi. */
class SpecialGreetingsTest {

    @Test
    fun oneHour_professionalLine_allLanguages() {
        assertTrue(SpecialGreetings.message(60, "hinglish", "Krish Raj", 10)
            .contains("Nirantar prayaas se sthir pragati"))
        assertTrue(SpecialGreetings.message(60, "hindi", "Krish", 10)
            .contains("निरंतर प्रयास से स्थिर प्रगति"))
        assertTrue(SpecialGreetings.message(75, "english", "Krish", 10)
            .contains("Consistent effort brings steady progress"))
    }

    @Test
    fun twoHours_professionalLine_allLanguages() {
        assertTrue(SpecialGreetings.message(120, "hinglish", "Krish", 20)
            .contains("Do ghante ka nirantar prayaas"))
        assertTrue(SpecialGreetings.message(120, "hindi", "Krish", 20)
            .contains("दो घंटे का निरंतर प्रयास"))
        assertTrue(SpecialGreetings.message(150, "english", "Krish", 20)
            .contains("discipline today is commendable"))
    }

    @Test
    fun arrival_usesFirstNameAndTimeOfDay() {
        val morning = SpecialGreetings.message(0, "hinglish", "Krish Raj Shukla", 8)
        assertTrue(morning.contains("Krish"))
        assertTrue(morning.contains("Good morning"))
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
