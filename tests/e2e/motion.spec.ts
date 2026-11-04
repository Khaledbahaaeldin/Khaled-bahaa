import { test, expect } from "@playwright/test";

test.describe("full motion on a mouse device", () => {
  test("smooth scroll and cursor are active", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/lenis/);
    await expect(page.locator("[data-cursor-ring]")).toHaveCount(1);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no smooth scroll and no custom cursor", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator("html")).not.toHaveClass(/lenis/);
    await expect(page.locator("[data-cursor-ring]")).toHaveCount(0);
  });
});

test.describe("touch device", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("no custom cursor", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator("[data-cursor-ring]")).toHaveCount(0);
  });
});
