import { test, expect } from "@playwright/test";

test("four project rows in the spec order", async ({ page }) => {
  await page.goto("/");
  const rows = page.locator("[data-row]");
  await expect(rows).toHaveCount(4);
  await expect(page.locator("#work").getByText("(04)")).toBeVisible();
  await expect(rows.locator("h3")).toHaveText(["Emberbyte", "Mindex IO", "Budzy", "LiteraryHub"]);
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

test("budzy links out to the repo and the site in new tabs", async ({ page }) => {
  await page.goto("/");
  const row = page.locator("[data-row]").nth(2);
  const link = row.locator("h3 a");
  const site = row.getByRole("link", { name: /website/i });
  await expect(link).toHaveAttribute("href", "https://github.com/Khaledbahaaeldin/Budzy");
  await expect(site).toHaveAttribute("href", "https://budzy.vercel.app");
  for (const a of [link, site]) {
    await expect(a).toHaveAttribute("target", "_blank");
    await expect(a).toHaveAttribute("rel", /noopener/);
  }
  await expect(row).toContainText("BudBuddy");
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
  await expect(page.locator("[data-row]").nth(3).locator("h3 a")).toHaveAttribute("href", "/work/literaryhub");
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
