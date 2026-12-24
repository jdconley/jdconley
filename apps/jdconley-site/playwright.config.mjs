import { defineConfig } from "@playwright/test";

const runAgainstWrangler = process.env.E2E_SERVER === "wrangler";
const port = runAgainstWrangler ? 8788 : 4173;
const preview = runAgainstWrangler ? "pnpm run preview:cf" : "pnpm run preview";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.{js,ts}",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "on-first-retry",
    screenshot: "only-on-failure"
  },
  webServer: {
    // CI builds the site in an earlier step, so the tests serve that build. Building again here took
    // up to three minutes on a slow runner and used up the timeout below.
    command: process.env.CI ? preview : `pnpm run build && ${preview}`,
    port,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000
  }
});
