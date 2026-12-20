# Claude review ki jaanch — 2026-12-21

Bahari review ke har daave ko latest `main` (v2.0.5) se jaancha gaya. Jo sahi
tha wo sudhara, jo purana/galat tha wo saaf likha hai. Koi daava bina saboot
ke nahi hai.

## Daava-dar-daava faisla

| Review ka daava | Asal haalat | Faisla |
| :--- | :--- | :--- |
| `firestore.rules` repo me nahi hai (High) | File maujood hai (~38 KB), default-deny + per-user ownership + field allowlist ke saath | Galat daava — kuch karna nahi, bas owner ko nayi rules Firebase console me publish karni hain |
| Web build/test pipeline nahi, package.json nahi (High) | `scripts/check-web.mjs` tha, root package.json nahi tha | Sahi — root `package.json` + `scripts/smoke-web.mjs` joda, `npm test` ek command me syntax + static + smoke jaanch |
| Client-side captcha kamzor hai (Medium) | Sahi — sum sirf casual bot rokta hai | Sachhai `SECURITY.md` me saaf likhi; asal suraksha Firestore rules hai. App Check tabhi lagega jab owner Firebase console me provider register kare, pehle monitor mode me |
| Offline daava bina service worker (Medium) | Sahi — progress `localStorage` me hai, service worker/manifest nahi hai | Seema `SECURITY.md` me saaf likhi. Service worker + manifest agla kadam hai, bina registration ke dead file nahi jodi |
| LIVE badge chamakta hai, WCAG 2.2.2 (Low–Medium) | Badge ka bindu 1.6s me chamakta hai; `prefers-reduced-motion` par band ho jata hai | Aadha sahi — reduced-motion pehle se hai. Chamak poori band karna `docs/app.css` ki ek line ka badlav hai, agle web badlav ke saath hoga |
| Test coverage minimal, sirf example test (Low–Medium) | Android me 14 unit-test file hain (premium, payment, XP, Wanda, catalog, hackathon path…) | Purana daava — web smoke jaanch jod kar web taraf bhi buniyaad bani. UI/E2E test abhi bhi baki hai, ye sach hai |
| SECURITY/CONTRIBUTING nahi hai | Dono maujood the, par SECURITY me purana version aur App Check ka zyada daava tha | Dono sudhare — sachha App Check/captcha/offline/payment varnan, repo layout aur local chalane ka raasta |
| Feature counts uljhe hain (100 DSA vs 124) | Dono alag ginati hain: DSA tracker 100 problem, practice kul 124 (coding 50 + GATE 50 + quiz 24), AI Helper 91 tool ki guide (chalne wale agent nahi) | Yahan saaf likha; UI me AI Helper wali sachhai pehle se dikhti hai |
| Commented-out dependencies | `app/build.gradle.kts` me camera/accompanist commented hain, wajah likhi hai | Chhota saaf-safai ka kaam, agle Android badlav ke saath |

## Architecture (ek nazar me)

```
Student ── Website (docs/, static) ──┐
                                     ├── Firebase Auth + Firestore (rules: default-deny)
Student ── Android app (Compose) ────┘        │
Wanda ──── Firebase AI / free endpoint ───────┘  (offline fallback hamesha)
Premium ── Manual UPI + owner approval (gateway webhook baki)
```

## Known limitations (sachhai)

- App Check enforced nahi hai; Play Integrity Play Store ke baad.
- Captcha client-side hai; asal suraksha rules hai.
- Website offline-app nahi hai; progress browser me save hota hai, login/news/AI ko internet chahiye.
- AI jawab free endpoint par nirbhar hai; vyast ho to offline jawab milta hai.
- Payment manual hai; transaction ID payment ka saboot nahi hai.
- Badi file abhi bhi hain: `docs/app.js` ~700 KB, `MainActivity.kt` ~100 KB.
- Asal student testing aur phone par poora login test abhi baki hai.

## Priority checklist (effort / risk)

| Kaam | Effort | Risk |
| :--- | :--- | :--- |
| Owner: Firebase authorized domain + rules publish | S | Login/premium atka hai iske bina |
| LIVE chamak band (app.css ek line) | S | Kam |
| Service worker + manifest (registration ke saath) | M | Cache purana version dikha sakta hai — versioned cache zaroori |
| Web CI workflow (docs badlav par npm test) | S | Workflow file permission owner/browser se |
| app.js module me todna | L | Regression — har kadam par smoke jaanch |
| Android UI/E2E test | M | Samay |
| App Check monitor → enforce | M | Galat rollout = asal user band |
| Razorpay + signed webhook | M | Paisa — owner approval zaroori |

## Minimum viable improvement (sabse zyada asar wale 5)

1. Firebase domain + rules publish (owner ka 10-minute kaam, login/premium khulega).
2. `npm test` har web badlav se pehle — ab ek command hai.
3. LIVE chamak band + service worker registration ke saath.
4. 20 asal student se test aur unki raay kagaz par.
5. App Check monitor mode, phir enforce.
