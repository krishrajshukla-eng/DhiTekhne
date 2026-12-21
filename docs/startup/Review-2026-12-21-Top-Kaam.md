# Bahari review (2026-12-21) — top kaam aur unki sachhai

Review ne rating badhai (student project 8/10, startup MVP 5.5/10,
hackathon 5.5–6/10) aur 5 top kaam diye. Har kaam par kya hua, kya
baki hai — bina badha-chadha kar.

## 1. Demo video aur screenshot README me

- README me "Demo (90 second me khud jaancho)" hissa joda: asal live
  product par 5 kadam, jinhe koi bhi khud jaanch sakta hai.
- Share/OG image lagayi aur saaf likha ki ye screenshot **nahi** hai.
- Asal phone screenshot aur 90-second video abhi baki hain — ve asal
  device par liye jayenge. Taiyaar ki hui tasveer ko screenshot kehna
  jhooth hota, isliye nahi lagayi.

## 2. Asal student feedback (20–30)

- **Abhi nahi hua.** Isliye README me koi user ginati, rating ya
  testimonial nahi likha gaya.
- Tareeka tay hai: 20–30 asal students ko web/app do, teen kaam karwao
  (login, ek Practice sawal, Wanda se ek sawal), kahan atke wo likho,
  anumati se hi naam/rating chhapo. Aankda tabhi likha jayega jab asal
  me hoga.

## 3. Asal browser E2E test

- `tests/e2e/dhitekhne.spec.mjs` (Playwright): welcome captcha paar
  karke 8 section, online band karke Wanda ka GATE jawab, DSA progress
  ka localStorage save — bahari network rok kar.
- Chalana: `npm install --save-dev @playwright/test`,
  `npx playwright install chromium`, `npm run test:e2e`.
- Saath me `scripts/http-e2e.mjs` har `npm test` me chalta hai: docs/
  ko asal HTTP server par chalakar page/login/asset asal request se
  jaanchta hai. Ye browser E2E nahi hai, ye baat file me saaf likhi hai.
- Imaandari: Playwright wala test is baar ke mahaul me browser na hone
  se yahan nahi chalaya gaya; pehli baar chalakar jo mile, wahi sach
  mana jayega.

## 4. AI interview scorer ki jaanch

Do hisse hain, dono alag sachhai ke saath:

### 4a. Band ki ekroopata (ho gaya, test ke saath)

AI kabhi score 30 par verdict "CAPABLE" de sakta tha aur app use maan
leta tha. Ab `InterviewVerdictPolicy` score ke band (75/50) ko hi sach
manta hai, web/app save par bhi. `InterviewVerdictPolicyTest` me 20
sample hain — sahi band, ulta verdict, khali/anjaan verdict, seema se
bahar score.

### 4b. Number kitna sahi hai (eval baki hai)

Neeche 20 sample jawab hain, har ek ke saath insaan ki ummeed wala band.
Eval ka tareeka: app ke Interview Lab me har jawab chalao, AI ka score
aur band is table me bharo, phir ginno kitne band ummeed se mile.
**Jab tak ye na ho, scorer ko "jaancha hua" nahi kaha jayega** — ye
abhyas ka sadhan hai, bharti ka faisla nahi.

| # | Sawal | Jawab (sankshep) | Ummeed band | AI score | AI band |
|---|---|---|---|---|---|
| 1 | HashMap kaise kaam karta hai? | Hash code, bucket, collision par chain/tree, load factor par resize — poora sahi | CAPABLE | | |
| 2 | SQL join samjhao | Inner/left join sahi, ek udaharan ke saath | CAPABLE | | |
| 3 | Overfitting kya hai? | Train par achha test par bura, karan aur upaay (regularization, cross-validation) sahi | CAPABLE | | |
| 4 | REST API design karo | Resource, method, status code, pagination — vyavasthit | CAPABLE | | |
| 5 | Binary search ki complexity | O(log n), karan ke saath | CAPABLE | | |
| 6 | Deadlock kya hai? | Paribhasha sahi, shartein aadhi | DEVELOPING | | |
| 7 | Pandas me missing value | dropna/fillna bataya, kab kaun sa — ye nahi | DEVELOPING | | |
| 8 | TCP vs UDP | Antar sahi, udaharan kamzor | DEVELOPING | | |
| 9 | Normalization | 1NF/2NF sahi, 3NF me uljhan | DEVELOPING | | |
| 10 | Git merge vs rebase | Antar mota-mota sahi, jokhim nahi bataya | DEVELOPING | | |
| 11 | Recursion samjhao | "Function khud ko bulata hai" — base case gayab | NEEDS_PRACTICE | | |
| 12 | Index kyun lagate hain? | "Tez hota hai" — kaise, ye nahi | NEEDS_PRACTICE | | |
| 13 | Bias-variance | Naam suna hai, samjha nahi paya | NEEDS_PRACTICE | | |
| 14 | Process vs thread | Dono ko ek hi bata diya | NEEDS_PRACTICE | | |
| 15 | HTTP status code | 200/404 sahi, baaki galat | NEEDS_PRACTICE | | |
| 16 | Sorting algorithm chuno | Bubble sort har jagah — karan nahi | NEEDS_PRACTICE | | |
| 17 | Database transaction | ACID ke naam sahi, arth aadha | DEVELOPING | | |
| 18 | Cache kahan lagao ge? | Sthan sahi chuna, invalidation par chup | DEVELOPING | | |
| 19 | Model deploy kaise karoge? | API, monitoring, rollback — kram sahi | CAPABLE | | |
| 20 | Apna project samjhao | Samasya, apna yogdan, parinaam — saaf | CAPABLE | | |

## 5. "LeetCode/GFG se alag kyun" — ek slide ka jawab

README me sachha jawab joda hai. Saar: hum unse bade nahi hain aur
unki jagah ka daava nahi karte; alag baat ek juda hua raasta hai
(skill jaanch → seekhne ka raasta → asal kaam → pragati → portfolio
saboot), apni bhasha (English/Hinglish/भाषा), aur GATE + career +
hackathon ek khaate me — imaandaar ginati ke saath.

## Purana naam (DataForge) — kya bacha hai

User ko dikhne wala purana naam kahin nahi bacha: README, website,
login page, APK naam (DhiTekhne-Android.apk) sab naya hai. Jo bacha
hai wo andar ka hai aur jaan-bujh kar rakha hai, kyunki badalne se
purane user ka data tootega:

- Android package id `com.aistudio.dataforge.qrxmvd` (update ki
  nirantarta; Play Store listing se pehle faisla hoga).
- Browser/app me save progress ki purani keys
  (`dataforge.dsa.progress.v1` aadi) — badli to purana progress gayab.
- Code ke andar ke class/file naam (DataForgeAiService aadi) aur
  drawable file naam — user ko nahi dikhte.

## Wanda online girne par

- Web: online AI fail/der/kata jawab de to `wandaSafeFallback` pakka
  local jawab deta hai; wo bhi fail ho to kaam ka seedha jawab.
  "Online AI uplabdh nahi" wala sandesh nahi aata. E2E test online
  band karke yahi jaanchta hai.
- App: Wanda ka local gyaan pehle se hai aur test ke saath hai
  (`WandaLocalKnowledgeTest`).
- Seema sachhai se: muft community endpoint kabhi bhi band/slow ho
  sakte hain; isiliye demo ke mukhya sawal (GATE, Python) local jawab
  se chalte hain.
