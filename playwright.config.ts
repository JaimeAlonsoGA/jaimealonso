import { defineConfig, devices } from "@playwright/test";

// Local: builds into .next-e2e and serves it on :3107 (never touches a running `next dev`).
// Production: E2E_BASE_URL=https://jaimealonso.dev npm run test:e2e
const external = process.env.E2E_BASE_URL;
const port = 3107;

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  retries: external ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: external ?? `http://localhost:${port}`,
    ...devices["Desktop Chrome"],
    viewport: { width: 1440, height: 900 },
  },
  webServer: external
    ? undefined
    : {
        command: `next build && next start -p ${port}`,
        env: { NEXT_DIST_DIR: ".next-e2e" },
        url: `http://localhost:${port}/projects`,
        reuseExistingServer: true,
        timeout: 300_000,
      },
});
