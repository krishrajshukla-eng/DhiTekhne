# DhiTekhne — Startup Readiness (sachhi sthiti)

Ye kagaz 2026-12-21 ke bahari review (student project 8/10, startup product
6.5/10) ke baad banaya gaya hai. Maksad: jo sudhaar code se mumkin hai wo
karna, aur jo nahi hai use saaf likhna — jhootha "production-ready" daava
kabhi nahi.

## 2026-12-21 ko kiya gaya (v2.0.5)

1. **Web badi file todi**: `docs/index.html` ~931 KB se ~153 KB. Style
   `docs/app.css` me, mukhya code `docs/app.js` me. Firebase module script
   abhi index.html me hai — use alag karna agla kadam hai, isiliye CSP me
   `unsafe-inline` abhi bhi hai (inline module + style attribute). Ye
   chhupaya nahi gaya hai.
2. **Android badi file todi**: `MainActivity.kt` ~162 KB se ~100 KB.
   Plans, Help aur Welcome screen
   `ui/screens/PlansHelpWelcomeScreens.kt` me gayi. Mukhya shell abhi bhi
   bada hai; use todna agla kadam hai.
3. **Suraksha**: login email ab `innerHTML` se nahi, `textContent` se
   dikhta hai; profile photo sirf `data:image/` ho tabhi lagti hai;
   referrer policy jodi gayi. `innerHTML` ke baki sthanon par `esc()`
   pehle se hai — har naye sthan par wahi niyam rakho.
4. **Sachha daava**: AI Helper ab saaf kehta hai — 91 AI tools ki guide
   (directory) hai, 91 chalne wale agent nahi. Web aur app dono par.
5. **Test**: `AiHelperCatalogTest` ginati (91), alag naam, https link aur
   free/paid jaankari ko code se bandhta hai. `scripts/check-web.mjs`
   web ki static jaanch karta hai (`node scripts/check-web.mjs`).
6. **Pehchan saaf**: primary website ek hi hai —
   https://dhitekhne.pages.dev (canonical, README, share link sab wahi).
   GitHub Pages sirf mirror hai.

## Package identity par faisla (zaroori)

Android `applicationId` abhi `com.aistudio.dataforge.qrxmvd` hai aur
namespace `com.example`. **Ise abhi badalna sahi nahi hoga**: package
badalte hi purane user ke liye ye naya app ban jayega — update, login,
progress aur premium sab tootega. Sahi samay Play Store par pehli listing
se pehle ka hai, jab owner jaan-bujh kar nayi pehchan chune aur purane
user ko saaf bataye. Tab tak ye seema yahan likhi hai, chhupayi nahi.

## Abhi baki hai (startup-ready kehne se pehle)

- [ ] Firebase authorized domain me `dhitekhne.pages.dev` (owner ka kadam)
- [ ] Nayi `firestore.rules` publish (owner ka kadam)
- [ ] Asal phone par Google login + poora test (owner ka test)
- [ ] 20–50 asal student se usability feedback — sabse bada kadam
- [ ] App Check enforce (Play Integrity, Play Store ke baad)
- [ ] Payment: Razorpay + signed webhook (manual UPI jaanch ki jagah)
- [ ] Mukhya shell aur Firebase module script ko aur todna
- [ ] UI/end-to-end test (phone, tablet, web journey)
- [ ] Trademark registration aur domain/handle pakka karna

Rating ka pakka mapdand `Production-Rating-Rubric.md` me hai. Bahari
review ki 6.5/10 (startup nazariya) aur hamari 7.5/10 (mapdand) ka farak
wazan ka hai — architecture aur market validation ko zyada wazan dene par
number kam aata hai. Dono me se koi bhi "production-ready" nahi kehta.
