package com.example.data.catalog

/**
 * Chatkaare andaz ke swagat — aate hi, phir samay-samay par, taaki
 * har user ko special feel ho. Bhasha wahi jo user ne chuni hai:
 * english / hinglish / hindi (Devanagari). Sab line original hain,
 * koi nakli daava nahi — sirf hausla aur apnapan.
 *
 * Samay is baithak (session) ka hai: 1 ghante par "lage raho malik,
 * achha karoge", 2 ghante par "aaj to mood me hi ho, dhoom macha doge".
 */
object SpecialGreetings {

    fun message(minutes: Int, lang: String, name: String, hour: Int): String {
        val who = name.trim().substringBefore(" ").take(24).ifBlank {
            when (lang) {
                "hindi" -> "दोस्त"
                "english" -> "friend"
                else -> "dost"
            }
        }
        val mins = minutes.coerceAtLeast(0)
        return when {
            mins >= 180 -> when (lang) {
                "english" -> "🌟 Three hours, $who! Champions are made like this. Take a short break, stretch, drink water — then one more small step."
                "hindi" -> "🌟 तीन घंटे, $who! चैंपियन ऐसे ही बनते हैं। थोड़ा विश्राम करो, पानी पियो — फिर एक छोटा कदम और।"
                else -> "🌟 Teen ghante, $who! Champion aise hi bante hain. Thoda aaram karo, paani piyo — phir ek chhota kadam aur."
            }
            mins >= 120 -> when (lang) {
                "english" -> "🔥 Two hours already, $who — you are in full mood today, you are going to rock it! Dhoom macha doge!"
                "hindi" -> "🔥 दो घंटे हो गए, $who — आज तो तुम पूरे मूड में हो, धूम मचा दोगे!"
                else -> "🔥 Do ghante ho gaye, $who — aaj to mood me hi ho, dhoom macha doge!"
            }
            mins >= 90 -> when (lang) {
                "english" -> "☕ Ninety minutes of focus, $who. A cup of tea, rest your eyes — the next half hour is yours."
                "hindi" -> "☕ नब्बे मिनट का ध्यान, $who। एक कप चाय, आँखों को आराम — अगला आधा घंटा तुम्हारा है।"
                else -> "☕ Nabbe minute ka focus, $who. Ek cup chai, aankhon ko aaram — agla aadha ghanta tumhara hai."
            }
            mins >= 60 -> when (lang) {
                "english" -> "💪 One hour done, $who — keep going, boss, you will do great! Lage raho malik, achha karoge!"
                "hindi" -> "💪 एक घंटा पूरा, $who — लगे रहो मालिक, अच्छा करोगे!"
                else -> "💪 Ek ghanta poora, $who — lage raho malik, achha karoge!"
            }
            mins >= 45 -> when (lang) {
                "english" -> "⭐ Forty-five minutes, $who! The rhythm is set — one topic, full heart, no stopping."
                "hindi" -> "⭐ पैंतालीस मिनट, $who! लय बन गई है — एक विषय, पूरा मन, रुकना नहीं।"
                else -> "⭐ Paintaalees minute, $who! Lay ban gayi hai — ek topic, poora mann, rukna nahi."
            }
            mins >= 30 -> when (lang) {
                "english" -> "✨ Half an hour in, $who — this is how toppers are quietly made. Proud of you."
                "hindi" -> "✨ आधा घंटा हो गया, $who — टॉपर चुपचाप ऐसे ही बनते हैं। तुम पर गर्व है।"
                else -> "✨ Aadha ghanta ho gaya, $who — topper chupchaap aise hi bante hain. Tum par garv hai."
            }
            mins >= 15 -> when (lang) {
                "english" -> "🚀 Fifteen minutes and already flying, $who! Small steps daily, big name one day."
                "hindi" -> "🚀 पंद्रह मिनट और उड़ान शुरू, $who! रोज़ छोटे कदम, एक दिन बड़ा नाम।"
                else -> "🚀 Pandrah minute aur udaan shuru, $who! Roz chhote kadam, ek din bada naam."
            }
            else -> arrival(lang, who, hour)
        }
    }

    private fun arrival(lang: String, who: String, hour: Int): String {
        val part = when {
            hour < 5 -> "night"
            hour < 12 -> "morning"
            hour < 17 -> "afternoon"
            hour < 21 -> "evening"
            else -> "night"
        }
        return when (lang) {
            "english" -> when (part) {
                "morning" -> "☀️ Arre wah, $who! Here so early in the morning — today something big will happen. Keep the tea ready and begin!"
                "afternoon" -> "🌤️ Welcome, $who! The afternoon is yours — one honest step now, and the day is won."
                "evening" -> "🌆 Good evening, $who! You came, and DT lit up. Let us make this evening count."
                else -> "🌙 Still awake, $who? Night owls build empires quietly. One small step, then rest well."
            }
            "hindi" -> when (part) {
                "morning" -> "☀️ अरे वाह, $who! सुबह-सुबह हाज़िर — आज कुछ बड़ा होगा। चाय रखो और शुरू करो!"
                "afternoon" -> "🌤️ स्वागत है, $who! दोपहर तुम्हारी है — अभी एक ईमानदार कदम, और दिन तुम्हारा।"
                "evening" -> "🌆 शुभ संध्या, $who! तुम आए और DT में रोशनी हो गई। इस शाम को काम की बनाते हैं।"
                else -> "🌙 अभी जाग रहे हो, $who? रात के मुसाफ़िर चुपचाप साम्राज्य बनाते हैं। एक छोटा कदम, फिर अच्छे से आराम।"
            }
            else -> when (part) {
                "morning" -> "☀️ Arre wah, $who! Subah-subah haazir — aaj kuch bada hoga. Chai rakho aur shuru karo!"
                "afternoon" -> "🌤️ Swagat hai, $who! Dopahar tumhari hai — abhi ek imaandaar kadam, aur din tumhara."
                "evening" -> "🌆 Good evening, $who! Tum aaye aur DT me roshni ho gayi. Is shaam ko kaam ki banate hain."
                else -> "🌙 Abhi jaag rahe ho, $who? Raat ke musaafir chupchaap saamraajya banate hain. Ek chhota kadam, phir achhe se aaram."
            }
        }
    }
}
