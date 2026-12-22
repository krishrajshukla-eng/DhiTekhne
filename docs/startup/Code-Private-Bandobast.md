# Code private, download aur website public — aakhiri kadam

Maqsad: asal code kisi ko na dikhe, par log website use karen aur app
download karen. Sab muft.

## Taiyaar hai (is PR me)

- Website ke download button seedha
  https://dhitekhne.pages.dev/DhiTekhne-Android.apk par jate hain.
- Footer ke GitHub/MIT link hat gaye; license, shartein aur privacy
  website par hi khulte hain (license.html, terms.html, privacy.html).
- GitHub Pages mirror ke link hat gaye; asal website sirf
  dhitekhne.pages.dev hai.

## Merge se pehle zaroori

`docs/DhiTekhne-Android.apk` file repo me honi chahiye, warna download
button toottega. Abhi ke v2.0.8 release se APK lekar docs folder me
rakho. Aage ke har release me nayi APK wahi rakhni hogi, jab tak
workflow wala bandobast na ho jaye.

## Workflow wala bandobast (ek baar, owner)

Muse ke GitHub connection ko workflow file badalne ki anumati nahi hai,
isliye ye ek baar owner ko GitHub web editor se karna hoga:
`.github/workflows/android-ci.yml` ke release job me, "Publish signed
APK to GitHub Release" step se pehle ye step jodo:

```yaml
      - name: Website download APK bhi rakho
        run: |
          cp DhiTekhne-Android.apk docs/DhiTekhne-Android.apk
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add docs/DhiTekhne-Android.apk
          git diff --cached --quiet || git commit -m "chore: website download APK [skip ci]"
          git pull --rebase origin main
          git push origin HEAD:main
```

Saath me `.github/workflows/deploy-pages.yml` file hata do (GitHub
Pages mirror band; private repo par ye muft nahi hai).

## Private karne ke kadam (owner, ek baar)

1. Cloudflare Pages me dekho ki DhiTekhne project ka GitHub connection
   private repo ko bhi padh sakta hai.
2. GitHub repo Settings me visibility **Private** karo.
3. Settings > Pages me purana GitHub Pages site unpublish karo.
4. Website khol kar download button, login aur Wanda jaancho.
5. Repo ka purana varnan (description) badlo — usme abhi "Open-source
   ... MIT licensed" likha hai, jo ab sach nahi hai.

## Imaandaar seema

- Website ka HTML/CSS/JavaScript browser me khulta hai, woh visitor ko
  dikhega — har website ke saath aisa hota hai. App ka Kotlin code aur
  baaki source band rahenge.
- Repo pehle public tha; purani copy ya fork kisi ke paas ho sakti hai.
  Private karne se woh wapas nahi aati. Bina anumati istemal par
  DhiTekhne Proprietary License lagu hai.
- Private repo par Actions ke muft minute seemit hain (mahine ke
  lagbhag 2,000 minute).
