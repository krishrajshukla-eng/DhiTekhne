// Playwright config — sirf tests/e2e ke liye.
// Setup: npm install --save-dev @playwright/test && npx playwright install chromium
export default {
  testDir: "tests/e2e",
  timeout: 30000,
  use: { headless: true }
};
