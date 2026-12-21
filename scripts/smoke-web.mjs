// DhiTekhne web smoke jaanch — static, bina browser ke.
// Ye browser E2E test NAHI hai: ye sirf file padhkar buniyadi sach jaanchta hai
// (suraksha niyam maujood, page jude hue, accessibility ki buniyaad, daave sachhe).
// Chalao: npm run test:web
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const exists = (p) => fs.existsSync(path.join(root, p));
const failures = [];
const check = (name, ok) => { if (!ok) failures.push(name); };

const html = read("docs/index.html");
const css = read("docs/app.css");
const js = read("docs/app.js");
const rules = read("firestore.rules");
const security = read("SECURITY.md");
const readme = read("README.md");

// Suraksha: rules repo me hai aur default-deny se shuru hota hai.
check("firestore.rules maujood hai", rules.length > 10000);
check("firestore default-deny hai", rules.includes("allow read, write: if false;"));
check("firestore signed-in jaanch hai", rules.includes("request.auth != null"));
check("SECURITY.md me report ka raasta hai", security.includes("Reporting a Vulnerability"));
check("SECURITY.md App Check ka jhootha daava nahi karta",
  !security.includes("combined with **Firebase App Check (reCAPTCHA)**"));

// Web buniyaad: page apni style/code se juda hai.
check("app.css juda hai", html.includes('href="app.css"'));
check("app.js juda hai", html.includes('src="app.js"'));
check("canonical pages.dev hai", html.includes("https://dhitekhne.pages.dev/"));

// Accessibility buniyaad.
check("focus-visible style hai", css.includes(":focus-visible"));
check("reduced-motion samman hai", css.includes("prefers-reduced-motion"));
check("aria-label istemal hai", (html.match(/aria-label=/g) || []).length >= 20);
const imgs = html.match(/<img\b[^>]*>/g) || [];
check("har img par alt hai", imgs.every((tag) => /\balt=/.test(tag)));

// Daave sachhe shabdo me.
check("AI Helper directory sachhai", html.includes("91 chalne wale agent nahi"));
check("progress browser me save hota hai (localStorage)", js.includes("localStorage"));
check("README offline seema saaf kehta hai",
  readme.includes("service worker") || security.includes("service worker"));

// Review ke top kaam ki sachhai bani rahe.
check("README demo khud-jaanch wala hai", readme.includes("90 second me khud jaancho"));
check("README share image ko screenshot nahi kehta",
  readme.includes("share/OG image hai, app ka screenshot nahi"));
check("README alag-kyun ka sachha jawab hai",
  readme.includes("LeetCode / GeeksforGeeks se alag kyun"));
check("README nakli traction nahi likhta",
  readme.includes("koi user ginati, rating ya testimonial **nahi**"));
check("README me purana APK naam nahi", !readme.includes("DataForge-Android"));
check("Wanda girne par pakka jawab wala raasta hai", js.includes("wandaSafeFallback"));
check("browser E2E test maujood hai", exists("tests/e2e/dhitekhne.spec.mjs"));
check("HTTP jaanch maujood hai", exists("scripts/http-e2e.mjs"));

// Kagaz maujood.
for (const f of ["CONTRIBUTING.md", "PRIVACY.md", "TERMS.md", "LICENSE", "package.json"]) {
  check(f + " maujood hai", exists(f));
}

if (failures.length) {
  console.error("Smoke jaanch FAIL:", failures);
  process.exit(1);
}
console.log("Smoke jaanch OK — static jaanch hai, browser E2E nahi.");
