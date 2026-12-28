import { defineConfig } from "@playwright/test";

const barPrep = "http://127.0.0.1:4174/patholawgical/";
const archive = "http://127.0.0.1:4175/patholawgical/";
const barPrepTests = ["**/barPrep.spec.js", "**/studyPlan.spec.js"];

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  use: { browserName: "chromium", trace: "retain-on-failure" },
  projects: [
    { name: "bar-prep", testMatch: barPrepTests, use: { baseURL: barPrep } },
    { name: "archive", testIgnore: barPrepTests, use: { baseURL: archive } },
  ],
  webServer: [
    {
      command: "npm run preview -- --port 4174 --strictPort",
      url: barPrep,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run build:archive && npm run preview -- --mode archive --port 4175 --strictPort",
      url: archive,
      reuseExistingServer: !process.env.CI,
    },
  ],
});
