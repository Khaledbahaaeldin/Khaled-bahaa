import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home has exactly one h1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the headline and every project title are still there", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Khaled Bahaaeldin");
    await expect(page.getByText("I build AI systems that stay up")).toBeVisible();
    for (const title of ["Emberbyte", "Mindex IO", "Budzy", "LiteraryHub"]) {
      await expect(page.locator("h3", { hasText: title })).toBeVisible();
    }
  });
});

test("sitemap lists the case studies", async ({ request }) => {
  const body = await (await request.get("/sitemap.xml")).text();
  expect(body).toContain("/work/mindex");
  expect(body).toContain("/work/literaryhub");
  expect(body).not.toContain("/work/emberbyte");
  expect(body).not.toContain("/work/budzy");
});

test("open graph image is declared", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("meta[property='og:image']")).toHaveCount(1);
});

test.describe("axe", () => {
  test.use({ reducedMotion: "reduce" });

  for (const theme of ["light", "dark"] as const) {
    for (const path of ["/", "/work/mindex", "/work/literaryhub"]) {
      test(`${path} has no serious violations in ${theme}`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem("kb-theme", t), theme);
        await page.goto(path);
        // The header is white text with mix-blend-mode: difference, which inverts
        // against whatever is behind it. axe cannot compute blend modes and reads it
        // as white on off-white, so the header skips the contrast rule only; every
        // other rule still runs on it. Real contrast was checked in both themes.
        const body = await new AxeBuilder({ page }).exclude("header").analyze();
        const header = await new AxeBuilder({ page })
          .include("header")
          .disableRules(["color-contrast"])
          .analyze();
        const bad = [...body.violations, ...header.violations].filter(
          (v) => v.impact === "serious" || v.impact === "critical",
        );
        expect(bad.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
      });
    }
  }
});
