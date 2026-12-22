package com.example.data.catalog

/**
 * Premium notes: apne shabdon me likhe genuine revision notes.
 * Premium (₹199) = chuni engineering field ke notes.
 * Pro (₹499) = Premium sab + Banking notes.
 * Pehla point sab ke liye sample hai, baaki plan se khulta hai.
 */
data class FieldNotes(val field: String, val emoji: String, val points: List<String>)

object NotesCatalog {
    val engineering: List<FieldNotes> = listOf(
        FieldNotes("CSE / IT", "💻", listOf(
            "DSA: array/string ke baad hashmap, two-pointer aur sliding window sabse zyada kaam aate hain.",
            "OS: process vs thread — thread halka hai, memory share karta hai; deadlock ki 4 shartein yaad rakho.",
            "DBMS: normalization dohra data hatata hai; index khoj tez karta hai par likhna dheema.",
            "Network: TCP bharosemand (order + dobara bhejna), UDP tez par guarantee nahi.")),
        FieldNotes("AIML / AIFS", "🤖", listOf(
            "ML ki neev: data saaf karo, train/test alag rakho, phir hi model par bharosa karo.",
            "Overfitting matlab model ratta mar raha hai — naya data aate hi gir jata hai.",
            "Precision vs recall: galat alarm mehenga ho to precision, chook mehenga ho to recall.",
            "Neural network data se pattern seekhta hai, sach ki guarantee nahi deta.")),
        FieldNotes("ECE", "📡", listOf(
            "Digital: Boolean algebra aur K-map se circuit chhota aur sasta banta hai.",
            "Signal: sampling theorem — signal ki sabse zyada frequency se kam se kam dugni raftaar se sample lo.",
            "Microcontroller me interrupt matlab kaam rok kar zaroori kaam pehle karna.",
            "Op-amp ke do golden rule: input current lagbhag zero, negative feedback me dono input barabar.")),
        FieldNotes("Electrical", "⚡", listOf(
            "Kirchhoff: node par current ka yog zero (KCL), band loop me voltage ka yog zero (KVL).",
            "Transformer sirf AC par chalta hai kyunki badalta magnetic field chahiye.",
            "Power factor sudharne se wahi kaam kam current me hota hai — bijli bachat.",
            "Earthing suraksha hai: galti wala current zameen me jaye, insaan me nahi.")),
        FieldNotes("Mechanical", "⚙️", listOf(
            "Thermodynamics: urja banti-bigadti nahi, sirf roop badalti hai (pehla niyam).",
            "Stress = bal/kshetra; strain = lambai me badlav/asli lambai.",
            "Bearing ghisav kam karta hai, lubrication uski umar badhati hai.",
            "CAD model ke baad tolerance likhna lazmi hai, warna part fit nahi hoga.")),
        FieldNotes("Civil", "🏗️", listOf(
            "Concrete dabav (compression) me majboot, khinchav (tension) me kamzor — isiliye sariya (steel) lagta hai.",
            "Curing se concrete ki taakat banti hai; paani jaldi sookha to darar padti hai.",
            "Surveying me pehle benchmark pakka karo, phir naap shuru karo.",
            "Site safety: helmet, harness aur kinare ki railing kabhi optional nahi.")),
        FieldNotes("Data Science", "📊", listOf(
            "Pehle data samjho (missing, outlier), phir graph, phir model — ulta kram galti deta hai.",
            "Mean outlier se hil jata hai, median zyada sthir rehta hai.",
            "Correlation matlab saath-saath badlav, wajah hona zaroori nahi.",
            "SQL me JOIN se pehle socho: kaunsi table ki har row chahiye ya sirf milti hui."))
    )

    val banking: FieldNotes = FieldNotes("Banking", "🏦", listOf(
        "RBI Bharat ka kendriya bank hai — mudra neeti, banko ki dekh-rekh aur note jaari karna uska kaam hai.",
        "CRR/SLR woh hissa hai jo bank ko suraksha ke liye rakhna padta hai; sahi dar RBI ki official site se pakki karo.",
        "NEFT batch me, RTGS badi rakam turant, IMPS/UPI chhoti rakam 24x7 — teeno ka kaam alag hai.",
        "KYC matlab graahak ki pehchan pakki karna — bina iske khata nahi khulta.",
        "NPA woh karz hai jiska byaj/mool lambe samay se nahi aaya; bank ke liye ye khatre ka sanket hai.",
        "IBPS/SBI/RBI bharti sirf official notification se — form aur fees wahi se pakki karo, kisi ko naukri ke naam par paisa mat do."))
}
