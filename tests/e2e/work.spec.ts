import { test, expect, type Page } from "@playwright/test";

const absoluteTop = (page: Page, selector: string) =>
  page.evaluate((s) => document.querySelector(s)!.getBoundingClientRect().top + window.scrollY, selector);

async function scrollTo(page: Page, y: number) {
  // Smooth scroll resets the position when it starts, so wait for it first.
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(400);
}

test("Bahaa Labs holds exactly its two products", async ({ page }) => {
  await page.goto("/");
  const stage = page.locator("section[aria-labelledby='labs-title']");
  await expect(stage.locator("h2")).toHaveText("Bahaa Labs");
  await expect(stage.locator("h3")).toHaveText(["Emberbyte", "Budzy"]);
  await expect(page.locator("#work article h3")).toHaveText(["Mindex IO", "LiteraryHub"]);
  await expect(page.locator("#work article")).not.toContainText(["Bahaa Labs", "Bahaa Labs"]);
});

test("Bahaa Labs is plain text, not a link", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /bahaa labs/i })).toHaveCount(0);
});

const products = [
  { slug: "emberbyte", repo: "https://github.com/Khaledbahaaeldin/Emberbyte", site: "https://emberbyte-site.vercel.app" },
  { slug: "budzy", repo: "https://github.com/Khaledbahaaeldin/Budzy", site: "https://budzy.vercel.app" },
];

for (const { slug, repo, site } of products) {
  test(`${slug} links to its site and source in new tabs`, async ({ page }) => {
    await page.goto("/");
    const product = page.locator(`[data-product='${slug}']`);
    const links = [product.getByRole("link", { name: /website/i }), product.getByRole("link", { name: /source code/i })];
    await expect(links[0]).toHaveAttribute("href", site);
    await expect(links[1]).toHaveAttribute("href", repo);
    for (const link of links) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });
}

test("budzy credits BudBuddy", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-product='budzy']")).toContainText("BudBuddy");
});

test("the Bahaa Labs name holds still while a product wipes in", async ({ page }) => {
  await page.goto("/");
  const budzy = await absoluteTop(page, "#budzy");
  const nameTop = () =>
    page.evaluate(() => document.querySelector("[data-product='budzy'] .labs-word")!.getBoundingClientRect().top);
  await scrollTo(page, budzy + 40);
  const settled = await nameTop();
  for (const part of [0.75, 0.5, 0.25]) {
    await scrollTo(page, budzy - page.viewportSize()!.height * part);
    expect(Math.abs((await nameTop()) - settled)).toBeLessThan(2);
  }
});

test("keyboard focus brings a covered product back to the top", async ({ page }) => {
  await page.goto("/");
  await scrollTo(page, (await absoluteTop(page, "#budzy")) + 40);
  await page.keyboard.press("Tab");
  await page.locator("[data-product='emberbyte'] a").first().focus();
  await expect
    .poll(() => page.evaluate(() => Math.round(document.querySelector("#emberbyte")!.getBoundingClientRect().top)))
    .toBeLessThan(4);
  const covered = await page.evaluate(() => {
    const r = document.querySelector("[data-product='emberbyte'] a")!.getBoundingClientRect();
    return !document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest("[data-product='emberbyte']");
  });
  expect(covered).toBe(false);
});

test("mindex opens its live site and both cards open their case studies", async ({ page }) => {
  await page.goto("/");
  const site = page.locator("#mindex").getByRole("link", { name: /website/i });
  await expect(site).toHaveAttribute("href", "https://www.mindexio.com");
  await expect(site).toHaveAttribute("target", "_blank");
  await expect(site).toHaveAttribute("rel", /noopener/);
  await expect(page.locator("#mindex h3 a")).toHaveAttribute("href", "/work/mindex");
  await expect(page.locator("#literaryhub h3 a")).toHaveAttribute("href", "/work/literaryhub");
});

test("project titles are really visible, not just present", async ({ page }) => {
  await page.goto("/");
  for (const slug of ["mindex", "literaryhub"]) {
    const title = page.locator(`#${slug} h3`);
    await title.scrollIntoViewIfNeeded();
    await expect.poll(() => title.evaluate((el) => {
      let o = 1;
      for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
      return o;
    })).toBeGreaterThan(0.99);
  }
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
