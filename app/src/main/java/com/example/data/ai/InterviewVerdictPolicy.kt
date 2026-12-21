package com.example.data.ai

/**
 * Interview scorer ka suraksha niyam (shudh tark, test yogya).
 *
 * AI kabhi score aur verdict aapas me ulta de sakta hai — jaise score 30
 * par verdict "CAPABLE". Aisi haalat me score ka band hi sach mana jayega,
 * kyunki band ki seema (75 / 50) pehle se saaf likhi hai. Isse scorecard
 * kabhi apne hi number se jhooth nahi bolega.
 *
 * Ye niyam AI ke number ki sachhai sabit nahi karta — number kitna sahi
 * hai, ye asal jawabon par eval se hi pata chalega (dekho
 * docs/startup/Review-2026-12-21-Top-Kaam.md). Ye sirf band ki
 * ekroopata pakki karta hai.
 */
object InterviewVerdictPolicy {

    const val CAPABLE_MIN = 75
    const val DEVELOPING_MIN = 50

    /** Score hamesha 0..100 ke andar. */
    fun clampScore(score: Int): Int = score.coerceIn(0, 100)

    /** Score se band — yahi ekmatra sach hai. */
    fun verdictForScore(score: Int): String = when {
        clampScore(score) >= CAPABLE_MIN -> "CAPABLE"
        clampScore(score) >= DEVELOPING_MIN -> "DEVELOPING"
        else -> "NEEDS_PRACTICE"
    }

    /**
     * AI ka diya verdict tabhi rakho jab wo score ke band se mel khaye;
     * warna score wala band lo. Khali/anjaan verdict par bhi score wala band.
     */
    fun safeVerdict(score: Int, rawVerdict: String?): String {
        val band = verdictForScore(score)
        val raw = rawVerdict?.trim()?.uppercase().orEmpty()
        return if (raw == band) raw else band
    }
}
