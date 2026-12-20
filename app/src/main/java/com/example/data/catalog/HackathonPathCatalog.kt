package com.example.data.catalog

/** Hackathon raaste ka ek kadam. id sthir hai — pragati isi se save hoti hai. */
data class HackathonStep(val id: String, val title: String)

/** Ek charan: jaanch, seekhna, asal kaam, pragati, portfolio saboot. */
data class HackathonStage(val title: String, val steps: List<HackathonStep>)

/**
 * Skill se Engineering tak ka saaf raasta (2026-12-21).
 * Pragati user ke asal tick se gini jati hai — koi nakli aankda,
 * streak ya jeet ka daava yahan nahi hai.
 */
object HackathonPathCatalog {
    val stages: List<HackathonStage> = listOf(
        HackathonStage("1. Jaanch — main kahan khada hu", listOf(
            HackathonStep("assess-skill", "Apni asal skill sach me likho — jo aata hai wahi"),
            HackathonStep("assess-test", "Ek chhota practice test karke kamzori dekho"),
            HackathonStep("assess-role", "Team me meri bhumika tay karo"),
        )), 
        HackathonStage("2. Seekhne ka raasta", listOf(
            HackathonStep("learn-track", "Ek hi track chuno, sab ek saath nahi"),
            HackathonStep("learn-daily", "Roz ka chhota lakshya pakka karo"),
            HackathonStep("learn-official", "Official docs ya course se seekho, link jaancho"),
        )), 
        HackathonStage("3. Asal kaam — chalta demo", listOf(
            HackathonStep("build-demo", "Chhota lekin chalta hua demo banao"),
            HackathonStep("build-user", "Asal user ki ek dikkat par kaam karo"),
            HackathonStep("build-save", "Har din chalta version save karo (commit)"),
        )), 
        HackathonStage("4. Pragati — demo taiyaar", listOf(
            HackathonStep("prog-rehearse", "2 minute demo ki rehearsal karo"),
            HackathonStep("prog-errors", "Galti aur sudhaar likh kar rakho"),
            HackathonStep("prog-questions", "Judge ke sawal ki taiyaari karo"),
        )), 
        HackathonStage("5. Portfolio saboot", listOf(
            HackathonStep("proof-github", "GitHub par code aur saaf README rakho"),
            HackathonStep("proof-demo", "Demo ka link ya video jodo"),
            HackathonStep("proof-learned", "Kya seekha saaf likho — nakli daava nahi"),
        )), 
    )

    val totalSteps: Int get() = stages.sumOf { it.steps.size }
    val allStepIds: List<String> get() = stages.flatMap { stage -> stage.steps.map { it.id } }

    /** Munafe ki sachhai — aamdani ka raasta, guarantee kabhi nahi. */
    val profitNotes: List<String> = listOf(
        "Inaam (prize): kuch hackathon me inaam hota hai, rakam aur niyam har baar alag — official page par jaancho, jeet pakki kabhi nahi hoti.",
        "Graahak: demo asal dikkat suljhaye to wahi product ban sakta hai — pehle ek asal user, phir keemat ki baat. Bina graahak ke aamdani nahi.",
        "Kaam aur naukri: portfolio saboot se freelance kaam ya internship mil sakta hai — milna pakka nahi, lekin chalta demo kagaz se zyada bolta hai.",
        "Kharch bhi gino: yatra, khana, internet, domain/hosting — munafa wahi jo kharch ke baad bache. Muft sadhan pehle, paisa tab jab graahak ho.",
        "Niyam jaancho: inaam ya aamdani par tax aur college/company ke niyam lag sakte hain — badi rakam se pehle kisi jaankar se poochho. Kisi ko job ya inaam ke naam par paisa mat do.",
    )
}
