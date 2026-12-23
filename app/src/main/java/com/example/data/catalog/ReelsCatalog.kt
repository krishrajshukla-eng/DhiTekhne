package com.example.data.catalog

/**
 * 30-second Reels: original likhi hui chhoti jaankari.
 * Koi copy kiya video/gaana nahi — har reel apne shabdon me hai.
 */
data class ReelCard(
    val id: String, val category: String, val emoji: String,
    val title: String, val body: String, val question: String, val answer: String,
    // Asal app video bane to uska link yahan aayega; khaali ho to
    // animated videography scene chalti hai — dead button kabhi nahi.
    val videoUrl: String = "",
    // App ke andar bundle video (assets/reels/*.b64) — bina internet
    // ke bhi chalti hai, koi dead link nahi.
    val videoAsset: String = "",
    // Tricky MCQ: options khaali ho to jawab reveal wala card,
    // options ho to tap karke turant sahi/galat + wajah dikhti hai.
    val options: List<String> = emptyList(),
    val correctOption: Int = -1
)

object ReelsCatalog {
    val reels: List<ReelCard> = listOf(
        ReelCard("r0", "DT Slogan Song", "🎵", BrandSlogans.songTitle,
            BrandSlogans.songLines.joinToString("\n"),
            "DT ka matlab kya hai?", "Dhi (buddhi) + Techne (kaushal) — buddhi aur kaushal se apna raasta khud banao."),
        ReelCard("v1", "DhiTekhne Video", "🎬", "DhiTekhne Intro — Hindi",
            "Hamari apni pehli video: DhiTekhne kya hai aur student ke liye kyun banaya gaya hai.",
            "Video dekh kar ek cheez chuno jo aaj explore karoge.", "Learn, Practice ya Career — ek section kholo aur shuru karo.",
            videoAsset = "reels/intro-hindi.b64"),
        ReelCard("v2", "DhiTekhne Video", "🎬", "DhiTekhne Intro — English",
            "Hamari apni pehli video ka English roop: DhiTekhne kya hai aur student ke liye kyun banaya gaya hai.",
            "Video dekh kar ek cheez chuno jo aaj explore karoge.", "Learn, Practice ya Career — ek section kholo aur shuru karo.",
            videoAsset = "reels/intro-english.b64"),
        ReelCard("v3", "DhiTekhne Video", "🎬", "Naam ki kahani — Hindi",
            "DhiTekhne naam ki kahani: Dhi, Techne, Marg, Kaizen aur Lumiere — paanch bhashaon ka sangam.",
            "Dhi ka matlab kya hai?", "Dhi matlab buddhi — buddhi aur kaushal se apna raasta khud banao.",
            videoAsset = "reels/namestory-hindi.b64"),
        ReelCard("v4", "DhiTekhne Video", "🎬", "Naam ki kahani — English",
            "DhiTekhne naam ki kahani ka English roop: Dhi, Techne, Marg, Kaizen aur Lumiere.",
            "Dhi ka matlab kya hai?", "Dhi matlab buddhi — buddhi aur kaushal se apna raasta khud banao.",
            videoAsset = "reels/namestory-english.b64"),
        ReelCard("r1", "Motivational", "🔥", "Roz 1% sudhaar",
            "Roz sirf 1% behtar bano to saal bhar me lagbhag 37 guna behtar ho jaoge. Bada badlav chhote roz ke kadam se aata hai.",
            "Aaj ka tumhara 1% kadam kya hai?", "Jo bhi chuna, use aaj hi 25 minute karo."),
        ReelCard("r2", "Informative", "💡", "Internet kaise chalta hai?",
            "Tumhara phone pehle paas ke tower se, phir fiber cable se duniya bhar ke server se judta hai. Samundar ke neeche bhi cable bichhi hain.",
            "Data sabse tez kis se jata hai — hawa ya fiber?", "Fiber, kyunki roshni ki raftaar se signal jata hai."),
        ReelCard("r3", "Industrial", "🏭", "Factory me quality kaise banti hai?",
            "Achhi factory me har step par jaanch hoti hai, aakhir me nahi. Galti jahan bane, wahi pakdo — yahi industrial quality ka raaz hai.",
            "Galti aakhir me pakadne se kya nuksan?", "Poora batch kharab aur samay barbaad."),
        ReelCard("r4", "GK", "🌍", "Bharat ka sabse lamba bandh",
            "Hirakud bandh Odisha me Mahanadi par hai aur duniya ke sabse lambe mitti ke bandhon me se ek hai.",
            "Hirakud kis nadi par hai?", "Mahanadi par.", options = listOf("Ganga", "Mahanadi", "Godavari", "Narmada"), correctOption = 1),
        ReelCard("r5", "UPSC", "🏛️", "Samvidhan ki aatma",
            "Prastavna (Preamble) samvidhan ki aatma kahlati hai — nyay, swatantrata, samanta aur bandhuta iske chaar stambh hain.",
            "Prastavna me 'samajwadi' shabd kab juda?", "1976 ke 42ve sanshodhan se.", options = listOf("1950", "1969", "1976", "1985"), correctOption = 2),
        ReelCard("r6", "SSC", "📝", "SSC ki taiyaari ka sach",
            "SSC me speed hi jeet hai. Roz 50 sawal samay bandh kar lagao, galtiyon ki copy banao aur wahi dohrao.",
            "SSC me sabse zyada number kahan se aate hain?", "Maths aur Reasoning ki practice se."),
        ReelCard("r7", "Tricky Question", "🧩", "Tricky sawal",
            "Ek train 60 km/h se ja rahi hai. 1 km lambi surang ko paar karne me kitna samay lagega, agar train ki lambai bhi 1 km hai?",
            "Jawab socho…", "2 km doori, 60 km/h par 2 minute.", options = listOf("1 minute", "2 minute", "3 minute", "30 second"), correctOption = 1),
        ReelCard("r8", "Incident", "⚠️", "Ek asal ghatna se seekh",
            "1984 ki Bhopal gas trasadi ne sikhaya ki industrial safety me laparwahi kitni bhari padti hai. Isiliye har plant me safety pehle hoti hai.",
            "Safety ka pehla niyam kya hai?", "Khatra dikhe to kaam roko, pehle jaanch karo."),
        ReelCard("r9", "Informative", "🤖", "AI asal me kya karta hai?",
            "AI jaadu nahi hai — woh purane data se pattern seekhta hai aur naye sawal par sabse sambhav jawab deta hai.",
            "AI galat jawab kyun de sakta hai?", "Kyunki woh pattern se andaza lagata hai, sach jaanchna tumhara kaam hai."),
        ReelCard("r10", "Motivational", "🌱", "Asafalta matlab rukna nahi",
            "Har bade engineer ke peeche kai asafal koshishein hain. Galti ko note karo, wajah samjho, phir dobara koshish karo.",
            "Aaj ki galti se kya seekha?", "Use likh lo — wahi tumhari asal pragati hai."),
        ReelCard("r11", "GK", "🚀", "Chandrayaan-3 ki jeet",
            "2023 me Bharat Chand ke dakshin dhruv ke paas utarne wala pehla desh bana. Ye ISRO ke saalon ki mehnat ka natija tha.",
            "Chandrayaan-3 kab utra tha?", "23 August 2023 ko.", options = listOf("14 July 2023", "23 August 2023", "2 September 2023", "15 August 2023"), correctOption = 1),
        ReelCard("r12", "Tricky Question", "🔢", "Number ka khel",
            "2, 6, 12, 20, 30… aage kya? Antar dekho: 4, 6, 8, 10… har baar 2 badh raha hai.",
            "Agla number?", "42 (30 + 12).", options = listOf("36", "40", "42", "44"), correctOption = 2),
        ReelCard("r13", "Informative", "🛰️", "GPS jagah kaise jaanta hai?",
            "Phone upar ghoomte satellites se signal leta hai. Teen-chaar signal ke samay se hisaab lagakar woh tumhari jagah nikaal leta hai.",
            "GPS ke liye kam se kam kitne satellite signal chahiye?", "Jagah ke liye 3, unchai aur sahi samay ke saath 4."),
        ReelCard("r14", "SSC", "🧮", "Percentage ki chaal",
            "20% of 50 mushkil lage to ulta karo: 50% of 20 = 10. Percentage me dono taraf se jawab ek hi aata hai — SSC me samay bachega.",
            "8% of 25 kitna hoga?", "25% of 8 = 2.", options = listOf("1", "2", "4", "0.2"), correctOption = 1),
        ReelCard("r15", "UPSC", "⚖️", "Article 21 kya kehta hai?",
            "Samvidhan ka Article 21 har vyakti ko jeevan aur vyaktigat swatantrata ka adhikar deta hai — kanoon ki prakriya ke bina ye chheena nahi ja sakta.",
            "Article 21 kis adhikar se juda hai?", "Jeevan aur vyaktigat swatantrata se."),
        ReelCard("r16", "Interview", "🎤", "Interview me STAR tareeka",
            "Jawab ko chaar hisso me rakho: Situation, Task, Action, Result. Chhoti asal kahani, saaf natija — HR ko yahi pasand aata hai.",
            "STAR me A ka matlab kya hai?", "Action — tumne asal me kiya kya."),
        ReelCard("t1", "Tricky Question", "🧠", "Binary ki chaal",
            "Computer me 1010 binary ka matlab 10 hota hai. Har jagah ka vajan dugna hota hai: 8 + 0 + 2 + 0.",
            "1101 binary = decimal me kitna?", "8 + 4 + 0 + 1 = 13.",
            options = listOf("11", "12", "13", "15"), correctOption = 2),
        ReelCard("t2", "Tricky Question", "⚡", "Bijli ka hisaab",
            "Power = Voltage × Current. 12 volt par 2 ampere chale to 24 watt banta hai.",
            "230 volt par 5 ampere ka heater kitne watt ka hai?", "230 × 5 = 1150 watt.",
            options = listOf("235 watt", "460 watt", "1150 watt", "2300 watt"), correctOption = 2),
        ReelCard("t3", "Tricky Question", "🏗️", "Load ka raaz",
            "Pull (bridge) par load ek jagah nahi rukta — woh khambhon tak bant jata hai, isiliye aakaar se zyada raasta (load path) mahatvapurn hai.",
            "Ek hi kul vajan ho to zyada khambhe kyun behtar hain?", "Load bant jata hai, har khambhe par zor kam padta hai.",
            options = listOf("Dikhne me achha lagta hai", "Load bant jata hai", "Samagri sasti padti hai", "Hawa ruk jati hai"), correctOption = 1),
        ReelCard("t4", "Tricky Question", "💻", "Loop ki gin-ti",
            "Code me loop kitni baar chala, yahi aksar output ki chaabi hoti hai. Shuruaat aur shart dono gin-na padta hai.",
            "i = 1 se shuru, i <= 10, har baar i = i + 2 — loop kitni baar chalega?", "1, 3, 5, 7, 9 — kul 5 baar.",
            options = listOf("4 baar", "5 baar", "6 baar", "10 baar"), correctOption = 1)
    )

    // Saari reels post karke rakhi hain — schedule user ko nahi
    // dikhta, jo post hai woh seedha dikhta hai (2026-12-23).
}
