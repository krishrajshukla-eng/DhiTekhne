package com.example.data.catalog

/**
 * DhiTekhne ke apne slogan — DT matlab Dhi (buddhi) + Techne (kaushal).
 * Sab line original hain, koi nakli daava nahi: seekhna, banana aur
 * roz sudharna hi inka matlab hai.
 */
object BrandSlogans {
    const val accountLine: String =
        "DT — Buddhi aur kaushal, apna raasta khud banao."

    val slogans: List<String> = listOf(
        accountLine,
        "Dhi se soch, Techne se kaam — DT har kadam saath.",
        "Roz ek kadam, roz sudhaar — yahi DT ka raasta hai.",
        "Seekho, banao, aage badho — DhiTekhne.",
        "DT: jahan buddhi ko kaushal milta hai."
    )

    const val songTitle: String = "DT Ka Raasta — DhiTekhne Slogan Song"

    /** Original slogan-geet (apne shabdon me, koi copy nahi). */
    val songLines: List<String> = listOf(
        "Dhi se soch, Techne se kaushal,",
        "DT ke saath har kadam safal.",
        "Roz ek kadam, roz sudhaar,",
        "mehnat se khulta har dwaar.",
        "Seekhiye, banaiye, aage badhiye,",
        "apne lakshya ki ore dridh rahiye.",
        "Buddhi aur kaushal saath chale,",
        "DhiTekhne se roshni mile."
    )

    /** Gaane ki saral dhun (Hz) — har line ke liye ek sur, app me bajta hai. */
    val songNotesHz: List<Double> = listOf(
        261.63, 293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 261.63
    )
}
