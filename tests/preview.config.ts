import { defineConfig } from "@playwright/test"
import standard from "../playwright.config"

// Keep timing runs separate from the normal release suite. Run one browser
// at a time and avoid recording frame-by-frame screenshots for 20 minutes.
const baseURL = "http://127.0.0.1:4183"

export default defineConfig({
  ...standard,
  testDir: ".",
  testMatch: /\/(e2e|soak)\/.*\.spec\.ts$/,
  workers: 1,
  use: { ...standard.use, baseURL, trace: "off" },
  // Chromium's headless shell can force SwiftShader even on a GPU-equipped Mac.
  projects: [
    { name: "chromium", use: { browserName: "chromium", channel: "chromium" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --host 127.0.0.1 --port 4183 --strictPort",
    cwd: "..",
    url: baseURL,
    reuseExistingServer: true,
  },
})
