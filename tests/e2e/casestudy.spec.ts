import { test, expect } from "@playwright/test";

test("mindex case study shows the CV numbers", async ({ page }) => {
  await page.goto("/work/mindex");
  await expect(page.locator("h1")).toHaveText("Mindex IO");
  await expect(page.getByText("295 API endpoints across 29 router modules").first()).toBeVisible();
});

test("literaryhub case study shows the survey result", async ({ page }) => {
  await page.goto("/work/literaryhub");
  await expect(page.locator("h1")).toHaveText("LiteraryHub");
  await expect(page.getByText("92% positive sentiment").first()).toBeVisible();
});

test("a project without a case study is a 404", async ({ page }) => {
  const response = await page.goto("/work/emberbyte");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: /back to the portfolio/i })).toBeVisible();
});

test("an unknown route is a styled 404 that links home", async ({ page }) => {
  const response = await page.goto("/nope");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: /back to the portfolio/i }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("open from home, then back returns to the work list", async ({ page }) => {
  await page.goto("/");
  const link = page.locator("[data-row]").nth(1).locator("h3 a");
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/mindex$/);
  await expect(page.locator("h1")).toHaveText("Mindex IO");
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("[data-row]")).toHaveCount(4);
});

test("next project link loops between the case studies", async ({ page }) => {
  await page.goto("/work/mindex");
  await page.getByRole("link", { name: "LiteraryHub" }).last().focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/literaryhub$/);
});

test("diagrams are exposed as images with text labels", async ({ page }) => {
  await page.goto("/work/mindex");
  const diagram = page.getByRole("img", { name: /Mindex architecture/ });
  await expect(diagram).toHaveCount(1);
});
