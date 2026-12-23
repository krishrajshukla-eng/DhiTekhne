// Gupt-cheez jaanch: repo me koi asal API key / password / private key
// galti se commit ho jaye to ye script fail ho jati hai.
// Ye kabhi mili hui value print nahi karti — sirf file, line aur pattern
// ka naam batati hai, taaki jaanch khud leak na ban jaye.
//
// Jaan-bujh kar public cheezein (allowlist):
// - docs/firebase-config.js ka Firebase web apiKey: ye website par sabko
//   dikhne wali pehchan hai, password nahi. Asal suraksha Firestore rules,
//   authorized domains aur (owner ke console step) API-key restrictions se
//   hai — SECURITY.md dekho.
// - reCAPTCHA site key: ye bhi public hoti hai, secret key nahi.
// - AI Horde ka anonymous "0000000000" key: bina account wala public key.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const skipDirs = new Set([".git", "node_modules", "dist", ".gradle", "build"]);
const patterns = [
  ["google-api-key", /AIza[0-9A-Za-z_-]{35}/],
  ["aws-access-key", /AKIA[0-9A-Z]{16}/],
  ["github-token", /gh[pousr]_[0-9A-Za-z]{36,}|github_pat_[0-9A-Za-z_]{50,}/],
  ["openai-style-key", /sk-(proj-|ant-)?[0-9A-Za-z_-]{32,}/],
  ["razorpay-key", /rzp_(live|test)_[0-9A-Za-z]{10,}/],
  ["private-key-block", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["service-account-json", /"type"\s*:\s*"service_account"/],
  ["slack-token", /xox[baprs]-[0-9A-Za-z-]{10,}/],
  ["jwt", /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/],
  [
    "secret-assignment",
    /(api[_-]?key|secret|password|passwd|private[_-]?key)\s*[:=]\s*["'][^"']{16,}["']/i,
  ],
];
const allowFilePattern = new Map([
  ["docs/firebase-config.js", new Set(["google-api-key", "secret-assignment"])],
]);
const badFilenames =
  /(^|\/)(\.env(\..+)?|google-services\.json|.*service[-_]?account.*\.json|.*\.(jks|keystore|p12|pem|key))$/i;
const allowedFilenames = new Set([".env.example"]);

const hits = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const path = join(dir, name);
    const rel = relative(root, path).split("\\").join("/");
    if (statSync(path).isDirectory()) {
      walk(path);
      continue;
    }
    if (badFilenames.test(rel) && !allowedFilenames.has(rel)) {
      hits.push(`${rel} :: secret-file-name`);
      continue;
    }
    // Bundle video ki .b64 file binary data hai — usme AKIA jaisa
    // akshar-sanyog nakli alarm deta hai, asal key nahi hoti.
    if (rel.endsWith(".b64")) continue;
    const buf = readFileSync(path);
    if (buf.includes(0)) continue; // binary file, text jaanch nahi
    const lines = buf.toString("utf8").split("\n");
    lines.forEach((line, i) => {
      for (const [patternName, re] of patterns) {
        if (allowFilePattern.get(rel)?.has(patternName)) continue;
        if (re.test(line)) hits.push(`${rel}:${i + 1} :: ${patternName}`);
      }
    });
  }
}
walk(root);

if (hits.length) {
  console.error("Gupt cheez mili (value chhupa kar sirf jagah batayi hai):");
  for (const hit of hits) console.error(" - " + hit);
  console.error(
    "Us cheez ko repo se hatao, aur agar wo asal key thi to use provider " +
      "ke console me band/rotate bhi karo — sirf file hatane se purani " +
      "commit history se wo nahi jaati."
  );
  process.exit(1);
}
console.log("Secret jaanch pass: koi asal API key/password/private key nahi mili.");
