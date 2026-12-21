package com.example

import com.example.data.ai.InterviewVerdictPolicy
import org.junit.Assert.assertEquals
import org.junit.Test

/**
 * AI interview scorer ki band jaanch — 20 sample.
 *
 * Har sample ek sambhav AI jawab hai (score + AI ka verdict) aur ummeed
 * ye hai ki scorecard ka band hamesha score se mel khaye. Khaas taur par
 * wo sample jahan AI ulta verdict deta hai (score 30, verdict CAPABLE)
 * sahi band me badalna chahiye.
 *
 * Dhyaan: ye AI ke number ki sachhai nahi jaanchta. Asal jawabon par
 * number kitna sahi hai, uska eval alag se hoga — tareeka
 * docs/startup/Review-2026-12-21-Top-Kaam.md me likha hai.
 */
class InterviewVerdictPolicyTest {

    private data class Sample(val score: Int, val aiVerdict: String?, val expected: String)

    private val samples = listOf(
        // Sahi band wale jawab — jaise ke taise rahein
        Sample(100, "CAPABLE", "CAPABLE"),
        Sample(92, "CAPABLE", "CAPABLE"),
        Sample(75, "CAPABLE", "CAPABLE"),
        Sample(74, "DEVELOPING", "DEVELOPING"),
        Sample(63, "DEVELOPING", "DEVELOPING"),
        Sample(50, "DEVELOPING", "DEVELOPING"),
        Sample(49, "NEEDS_PRACTICE", "NEEDS_PRACTICE"),
        Sample(31, "NEEDS_PRACTICE", "NEEDS_PRACTICE"),
        Sample(0, "NEEDS_PRACTICE", "NEEDS_PRACTICE"),
        // Ulta verdict — score ka band jeetna chahiye
        Sample(30, "CAPABLE", "NEEDS_PRACTICE"),
        Sample(45, "DEVELOPING", "NEEDS_PRACTICE"),
        Sample(88, "NEEDS_PRACTICE", "CAPABLE"),
        Sample(80, "DEVELOPING", "CAPABLE"),
        Sample(60, "CAPABLE", "DEVELOPING"),
        Sample(55, "NEEDS_PRACTICE", "DEVELOPING"),
        // Khali / anjaan / chhote akshar wala verdict
        Sample(90, "", "CAPABLE"),
        Sample(65, null, "DEVELOPING"),
        Sample(20, "EXCELLENT", "NEEDS_PRACTICE"),
        Sample(77, "capable", "CAPABLE"),
        // Seema se bahar score — pehle 0..100 me bandho
        Sample(140, "CAPABLE", "CAPABLE")
    )

    @Test
    fun twentySamples_verdictAlwaysMatchesScoreBand() {
        assertEquals(20, samples.size)
        for (s in samples) {
            assertEquals(
                "score=${s.score} aiVerdict=${s.aiVerdict}",
                s.expected,
                InterviewVerdictPolicy.safeVerdict(s.score, s.aiVerdict)
            )
        }
    }

    @Test
    fun scoreClamp_neverOutsideRange() {
        assertEquals(100, InterviewVerdictPolicy.clampScore(140))
        assertEquals(0, InterviewVerdictPolicy.clampScore(-5))
        assertEquals("NEEDS_PRACTICE", InterviewVerdictPolicy.verdictForScore(-5))
    }
}
