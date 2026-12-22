package com.example.data.catalog

/** Har engineering branch ke liye career approach — original, genuine guidance. */
data class BranchCareer(
    val id: String, val branch: String, val emoji: String,
    val roles: String, val skills: String, val approach: List<String>
)

object BranchCareerCatalog {
    val branches: List<BranchCareer> = listOf(
        BranchCareer("cse", "Computer Science (CSE/IT)", "💻",
            "Software Engineer, Data Scientist, Product Engineer",
            "DSA, ek language gehri, SQL, Git, system design ki neev",
            listOf("Pehle DSA + ek language pakki karo", "2 asal project banao aur GitHub par rakho", "Internship/freelance se saboot jama karo", "Interview ke liye system design + HR taiyaari")),
        BranchCareer("aiml", "AIML (AI & Machine Learning)", "🤖",
            "ML Engineer, AI Engineer, Data Scientist",
            "Python, statistics, ML/DL, SQL, model deployment",
            listOf("Python + maths/statistics ki neev pakki karo", "Asal data par ML project banao, sirf notebook nahi", "Model ko app/API me deploy karke dikhao", "DSA + system design bhi saath rakho, interview wahi se aata hai")),
        BranchCareer("aifs", "AIFS", "🧠",
            "AI Engineer, ML Engineer, Software Engineer (AI)",
            "Python, ML ki neev, data handling, ek framework gehrai se",
            listOf("CSE ki neev (DSA, OS, DBMS) kamzor mat chhodo", "AI/ML ke 2 asal project portfolio me rakho", "Apne college ke AIFS syllabus ke hisaab se skill chuno", "Internship/hackathon se saboot jama karo")),
        BranchCareer("ece", "Electronics (ECE)", "📡",
            "Embedded Engineer, VLSI Engineer, IoT Engineer",
            "Digital electronics, C, microcontrollers, signals",
            listOf("Circuit + digital ki neev pakki karo", "Arduino/ESP32 par 2 hardware project banao", "Embedded C aur RTOS seekho", "Core companies + GATE dono ka raasta khula rakho")),
        BranchCareer("ee", "Electrical (EE)", "⚡",
            "Power Engineer, Control Engineer, EV Engineer",
            "Machines, power systems, control, MATLAB",
            listOf("Machines aur power system gehrai se padho", "EV/renewable ka ek project karo", "PSU/GATE aur private core dono ki taiyaari", "Safety aur standards ki samajh banao")),
        BranchCareer("mech", "Mechanical", "⚙️",
            "Design Engineer, Manufacturing, Robotics",
            "Thermodynamics, CAD (SolidWorks), manufacturing",
            listOf("CAD me maharat lao, portfolio banao", "Workshop/internship ka asal anubhav lo", "Robotics/EV ki taraf ek skill jodo", "GATE/PSU ka option bhi rakho")),
        BranchCareer("civil", "Civil", "🏗️",
            "Site Engineer, Structural Engineer, Govt Engineer",
            "Structures, AutoCAD, estimation, surveying",
            listOf("Site par asal kaam samjho, sirf theory nahi", "AutoCAD + estimation pakka karo", "SSC JE/GATE ki taiyaari saath rakho", "Safety aur quality par kabhi samjhota nahi")),
        BranchCareer("ds", "Data Science / AI", "📊",
            "Data Scientist, ML Engineer, Data Analyst",
            "Python, SQL, statistics, ML, dashboard",
            listOf("Python + SQL + statistics ki neev", "Asal data par 3 project, graph ke saath", "ML model ko deploy karke dikhao", "Business samajh ke saath jawab do")),
        BranchCareer("chem", "Chemical", "🧪",
            "Process Engineer, Plant Engineer, Safety Engineer",
            "Mass/heat transfer, process control, safety",
            listOf("Process ki neev aur safety pehle", "Plant internship ka anubhav lo", "Simulation tool (Aspen) seekho", "PSU/GATE ka raasta khula rakho")),
        BranchCareer("banking", "Banking & Govt Exams", "🏦",
            "Bank PO/Clerk, RBI Assistant, SSC, Income Tax Inspector (SSC CGL se)",
            "Quant, reasoning, English, banking awareness, computer",
            listOf("Official source hi dekho: IBPS, SBI Careers, RBI, SSC, UPSC — form sirf wahi se bharo",
                "Roz quant + reasoning speed practice, hafte me 2 mock test",
                "Banking awareness: RBI, budget, sarkari yojana ki asal jaankari",
                "Interview/HR ke liye apni kahani aur banking ki samajh taiyaar rakho",
                "Kisi ko naukri ke naam par paisa kabhi mat do — sarkari bharti me aisa nahi hota")),
        BranchCareer("biotech", "Biotechnology", "🧬",
            "Research Associate, Bioinformatician, QA",
            "Molecular biology, bioinformatics, lab skills",
            listOf("Lab skills haath se seekho", "Bioinformatics (Python) jodo", "Research paper padhna aadat banao", "Higher study ka plan pehle se rakho"))
    )
}
