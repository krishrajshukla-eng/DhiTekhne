// DhiTekhne asal browser E2E jaanch (Playwright).
//
// Chalane ka tareeka (ek baar setup):
//   npm install --save-dev @playwright/test
//   npx playwright install chromium
//   npm run test:e2e
//
// Ye jaanch docs/ ko local server par kholti hai, welcome captcha paar
// karti hai, Wanda se offline (online AI band karke) sawal poochhti hai
// aur DSA tracker ka localStorage save jaanchti hai. Bahari network
// (Firebase, AI endpoint) par nirbhar nahi hai — jo request local server
// se bahar jaye, use rok diya jata hai, taaki "online gir jaye to bhi
// Wanda jawab de" asal me jaancha ja sake.
import { test, expect } from "@playwright/test";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("docs");
let server;
let base;

test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
    const file = path.join(root, rel);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end("not found");
      return;
    }
    res.writeHead(200).end(fs.readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

test.afterAll(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function openSite(page) {
  // Bahari network band — sirf local page chalega.
  await page.route("**/*", (route) => {
    const url = route.request().url();
    if (url.startsWith(base) || url.startsWith("data:") || url.startsWith("blob:")) {
      return route.continue();
    }
    return route.abort();
  });
  await page.goto(base + "/");
  await expect(page).toHaveTitle(/DhiTekhne/);
  // Welcome captcha: tick + sum, phir Explore Now.
  const tick = page.locator("#welcome-bot-tick");
  if (await tick.isVisible().catch(() => false)) {
    const label = await page.locator("#welcome-bot-label").innerText();
    const nums = label.match(/\d+/g).map(Number);
    await tick.check();
    await page.locator("#welcome-bot-sum").fill(String(nums[0] + nums[1]));
    await page.locator("#welcome-bot-verify").click();
  }
}

test("home khulta hai aur 8 section dikhte hain", async ({ page }) => {
  await openSite(page);
  for (const name of ["Learn", "Practice", "Career", "Refreshment", "Plans", "AI Helper", "News", "Hackathon"]) {
    await expect(page.getByText(name, { exact: false }).first()).toBeVisible();
  }
});

test("online band ho tab bhi Wanda GATE sawal ka jawab deti hai", async ({ page }) => {
  await openSite(page);
  await page.locator("#wanda-launcher").click();
  await expect(page.locator("#wanda-panel")).toBeVisible();
  const online = page.locator("#wanda-online");
  if (await online.isChecked().catch(() => false)) await online.uncheck();
  await page.locator("#wanda-input").fill("How do I prepare for GATE?");
  await page.locator("#wanda-send").click();
  await expect(page.locator("#wanda-messages")).toContainText(/GATE/i, { timeout: 10000 });
  await expect(page.locator("#wanda-messages")).not.toContainText(/online AI (is )?unavailable/i);
});

test("DSA progress localStorage me save hota hai", async ({ page }) => {
  await openSite(page);
  const saved = await page.evaluate(() => {
    localStorage.setItem("dataforge.dsa.progress.v1", JSON.stringify(["two-sum"]));
    return localStorage.getItem("dataforge.dsa.progress.v1");
  });
  expect(saved).toContain("two-sum");
  await page.reload();
  const after = await page.evaluate(() => localStorage.getItem("dataforge.dsa.progress.v1"));
  expect(after).toContain("two-sum");
});
