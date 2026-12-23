# DhiTekhne Privacy Policy

Last updated: 2026-12-23

DhiTekhne is a learning app and web workspace whose core learning is free; its code is under the DhiTekhne Proprietary License. This page
explains, in plain language, what data is stored, why, and how you can delete
it. It describes the product as it actually behaves today; if behaviour
changes, this page changes with it.

## What we store, and why

When you create an account (email/password or Google, handled by Firebase
Authentication), a profile is created in Cloud Firestore containing:

- Your account ID, display name and email
- Age and profile photo, only if you add them — kept in your own private
  profile, shown to you, not published. If the age you enter is under 18,
  the app asks for a parent/guardian consent tick before saving it
- Your chosen learning track, skill level and daily study minutes
- Your progress: XP, real streak, completed topics, solved challenges,
  bookmarks, quiz attempts, roadmap items and interview reports
- Premium requests you submit (plan, coupon, amount, UPI transaction ID).
  One pending request per account at a time; a transaction ID can be
  submitted only once
- Reviews and news you submit for owner approval

Your password is handled only by Firebase Authentication. DhiTekhne never
sees, stores, shows or logs it. Google sign-in passwords stay with Google.

Your data is readable by your own signed-in account under the Firestore
security rules in [`firestore.rules`](firestore.rules) (default-deny,
per-user isolation). The verified project owner can see, in Owner mode only:
your name, email, username, progress counts, section activity, login-device
last-seen records, premium transaction-ID requests, and reviews/news you
submit for approval. The owner never sees your password or the text of
questions you ask Wanda/AI.

## Analytics (owner counts)

Two minimal events may be logged: a visit event (account ID, track, server
time, at most one per day) and a section event (account ID, section name,
server time, at most one per section per day). The daily limit is enforced
by the Firestore rules, not only by the app. They contain no name, email, device type or
anything you typed. Questions you ask Wanda are never written to analytics.

## Public content

Research posts and comments you publish are public to signed-in users and
show the display name you posted with. Approved reviews show only after
owner checking. Do not post personal information you do not want others to
see.

## AI features

Questions you send to AI features (Wanda, code review, interview evaluation)
go to the configured AI provider (Firebase AI Logic / Google Gemini, or a
free keyless endpoint on the web) to generate a reply. They are not stored
in DhiTekhne analytics. The provider's own terms apply. AI answers can be
wrong — verify before relying on them.

## Web workspace

The website runs in your browser. Progress and any AI API key you choose to
paste are stored only in your browser's `localStorage` and sent directly to
the provider you selected. Clearing browser storage deletes them. There is
no service worker yet, so the website is not a full offline app: login, news
and AI answers need internet.

## Payments, honestly

Premium/Pro payment is manual UPI today. Submitting a transaction ID gives
72-hour provisional access; the owner checks and approves the full period.
A transaction ID alone is not proof of payment. Card/netbanking shown in the
product is a clearly labelled demo — no real money is charged there and no
card details are collected. No job, placement, rank or income guarantee is
made anywhere in DhiTekhne.

## Retention and deletion

- **Delete in the app:** profile → **Delete My Data** → confirm. This deletes
  your profile, progress, attempts, reports, devices, your review and
  pending submissions, then signs you out. If deletion fails, you are not
  signed out and can retry.
- Public research posts/comments are community content and are not removed by
  Delete My Data; request removal via the contact in the README.
- Deleting data does not delete your Google account. Signing in again after
  deletion creates a fresh, empty profile.

## Voice input (microphone)

Wanda's mic button asks for microphone permission only when tapped. Speech
becomes text through Android speech recognition; that text may go to the AI
provider like a typed question. DhiTekhne does not record or store audio on
its own server. Typing always works without the permission.

## Bot protection, honestly

The sign-in math check only slows casual automation; it is not
server-verified security. Firebase App Check is **not enforced yet** (Play
Integrity is planned after Play Store release). Firestore rules require a
signed-in account, server timestamps, fixed field sets and size limits on
every write.

## Contact

Questions about this policy: use Help & Feedback in the app/website, or the
contact details in the README.
