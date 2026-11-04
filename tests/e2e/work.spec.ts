import { test, expect } from "@playwright/test";

test("three project rows in the spec order", async ({ page }) => {
  await page.goto("/");
  const rows = page.locator("[data-row]");
  await expect(rows).toHaveCount(3);
  await expect(rows.locator("h3")).toHaveText(["Emberbyte", "Mindex IO", "LiteraryHub"]);
});

test("emberbyte links out to the repo in a new tab", async ({ page }) => {
  await page.goto("/");
  const link = page.locator("[data-row]").nth(0).locator("h3 a");
  await expect(link).toHaveAttribute("href", "https://github.com/Khaledbahaaeldin/Emberbyte");
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /noopener/);
  const site = page.locator("[data-row]").nth(0).getByRole("link", { name: /website/i });
  await expect(site).toHaveAttribute("href", "https://emberbyte-site.vercel.app");
});

test("mindex opens its live site from the enter button", async ({ page }) => {
  await page.goto("/");
  const site = page.locator("[data-row]").nth(1).getByRole("link", { name: /website/i });
  await expect(site).toHaveAttribute("href", "https://www.mindexio.com");
  await expect(site).toHaveAttribute("target", "_blank");
  await expect(site).toHaveAttribute("rel", /noopener/);
});

test("mindex and literaryhub open their case studies", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-row]").nth(1).locator("h3 a")).toHaveAttribute("href", "/work/mindex");
  await expect(page.locator("[data-row]").nth(2).locator("h3 a")).toHaveAttribute("href", "/work/literaryhub");
});

test("the translation platform sits under More work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "More work" })).toBeVisible();
  await expect(page.getByText("Translation & Summarization Platform")).toBeVisible();
});

test("every image has alt text", async ({ page }) => {
  await page.goto("/");
  const missing = await page.locator("img:not([alt]), img[alt='']").count();
  expect(missing).toBe(0);
});
