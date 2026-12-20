# Contributing to DhiTekhne

Thank you for your interest in contributing to **DhiTekhne**! Lessons, GATE
CS/DA practice questions, DSA drills, accessibility fixes and tests are all
welcome.

## Repository layout

| Path | What it is |
| :--- | :--- |
| `docs/` | Static website (index.html, app.js, app.css, login.html) served at dhitekhne.pages.dev and GitHub Pages |
| `app/` | Android app — Kotlin + Jetpack Compose (Material 3), Firebase Auth/Firestore |
| `firestore.rules` | Versioned Firestore security rules (default-deny, per-user isolation) |
| `firestore.test.js` | Rules tests, run against the Firebase emulator |
| `scripts/` | Web checks (`check-web.mjs`, `smoke-web.mjs`, prerender) |
| `worker/` | Cloudflare Worker code (not deployed yet) |
| `docs/startup/` | Audit, readiness and event-preparation documents |

## Run the website locally (no build step)

```bash
python3 -m http.server 8000 --directory docs
# open http://localhost:8000
```

Google sign-in will not work on localhost unless that domain is added to
Firebase authorized domains; email login and browsing still work.

## Checks before a pull request

```bash
npm test            # web syntax + static + smoke checks (zero dependencies)
./gradlew :app:testDebugUnitTest :app:lintDebug :app:assembleDebug
firebase emulators:exec --only firestore "node --test firestore.test.js"
```

`npm test` is a static check, not a browser end-to-end test — say so honestly
in your PR, and note anything you could not verify (phone install, real
Google login, live payment).

## How to contribute

1. Fork the repository and create a feature branch.
2. Keep changes small and reviewable; one coherent change per PR.
3. Android: Kotlin + Compose, screens modular, `Modifier.testTag(...)` on
   primary interactive components, add a unit test for new logic.
4. Web: keep English / Hinglish / भाषा text in step, keep claims truthful
   (no fake counts, testimonials or capabilities), label demo data as demo.
5. Never hardcode API keys, credentials, keystores or private tokens.
   Signing keys stay with the owner; CI uses GitHub Actions secrets by name.
6. Open a PR describing what changed, what you tested, and what remains
   unverified. Screenshots help for UI changes.

## Areas where contributions help most

- Data Engineering, MLOps and Applied Statistics modules
- Verified GATE CS & Data Science/AI (DA) questions
- Accessibility, tablet/Chromebook ergonomics, unit and UI tests
- Splitting the large web/Android files into smaller modules

## Support the maintainer

See the Support & UPI Payments section in `README.md`.
