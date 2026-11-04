import { test, expect } from "@playwright/test";

// Automated browsers skip the intro so other specs never wait on it;
// this spec pretends to be a normal browser to exercise it.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
  });
});

test("the intro plays once, then reveals the hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".preloader")).toBeVisible();
  await expect(page.locator("html")).toHaveClass(/kb-loaded/, { timeout: 8000 });
  await expect(page.locator(".preloader")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();

  await page.reload();
  await expect(page.locator(".preloader")).toBeHidden();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no intro at all", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".preloader")).toBeHidden();
  });
});
