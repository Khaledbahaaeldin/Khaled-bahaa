import { test, expect } from "@playwright/test";

test("hero shows the name as the h1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Khaled");
});

test("the skip link is the first focusable element", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});

test("the hero list points at every project", async ({ page }) => {
  await page.goto("/");
  const links = page.getByRole("list", { name: "Things I've built" }).getByRole("link");
  await expect(links).toHaveText(["Emberbyte", "Budzy", "Mindex IO", "LiteraryHub"]);
  for (const id of ["emberbyte", "budzy", "mindex", "literaryhub"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("no Writing link at launch", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /writing/i })).toHaveCount(0);
});

test.describe("phone width", () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test("no horizontal scroll", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1800);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(320);
  });
});
