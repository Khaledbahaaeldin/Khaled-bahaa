import { test, expect } from "@playwright/test";

test("home responds with a title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Khaled Bahaaeldin/);
});
