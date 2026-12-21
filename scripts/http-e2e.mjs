// DhiTekhne HTTP integration jaanch — zero dependency.
// docs/ ko asal HTTP server par chalakar page, login page aur asset
// asal request se mangata hai. Ye browser E2E NAHI hai (JavaScript
// browser me nahi chalta) — asal browser jaanch ke liye
// tests/e2e/dhitekhne.spec.mjs hai (Playwright, alag se chalao).
// Chalao: node scripts/http-e2e.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("docs");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".json": "application/json"
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const file = path.join(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  res.end(fs.readFileSync(file));
});

const failures = [];
const check = (name, ok) => { if (!ok) failures.push(name); };

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
try {
  const home = await fetch(base + "/");
  const homeText = await home.text();
  check("home page 200", home.status === 200);
  check("home title DhiTekhne hai", /<title>[^<]*DhiTekhne/.test(homeText));
  check("home par purana DataForge naam nahi dikhta", !/DataForge/.test(homeText));
  check("Wanda launcher page me hai", homeText.includes('id="wanda-launcher"'));
  check("Hackathon Raasta 15 kadam page me hai",
    (homeText.match(/data-hack-step=/g) || []).length === 15);

  const login = await fetch(base + "/login.html");
  const loginText = await login.text();
  check("official login page 200", login.status === 200);
  check("login page par DhiTekhne naam hai", loginText.includes("DhiTekhne"));

  const js = await fetch(base + "/app.js");
  const jsText = await js.text();
  check("app.js 200", js.status === 200);
  check("Wanda girne par pakka jawab wala raasta hai", jsText.includes("wandaSafeFallback"));
  check("DSA progress browser me save hota hai", jsText.includes("localStorage"));

  const css = await fetch(base + "/app.css");
  check("app.css 200", css.status === 200 && (await css.text()).length > 10000);

  const missing = await fetch(base + "/ye-page-nahi-hai.html");
  check("anjaan page 404 deta hai", missing.status === 404);
} finally {
  server.close();
}

if (failures.length) {
  console.error("HTTP jaanch FAIL:", failures);
  process.exit(1);
}
console.log("HTTP jaanch OK — asal HTTP request se page/asset jaanche (browser E2E alag hai).");
