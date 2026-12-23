// DhiTekhne web static jaanch — bina browser ke, sirf file padhkar.
// Chalao: node scripts/check-web.mjs
// Maksad: badi file todne ke baad bhi buniyadi cheezein judi rahein —
// app.js/app.css link, canonical ek hi primary domain, CSP maujood,
// duplicate id nahi, aur daave (91 AI tool guide) sachhe shabdo me.
import fs from "node:fs";
import path from "node:path";

const docs = path.resolve("docs");
const html = fs.readFileSync(path.join(docs, "index.html"), "utf8");
const js = fs.readFileSync(path.join(docs, "app.js"), "utf8");
const css = fs.readFileSync(path.join(docs, "app.css"), "utf8");
const failures = [];
const check = (name, ok) => { if (!ok) failures.push(name); };

check("app.css link hai", html.includes('<link rel="stylesheet" href="app.css" />'));
check("app.js script hai", html.includes('<script src="app.js"></script>'));
check("app.css khali nahi", css.length > 10000);
check("app.js khali nahi", js.length > 100000);
check("chatkaara greeting 1 ghanta", js.includes("lage raho malik, achha karoge"));
check("chatkaara greeting 2 ghanta", js.includes("aaj to mood me hi ho, dhoom macha doge"));
check("chatkaara greeting hindi", js.includes("लगे रहो मालिक, अच्छा करोगे") && js.includes("धूम मचा दोगे"));
check("app.js me </script nahi (prerender inline surakshit)", !js.includes("</script"));
// Prerender app.js/news ko function replacer se inline kare: string
// replacement "$$" ko "$" bana deta hai, jis se "$" helper "$$" se badal
// kar poori script ruk jati thi aur GitHub Pages deploy fail hota tha.
const prerender = fs.readFileSync(path.resolve("scripts/prerender.mjs"), "utf8");
check("prerender function replacer use karta hai ($$ suraksha)",
  prerender.includes("() => \"<script>") && prerender.includes("() => '<script type=\"application/json\""));
check("canonical primary domain pages.dev", html.includes('<link rel="canonical" href="https://dhitekhne.pages.dev/" />'));
check("CSP maujood", html.includes("Content-Security-Policy"));
check("referrer policy maujood", html.includes('name="referrer"'));
check("AI Helper directory sachhai", html.includes("91 chalne wale agent nahi"));
check("email innerHTML me nahi jata", !html.includes('innerHTML = "<strong>Login ho gaya'));
check("hackathon raasta 15 kadam", (html.match(/data-hack-step=/g) || []).length === 15);
check("munafe ki sachhai", html.includes("jeet pakki kabhi nahi"));
check("photo sirf data:image se", js.includes('photo.indexOf("data:image/") === 0'));
check("footer me MIT daava nahi", !html.includes("MIT License") && !js.includes("MIT License"));
check("footer proprietary license kehta hai", html.includes("DhiTekhne Proprietary License"));
check("greeting sthaniya samay se (subah<12, dopahar<17, shaam uske baad)",
  js.includes("new Date().getHours()") && js.includes('h < 12 ? "morning" : h < 17 ? "afternoon"'));
check("Practice par analytics ka imaandar sanket hai", html.includes('id="dsa-analytics-note"'));
check("welcome theme selector hai", html.includes('id="welcome-theme-select"'));
check("DT slogan hai", html.includes("DT — Buddhi aur kaushal, apna raasta khud banao."));
check("account banner me logo hai", html.includes('class="prof-cover-banner"><img src="logo.svg"'));
check("UPSC officer photo ek baar define ke saath + upcoming board + bhasha", !html.includes("upsc-officer-formation") && (html.match(/data-upsc-officer=/g) || []).length === 5 && html.includes("upsc-upcoming-board") && html.includes("Har photo ke upar field work aur neeche office me baithe kaam") && !html.includes("ladka-ladki character") && !html.includes("Prerna avatar") && !html.includes("AI Avatar") && (fs.readFileSync(path.join(docs, "upsc-officers.js"), "utf8").match(/data:image\/jpeg;base64,/g) || []).length >= 5 && js.includes("DT_UPSC_OFFICERS") && js.includes("Upcoming board — aane wali bhartiyan") && js.includes("नागरिक सेवा और भर्ती") && js.includes("Punctuality and official manner"));
check("tiranga Hindi English ending fit hai", html.includes('id="upsc-tiranga-ending"') && html.includes('<script src="tiranga.js"></script>') && js.includes("DT_TIRANGA") && js.includes('lang === "english" ? window.DT_TIRANGA.english : window.DT_TIRANGA.hindi') && css.includes(".tiranga-ending img") && (fs.readFileSync(path.join(docs, "tiranga.js"), "utf8").match(/data:image\/jpeg;base64,/g) || []).length >= 2);
check("Wanda open-source galat daava nahi", !js.includes("open-source workspace") && !js.includes("open-source platform") && !js.includes("open-source मंच") && js.includes("kya( kya)? kar sakti"));
check("web build 2.0.34", html.includes("Web build 2.0.34"));
check("DhiTekhne instrumental gaana playlist me hai", js.includes("dhitekhne-instrumental") && js.includes("Roshni Ka Raasta") && js.includes("dt-song-toggle") && js.includes("playDtSong"));
check("excitement song playlist me hai", html.includes('id="excitement-song-card"') && html.includes("धीटेख्ने! धीटेख्ने!") && js.includes("initExcitementSong") && js.includes("speechSynthesis") && js.includes("अपना मूल गाना"));
const loginHtml = fs.readFileSync(path.join(docs, "login.html"), "utf8");
check("login branches AIML AIFS", (loginHtml.match(/AIML/g) || []).length >= 2 && (loginHtml.match(/>AIFS</g) || []).length >= 2);
check("login core save profileComplete par nahi rukta", !loginHtml.includes("guardianConsent: merged.guardianConsent, profileComplete: true"));
check("login pakka username effective hai", loginHtml.includes("claimedUsername") && loginHtml.includes("effectiveUsername"));
check("premium notes 199 engineering 499 banking", html.includes('id="premium-notes"') && html.includes("Banking Notes — Pro ₹499") && js.includes("FIELD_NOTES_SAMPLE"));
check("news trending SSC UPSC banking categories", js.includes('"SSC"') && js.includes('"UPSC"') && js.includes('"Banking"') && js.includes('"Income Tax"'));
// Prerender ki embedded khabar me bhi saari nayi shreni hon, warna live
// proxy rukne par Govt Jobs/Income Tax/HR/Banking khaali dikhte hain
// (2026-12-23). Live fetch me rss2json sirf Google News ke liye pehle.
check("prerender news saari shreni rakhta hai",
  ["Trending", "SSC", "UPSC", "Interview", "DSA", "Govt Jobs", "Income Tax", "HR", "Banking"]
    .every((c) => prerender.includes('["' + c + '", "Google News')));
check("live news rss2json sirf Google News pehle, khaali shreni dobara",
  js.includes('f[2].indexOf("news.google.com") >= 0') && js.includes("runFeeds(missing)")
  && js.includes("googleQueue") && js.includes("retryMissingNews")
  && js.includes("fetchApiNews") && js.includes("fetchRss2jsonQueued")
  && fs.readFileSync(path.join(docs, "_worker.js"), "utf8").includes("/api/news"));
check("civil services recruitment official sources", html.includes("Civil Services & Recruitment") && html.includes("https://upsc.gov.in") && html.includes("https://www.ibps.in"));
check("news channel legal name badge hai", js.includes("newsSourceBadge") && css.includes(".news-source-badge"));
check("welcome Explore ka suraksha jaal hai", html.includes('getElementById("welcome-explore")'));
check("welcome Kalam photo bundle hai (andar, bahar link nahi)", html.includes('<script src="kalam-photo.js"></script>') && js.includes("window.DT_LEGEND_PHOTOS") && (fs.readFileSync(path.join(docs, "legends-photos.js"), "utf8").match(/data:image\/jpeg;base64,/g) || []).length >= 24 && fs.readFileSync(path.join(docs, "kalam-photo.js"), "utf8").includes("data:image/jpeg;base64,"));
check("legend photo gol barabar hai", css.includes(".welcome-legend-photo { display:block; margin:0 auto; width:112px; height:112px; aspect-ratio:1/1;"));

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
check("duplicate id nahi: " + [...new Set(dup)].join(","), dup.length === 0);

if (failures.length) {
  console.error("Web jaanch FAIL:", failures);
  process.exit(1);
}
console.log("Web jaanch OK —", ids.length, "id, index", html.length, "app.js", js.length, "app.css", css.length);
