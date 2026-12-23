package com.example.data.catalog

/**
 * Samay ke anusaar swagat aur protsaahan — aate hi, phir
 * samay-samay par. Bhasha wahi jo user ne chuni hai:
 * english / hinglish / hindi (Devanagari). Sab line original,
 * professional aur protsaahit karne wali hain, koi nakli daava nahi.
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
                "english" -> "Three hours of focused study, $who. Please take a short break, drink water, and then continue with one small step."
                "hindi" -> "तीन घंटे का केंद्रित अध्ययन, $who। कृपया थोड़ा विश्राम कीजिए, पानी पीजिए, फिर एक छोटे कदम से आगे बढ़िए।"
                else -> "Teen ghante ka kendrit adhyayan, $who. Kripya thoda vishraam kijiye, paani pijiye, phir ek chhote kadam se aage badhiye."
            }
            mins >= 120 -> when (lang) {
                "english" -> "Two hours of consistent effort, $who. Your discipline today is commendable — please continue at a steady pace."
                "hindi" -> "दो घंटे का निरंतर प्रयास, $who। आज आपका अनुशासन सराहनीय है — कृपया स्थिर गति से आगे बढ़िए।"
                else -> "Do ghante ka nirantar prayaas, $who. Aaj aapka anushaasan saraahneeya hai — kripya sthir gati se aage badhiye."
            }
            mins >= 90 -> when (lang) {
                "english" -> "Ninety minutes of focus, $who. Please rest your eyes briefly before the next session."
                "hindi" -> "नब्बे मिनट का केंद्रित अध्ययन, $who। अगले सत्र से पहले कृपया आँखों को थोड़ा विश्राम दीजिए।"
                else -> "Nabbe minute ka kendrit adhyayan, $who. Agle satra se pehle kripya aankhon ko thoda vishraam dijiye."
            }
            mins >= 60 -> when (lang) {
                "english" -> "One hour completed, $who. Consistent effort brings steady progress — please keep going."
                "hindi" -> "एक घंटा पूर्ण हुआ, $who। निरंतर प्रयास से स्थिर प्रगति होती है — कृपया आगे बढ़ते रहिए।"
                else -> "Ek ghanta poorn hua, $who. Nirantar prayaas se sthir pragati hoti hai — kripya aage badhte rahiye."
            }
            mins >= 45 -> when (lang) {
                "english" -> "Forty-five minutes completed, $who. Please continue with one topic at a time."
                "hindi" -> "पैंतालीस मिनट पूर्ण हुए, $who। कृपया एक समय में एक विषय पर ध्यान दीजिए।"
                else -> "Paintaalees minute poorn hue, $who. Kripya ek samay me ek vishay par dhyaan dijiye."
            }
            mins >= 30 -> when (lang) {
                "english" -> "Half an hour completed, $who. Regular practice is the foundation of strong results."
                "hindi" -> "आधा घंटा पूर्ण हुआ, $who। नियमित अभ्यास ही अच्छे परिणामों का आधार है।"
                else -> "Aadha ghanta poorn hua, $who. Niyamit abhyaas hi achhe parinaamon ka aadhaar hai."
            }
            mins >= 15 -> when (lang) {
                "english" -> "Fifteen minutes completed, $who. Small daily steps lead to lasting progress."
                "hindi" -> "पंद्रह मिनट पूर्ण हुए, $who। रोज़ के छोटे कदम स्थायी प्रगति की ओर ले जाते हैं।"
                else -> "Pandrah minute poorn hue, $who. Roz ke chhote kadam sthaayi pragati ki ore le jaate hain."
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
                "morning" -> "Good morning, $who. Welcome to DhiTekhne. Please begin with today's first task."
                "afternoon" -> "Good afternoon, $who. Welcome to DhiTekhne. One focused step now will make the day productive."
                "evening" -> "Good evening, $who. Welcome to DhiTekhne. Let us use this evening productively."
                else -> "Good evening, $who. Please complete one small task and then take adequate rest."
            }
            "hindi" -> when (part) {
                "morning" -> "सुप्रभात, $who। DhiTekhne में आपका स्वागत है। कृपया आज के पहले कार्य से शुरुआत कीजिए।"
                "afternoon" -> "शुभ दोपहर, $who। DhiTekhne में आपका स्वागत है। अभी एक केंद्रित कदम दिन को उत्पादक बनाएगा।"
                "evening" -> "शुभ संध्या, $who। DhiTekhne में आपका स्वागत है। आइए, इस संध्या का सदुपयोग करें।"
                else -> "शुभ संध्या, $who। कृपया एक छोटा कार्य पूर्ण करके पर्याप्त विश्राम कीजिए।"
            }
            else -> when (part) {
                "morning" -> "Good morning, $who. DhiTekhne me aapka swagat hai. Kripya aaj ke pehle kaam se shuruaat kijiye."
                "afternoon" -> "Good afternoon, $who. DhiTekhne me aapka swagat hai. Abhi ek kendrit kadam din ko upyogi banaega."
                "evening" -> "Good evening, $who. DhiTekhne me aapka swagat hai. Aaiye, is shaam ka sadupyog karein."
                else -> "Good evening, $who. Kripya ek chhota kaam poorn karke paryaapt vishraam kijiye."
            }
        }
    }
}
