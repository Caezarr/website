import { defineConfig } from "playwright/test";

const deployment = new URL(process.env.DEPLOYMENT_URL);
if (
  deployment.protocol !== "https:" ||
  !/^website-[a-z0-9-]+-repere-auto\.vercel\.app$/.test(deployment.hostname)
) {
  throw new Error("Expected a Vercel deployment URL for the website project");
}

export default defineConfig({
  outputDir: "../../test-results",
  workers: 2,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  expect: { timeout: 10_000 },
  use: { screenshot: "only-on-failure", actionTimeout: 10_000 },
  projects: [
    { name: "deployment", use: { baseURL: deployment.origin } },
    ...(process.env.CHECK_LIVE_DOMAIN === "true"
      ? [{ name: "live", use: { baseURL: "https://www.wonka-ai.com" } }]
      : []),
  ],
});
