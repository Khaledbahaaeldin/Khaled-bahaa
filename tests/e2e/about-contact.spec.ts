import { test, expect } from "@playwright/test";

test("about shows the teaching role and the timeline", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Teaching Assistant (Part-Time)")).toBeVisible();
  await expect(page.getByText("Mindex IO").first()).toBeVisible();
});

test("the email link is a mailto to the public address", async ({ page }) => {
  await page.goto("/");
  const mail = page.locator("a[href^='mailto:']").first();
  await expect(mail).toHaveAttribute("href", "mailto:khaled.b.20251@gmail.com");
});

test("no phone number anywhere on the page", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("a[href^='tel:']").count()).toBe(0);
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/\+20|109\s?695|1307/);
  expect(await page.content()).not.toMatch(/\+20\s?109|109\s?695\s?1307/);
});

test("the CV download is a PDF", async ({ request }) => {
  const response = await request.get("/Khaled_Bahaa_NOV2026_CV.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("the portrait has descriptive alt text", async ({ page }) => {
  await page.goto("/");
  const alt = await page.locator("img[src*='khaled']").first().getAttribute("alt");
  expect(alt && alt.length).toBeGreaterThan(10);
});

test("social links open in a new tab safely", async ({ page }) => {
  await page.goto("/");
  for (const name of ["LinkedIn", "GitHub"]) {
    const link = page.getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
  await expect(page.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute(
    "href",
    "https://github.com/Khaledbahaaeldin",
  );
});

test("about shows the portrait and the numbers from the projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: /Portrait of Khaled/ })).toBeAttached();
  const numbers = page.locator("#about dl").first();
  // They count up once they are on screen.
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await numbers.scrollIntoViewIfNeeded();
  await expect(numbers).toContainText("85K+");
  await expect(numbers).toContainText("295");
  await expect(numbers).toContainText("140+");
  await expect(numbers).toContainText("92%");
});

test("the email address can be copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Email address copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("khaled.b.20251@gmail.com");
});
