# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :---: |
| Latest release (2.0.x) | Yes |
| Older releases | Security fixes only, best effort |

## What actually protects DhiTekhne today

Honest summary — no claim here goes beyond what the code does:

1. **Firestore rules** (`firestore.rules`, versioned in this repo): default-deny
   (`allow read, write: if false;` as the global safety net), per-user ownership
   checks (`request.auth.uid` must match the document owner), field allowlists
   and schema validation, and owner-only queues restricted to the verified
   owner account (`email_verified == true`). Rules only protect the live
   database after the owner publishes them in the Firebase console.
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
