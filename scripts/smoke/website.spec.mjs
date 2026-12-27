import { test, expect } from "playwright/test";
import { readFileSync } from "node:fs";

const routes = [
  "/",
  "/fr",
  "/nl",
  "/pricing",
  "/workspace",
  "/blog",
  "/integrations",
  "/team",
  "/contact",
  "/start-ai",
];

async function checkPage(page, baseURL, path) {
  const url = new URL(path, baseURL);
  const failedScripts = [];
  page.on("response", (response) => {
    const asset = new URL(response.url());
    if (
      asset.origin === url.origin &&
      asset.pathname.startsWith("/_next/static/") &&
      response.request().resourceType() === "script" &&
      response.status() >= 400
    ) {
      failedScripts.push(`${response.status()} ${asset.pathname}`);
    }
  });

  const response = await page.goto(url.href, { waitUntil: "load" });
  expect(response.status()).toBe(200);
  expect(page.url()).toBe(url.href);
  expect(failedScripts, "Failed Next.js scripts").toEqual([]);

  // Playwright's toBeVisible() alone passes even when a parent has opacity: 0.
  const heading = page.locator("h1").first();
  await expect(heading).toHaveText(/\S/);
  await expect
    .poll(
      () =>
        heading.evaluate((el) =>
          el.checkVisibility({
            opacityProperty: true,
            visibilityProperty: true,
          }),
        ),
      { message: "The heading must appear after hydration" },
    )
    .toBe(true);

  const locale = path === "/fr" ? "fr" : path === "/nl" ? "nl" : "en";
  const messages = JSON.parse(
    readFileSync(
      new URL(
        `../../src/i18n/messages/${locale}/cookies.json`,
        import.meta.url,
      ),
      "utf8",
    ),
  );
  await page
    .getByRole("button", { name: messages.banner.essentialOnly, exact: true })
    .click();
}

for (const path of routes) {
  test(`desktop ${path}`, async ({ page, baseURL }) => {
    await checkPage(page, baseURL, path);
    const menu = page.locator("header nav button[aria-haspopup]").first();
    await menu.hover();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
  });
}

test("mobile navigation in French", async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await checkPage(page, baseURL, "/fr");
  const menu = page.locator("header button[aria-label][aria-expanded]:visible");
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.locator('nav a[href="/fr/workspace"]:visible').first().click();
  await expect(page).toHaveURL(new URL("/fr/workspace", baseURL).href);
});

for (const [path, locale] of [
  ["/smoke-missing-page", "en"],
  ["/fr/smoke-missing-page", "fr"],
  ["/nl/smoke-missing-page", "nl"],
  ["/france/smoke-missing-page", "fr"],
  ["/fr/blog/smoke-missing-page", "fr"],
  ["/nl/leren/smoke-missing-page", "nl"],
]) {
  test(`404 page ${path}`, async ({ page, baseURL }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(new URL(path, baseURL).href, {
      waitUntil: "load",
    });
    expect(response.status()).toBe(404);

    const { notFound } = JSON.parse(
      readFileSync(
        new URL(
          `../../src/i18n/messages/${locale}/common.json`,
          import.meta.url,
        ),
        "utf8",
      ),
    );
    await expect(page.locator("h1")).toHaveText(notFound.title);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    expect(errors, "React errors").toEqual([]);
  });
}
