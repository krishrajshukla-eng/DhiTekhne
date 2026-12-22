# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :---: |
| Latest release (2.0.x) | Yes |
| Older releases | Security fixes only, best effort |

## What actually protects DhiTekhne today

Honest summary — no claim here goes beyond what the code does:

1. **Firestore rules** (`firestore.rules`, versioned in this repo): default-deny
   (no matching `allow` means no access), per-user ownership checks
   (`request.auth.uid` must match the document owner), field allowlists and
   schema validation, counters coupled to their vote/comment documents, one
   username per account, one pending premium request per account, a
   transaction-ID registry so an ID can be submitted only once, public names
   tied to the account token name, daily caps on visit/activity logs, quiz
   scores tied to the correct count, and owner-only queues restricted to the
   verified owner account (`email_verified == true`). Rules only protect the
   live database after the owner publishes them in the Firebase console.
   Known limits, honestly: the token display name is chosen by the user, so
   it stops impersonating another account's name, not choosing a misleading
   own name; list fields are type-checked for the first 10 items plus a size
   cap (rules have no loops); a submitted transaction ID is still not proof
   of payment.
2. **Authentication**: Firebase Authentication (email/password and Google).
   Passwords are handled only by Firebase Auth — never stored, shown or logged
   by DhiTekhne.
3. **Bot check**: the "I am not a robot" tick + arithmetic sum is a
   **client-side** check. It only slows casual bots; anyone can bypass it by
   calling the API directly. Real protection comes from the Firestore rules
   above. Do not treat the sum as security.
4. **Firebase App Check**: **not enforced yet.** The release app has no
   registered App Check provider (an unregistered provider caused
   "token invalid" errors and was removed), and enforcement stays off until
   Play Integrity is registered after a Play Store listing. Web reCAPTCHA
   App Check likewise needs the owner to register a site key in the Firebase
   console first; it must be rolled out in monitor mode before enforcement,
   or real users will be locked out.
5. **No embedded secret keys**: AI features use Firebase AI Logic and free
   keyless endpoints with an honest offline fallback; no private API key is
   hardcoded in client code. The web Firebase config is public by design —
   security depends on the rules, not on hiding that config.
6. **Offline behaviour**: the website saves progress in browser
   `localStorage`. There is **no service worker / PWA manifest yet**, so
   "offline" means saved progress and already-loaded content, not a full
   offline app. Login, news and AI answers need internet.
7. **Payments**: Premium is manual UPI with transaction-ID submission and
   owner approval (72-hour provisional access). A transaction ID alone is not
   proof of payment; card/netbanking shown in the app is a clearly labelled
   demo until a real gateway with a signed webhook is connected.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for a security problem. Email
**krishrajshukla@gmail.com** with:

- A clear description and reproduction steps
- Affected files or Firestore rule paths
- Suggested remediation, if known

We aim to acknowledge reports within 48 hours. Never send passwords, OTPs,
keystores or other secrets in a report.

## Bill protection (API-key abuse)

Audited 2026-12-22: no private API key, password, private key, service
account file, keystore or payment-gateway secret is committed in this
repository. `npm run check:secrets` (part of `npm test`) scans the tree and
fails if one appears; it reports only file/line/pattern, never the value.

What is public by design, and why it still needs owner-side limits:

- The Firebase **web apiKey** (`docs/firebase-config.js`) and the reCAPTCHA
  **site key** are identifiers every visitor's browser receives; they are
  not passwords. But an unrestricted Google API key can be copied and used
  against other Google APIs enabled on the same project, which can create
  usage and, on a paid plan, a bill. The owner should restrict that key in
  Google Cloud Console (APIs & Services > Credentials): HTTP-referrer
  restriction to the DhiTekhne domains, and API restriction to only the
  Firebase APIs the website uses.
- The Firebase project is on the free Spark plan, so Firebase itself does
  not bill; usage stops at quota instead. Before ever upgrading to Blaze,
  set a budget alert in Google Cloud Billing and enforce App Check first.
- AI calls use Firebase AI Logic (app) and free keyless endpoints or the
  visitor's own key (web); no owner-paid AI key ships in client code. The
  optional Cloudflare Worker reads its Gemini key from a Worker secret
  (`wrangler secret put`), never from this repo, and rate-limits per IP.
- GitHub Actions secrets (signing keystore, passwords, Firebase config)
  live only in GitHub's secret store; workflows never echo them, and no
  workflow runs on `pull_request_target`.

## Lifetime-free and user-document safety

- **Free by design:** hosting (Cloudflare Pages / GitHub Pages), Firebase
  Spark plan, GitHub Actions for this public repo, and free/keyless AI
  endpoints with a local fallback. Nothing in the code requires a paid
  plan, a paid API key, or a card on file. If a free quota is ever
  exhausted, features degrade (AI falls back to on-device answers, Firebase
  stops at quota) instead of billing the owner. Do not upgrade any service
  to a paid plan without first setting a budget alert (see above).
- **User documents:** each user's profile, progress, devices, reviews and
  premium requests live under their own account in Firestore and are
  protected by the rules above — another signed-in user cannot read or
  write them, and signed-out visitors get nothing. Passwords never reach
  DhiTekhne (Firebase Auth only), Wanda questions are not stored in the
  owner view, profile photos stay in the owner's own account document, and
  "Delete My Data" removes the user's documents. The owner queue shows
  only what moderation needs (name/email/activity/premium request/review),
  never passwords or AI question text.
- **Leak response:** if a real secret ever appears in this repo, removing
  the file is not enough — rotate/revoke it at the provider first, then
  clean the history. `npm run check:secrets` exists to catch it before
  commit.

## Code private, download aur website public (muft bandobast)

- Asal source code wala repo **private** rakho. Logon ko code nahi dikhega.
- Website Cloudflare Pages se chalti hai (muft). Cloudflare ka GitHub
  connection private repo ko padh sakta hai, isliye website update hoti
  rahegi. Dhyaan: jo HTML/CSS/JavaScript browser me khulta hai woh
  takneeki roop se visitor ko dikhta hai — ye har website ke saath hota
  hai. App ka Kotlin code, backend niyam aur baaki source band rahenge.
- App download website se hota hai:
  https://dhitekhne.pages.dev/DhiTekhne-Android.apk — release workflow
  signed APK ko `docs/DhiTekhne-Android.apk` me rakh deta hai. Naya
  release: `release-request.txt` me tag badlo aur merge commit me
  `[release-apk]` likho, ya workflow haath se chalao.
- GitHub Pages mirror band kar diya gaya hai (private repo par ye muft
  nahi hai). Sirf dhitekhne.pages.dev asal website hai.
- Private repo par GitHub Actions ke muft minute seemit hain (mahine ke
  lagbhag 2,000 minute). Isliye bekaar workflow chalane se bacho.
- Imaandaar seema: repo pehle public tha, isliye purani copy ya fork
  kisi ke paas ho sakti hai; private karne se woh purani copy wapas
  nahi aati. Naya code band rahega, aur bina anumati istemal par
  DhiTekhne Proprietary License lagu hai. APK ko bhi koi takneeki roop
  se khol kar dekh sakta hai — ye har Android app ke saath hota hai.

### Owner ke aakhiri kadam (ek baar)

1. Cloudflare Pages me dekho ki DhiTekhne project ka GitHub connection
   is repo ko chun sakta hai (private repo ki anumati samet).
2. GitHub repo Settings me jaakar visibility **Private** karo.
3. Settings > Pages me purana GitHub Pages site band/unpublish karo.
4. Website khol kar download button aur login jaancho.
