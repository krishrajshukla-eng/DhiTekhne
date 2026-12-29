# Firebase Web Login — Setup (owner ke step)

Website ka login/register code taiyaar hai. Sirf Firebase console wala hissa
baki hai, jo sirf owner ke account se hota hai. Neeche ke step ek ek karke
karo. Password ya koi secret chat me kabhi mat bhejo — web config
(`apiKey`/`appId`) public hoti hai, wo bharna surakshit hai.

## 1. Web app jodo (apiKey + appId milega)

1. [Firebase console](https://console.firebase.google.com/) kholo, apna
   project **Default Gemini Project** chuno.
2. Left upar gear ⚙️ **Project settings** par click karo.
3. Neeche **Your apps** me **Web** wala nishan `</>` dabao.
4. App nickname likho: `DhiTekhne Web`. **Firebase Hosting wala tick mat
   lagao** (website GitHub Pages par hai).
5. **Register app** dabao. Jo config dikhe, usme se sirf do value chahiye:
   `apiKey` aur `appId`.
6. Repo ki file `docs/firebase-config.js` kholo aur khaali jagah me ye do
   value bhar do. `authDomain` aur `projectId` pehle se bhare hain.
   Bharte hi website login chalega — aur koi code badlaav nahi chahiye.

## 2. Login tareeke chalu karo

1. Console me **Build > Authentication > Sign-in method** kholo.
2. **Email/Password** chalu (Enable) karke Save karo.
3. **Google** chalu karke Save karo (support email apna chuno).

## 3. Website ka domain anumati me jodo

1. **Authentication > Settings > Authorized domains** kholo.
2. **Add domain** me likho: `krishrajshukla-eng.github.io`
   (bina `https://` ke, bina `/DhiTekhne/` ke).
3. Ye na ho to Google login par "unauthorized-domain" galti aayegi —
   website ab ye galti Hindi me saaf batati hai.

## 4. Firestore rules publish karo

Rules repo me taiyaar hain (`firestore.rules`) — unique username, apna
profile, activity, owner jaanch sab isme hai.

1. Console me **Build > Firestore Database** kholo. Dhyaan do: upar sahi
   database chuna ho — wahi named database jo app use karta hai
   (`ai-studio-android-dataforg-...` se shuru hota hai), `(default)` nahi.
2. **Rules** tab kholo, repo ki `firestore.rules` ka poora text chipkao,
   **Publish** dabao.
3. Rules purane rahe to username/profile save par "permission-denied"
   aayega — website ye bhi Hindi me batati hai.
4. **Dhyaan do (v2.0.8):** naye app/web username, premium request aur
   visit log naye niyamo ke hisaab se bhejte hain. Naya version dene ke
   saath-saath nayi rules publish karna zaroori hai, warna username aur
   premium request ruk sakte hain. Purane username wale account ka
   `user_usernames` record pehli baar nahi hoga — aise account ko ek
   username aur mil sakta hai; owner console me purane `usernames`
   dekh kar chahe to record haath se bana sakta hai.

## 5. App Check — abhi enforce mat karo

Cloud Firestore App Check abhi **Unenforce** hi rakho. Pehle 100% request
unverified thi, enforce karne se data ruk gaya tha. Release app me ab koi
App Check provider nahi lagta, kyunki apanjikrit reCAPTCHA provider
"Firebase token invalid" de raha tha. Play Store par jaane ke baad Play
Integrity register karke, console me verified request dikhne par hi
Enforce karna. Tab tak Firestore rules hi asal suraksha hain.

## 6. Test checklist (config bharne ke baad)

1. Website kholo, **Sign in** dabao — "config adhoora hai" wala sandesh
   nahi aana chahiye.
2. **Register** se naya account banao (naam, unique username, email,
   password, bot jaanch). Username liya hua ho to sujhaav milega.
3. Logout karke wahi email-password se **login** karo.
4. **Google** se login karo.
5. App me wahi account login karke dekho — ek hi account dono jagah.
6. Galat password par Hindi sandesh aana chahiye, angrezi code nahi.

## 7. Bill se bachav (owner ke console step, ek baar)

2026-12-22 ki jaanch me repo me koi asal API key/password/private key nahi
mili — sirf website wali public Firebase pehchan (`docs/firebase-config.js`)
hai, jo har visitor ko dikhti hai aur password nahi hai. Phir bhi koi use
copy karke doosri Google service me istemal na kare, isliye ye do kaam
owner ko console me ek baar karne hain:

1. **API key par pabandi:** Google Cloud Console > APIs & Services >
   Credentials kholo, website wali Browser key chuno. Application
   restriction me HTTP referrers chuno aur sirf apni website ke domain
   jodo (`dhitekhne.pages.dev` aur `krishrajshukla-eng.github.io`). API
   restriction me sirf wahi Firebase API rakho jo website use karti hai.
   Save ke baad website par login ek baar jaanch lo.
2. **Budget alert:** Project abhi muft Spark plan par hai, isliye Firebase
   bill nahi bhejta — seema poori hone par service rukti hai. Kabhi Blaze
   (paid) plan par jao to pehle Google Cloud Billing me chhota budget
   alert lagao aur App Check enforce karo, tabhi upgrade karo.

Repo me aage koi gupt cheez galti se na jaye, iske liye
`npm run check:secrets` jaanch `npm test` ke saath chalti hai.

## 8. Turant update alert (FCM push) — owner ka ek baar ka kadam

App me FCM ka code taiyaar hai: app "app_updates" topic se judta hai aur
naya release aate hi phone par notification aata hai, tap karne par App
Update section khulta hai. FCM muft hai, Spark plan par koi card ya bill
nahi lagta. Push bhejne ke liye GitHub Actions ko Firebase ki ek service
account key chahiye — ye key sirf owner bana sakta hai, aur **kabhi chat
ya kisi ko bhejni nahi hai**:

1. Firebase Console kholo > apna project > gear icon > **Project
   settings** > **Service accounts** tab.
2. **Generate new private key** dabao, phir **Generate key** — ek JSON
   file download hogi. Ye file gupt hai, sambhal kar rakho, share mat karo.
3. GitHub repo kholo > **Settings** > **Secrets and variables** >
   **Actions** > **New repository secret**.
4. Naam rakho `FCM_SERVICE_ACCOUNT_JSON` aur value me us JSON file ka
   poora content paste karke **Add secret** dabao.
5. Apne computer se wo JSON file hata do (secret GitHub me surakshit hai).

Iske baad har naye release par workflow khud push bhej dega. Jab tak ye
secret nahi hai, workflow push wala kadam chhod kar release aaram se
poora karta hai, aur app launch par + har 12 ghante peeche jaanch karke
alert deta rehta hai.

Ek aur kadam baki hai: Muse GitHub connection ko workflow file badalne
ki anumati nahi hai (403), isliye `.github/workflows/android-ci.yml` ke
release job me, "Publish signed APK to GitHub Release" kadam ke baad ye
kadam owner ko ek baar browser se jodna hai (push bhejne wala script
repo me `scripts/send-update-push.py` taiyaar hai):

```yaml
      - name: Send update push notification (FCM, optional)
        env:
          FCM_SERVICE_ACCOUNT_JSON: ${{ secrets.FCM_SERVICE_ACCOUNT_JSON }}
          RELEASE_TAG: ${{ inputs.release_tag }}
        run: python3 scripts/send-update-push.py
```

Secret na ho to script notice dekar ruk jata hai — release kabhi nahi
rukta.
