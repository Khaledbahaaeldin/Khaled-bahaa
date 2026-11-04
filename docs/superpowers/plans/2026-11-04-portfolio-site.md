# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Khaled Bahaaeldin's monochrome, animated portfolio (Next.js on Vercel) with a type-first hero, an Emberbyte card, and Mindex and LiteraryHub case-study pages.

**Architecture:** A Next.js App Router site. All copy and facts live in typed content modules, so tests can pin them. Theme is CSS variables toggled by a `data-theme` attribute. GSAP and Lenis handle motion behind a reduced-motion gate. Case studies are separate routes entered through a View Transitions link.

**Tech Stack:** Next.js (App Router) + TypeScript, Tailwind CSS, GSAP, Lenis, Vitest, Playwright, Vercel.

**Spec:** `docs/portfolio-design.md`. Read it before starting; the CV facts in its "Case-study source material" section are the only allowed copy source.

Project root: `portfolio/`, a new git repo. The execution session places it in the folder Khaled chooses.

## Global Constraints

- Monochrome UI in light and dark; color appears only from project accents. Emberbyte accent is `#FF7A3D`.
- GitHub handle is `Khaledbahaaeldin` everywhere (never `khaled-bahaaeldin`).
- Public contact is only: email `khaled.b.20251@gmail.com`, LinkedIn `https://linkedin.com/in/Khaledbahaaeldin`, GitHub `https://github.com/Khaledbahaaeldin`, Emberbyte site `https://emberbyte-site.vercel.app`. No phone number in any page, metadata or markup. No Monofix. Nothing from 6.html.
- No invented metrics; no mocked product screenshots. Mindex copy uses only the spec's facts.
- Project order: Emberbyte, Mindex, LiteraryHub. The Translation platform is a small "More work" item.
- Every animation has a reduced-motion fallback. Custom cursor on fine pointers only.
- Accessibility: skip link, visible focus, AA contrast in both themes.
- Hosting: GitHub repo to Vercel, default `*.vercel.app` address; the site URL comes from one env var, `NEXT_PUBLIC_SITE_URL`.

## Review Focus

1. JavaScript disabled or slow: all text content renders server-side and is readable without GSAP running.
2. Direct visit and refresh of `/work/mindex` and `/work/literaryhub`, plus the back button after a transition, land correctly with scroll restored.
3. Theme: no flash of the wrong theme on first paint; stored choice beats system preference; toggle works with keyboard.
4. Phone-width (320px) layout: giant hero name never causes horizontal scroll; touch devices show no custom cursor.
5. Unknown route shows a styled 404 that links home; the downloadable CV link works and is a PDF.

---

### Task 1: Scaffold, tooling and design tokens

**Files:**
- Create: `portfolio/` via `npx create-next-app@latest portfolio --ts --app --tailwind --eslint --no-src-dir`
- Create: `portfolio/vitest.config.ts`, `portfolio/playwright.config.ts`, `portfolio/app/globals.css`, `portfolio/.env.example`
- Modify: `portfolio/package.json` (scripts `test`, `test:e2e`)
- Test: `portfolio/tests/e2e/smoke.spec.ts`

**Interfaces:**
- Produces: CSS variables `--bg`, `--fg`, `--muted`, `--line`, `--accent` defined for `:root[data-theme="light"]` and `:root[data-theme="dark"]` in `globals.css`; light background warm off-white `#efede8` with `#111` text; dark background `#0e0e0e` with `#e8e6e0` text. `NEXT_PUBLIC_SITE_URL` read via `lib/site.ts: export const siteUrl: string` (default `http://localhost:3000`).

- [ ] **Step 1: Write the failing test** `smoke.spec.ts`: `test('home responds with a title')` loads `/` and expects the title to contain `Khaled Bahaaeldin`.
- [ ] **Step 2: Run** `npx playwright test smoke` — Expected: FAIL (title is the scaffold default).
- [ ] **Step 3:** Scaffold, install `gsap lenis`, `vitest`, `@playwright/test`; define the token variables; set the page `<title>` to `Khaled Bahaaeldin — Software Engineer` in `app/layout.tsx` metadata.
- [ ] **Step 4: Run** `npx playwright test smoke` — Expected: PASS.
- [ ] **Step 5: Commit** `chore: scaffold Next.js app with tokens and test tooling`.

### Task 2: Content modules pinned to the spec

**Files:**
- Create: `portfolio/content/types.ts`, `portfolio/content/profile.ts`, `portfolio/content/projects.ts`, `portfolio/content/timeline.ts`
- Test: `portfolio/tests/content.test.ts`

**Interfaces:**
- Produces:
  - `type Project = { slug: 'emberbyte' | 'mindex' | 'literaryhub' | 'translation-platform'; title: string; kind: 'card' | 'case-study' | 'minor'; year: string; role: string; disciplines: string[]; summary: string; accent: string; stack: string[]; facts: string[]; links?: { label: string; href: string }[] }`
  - `export const projects: Project[]` in the order Emberbyte, Mindex, LiteraryHub, translation-platform.
  - `type TimelineEntry = { org: string; role: string; period: string; points: string[] }` and `export const timeline: TimelineEntry[]` (Mindex IO, AIU Teaching Assistant, Virginia Tech, LARRI).
  - `export const profile: { name: string; headline: string; email: string; linkedin: string; github: string; location: string }`.

- [ ] **Step 1: Write the failing tests** in `content.test.ts`:
  - `projects order` expects slugs `['emberbyte','mindex','literaryhub','translation-platform']`.
  - `emberbyte is a card with repo and site links` expects `kind === 'card'` and links containing `https://github.com/Khaledbahaaeldin/Emberbyte` and `https://emberbyte-site.vercel.app`.
  - `mindex and literaryhub are case studies` expects `kind === 'case-study'` and no `links`.
  - `no forbidden strings`: JSON of all content does not match `/monofix|khaled-bahaaeldin|\+20|109 695|6\.html/i`.
  - `literaryhub facts include the spec numbers` expects facts to mention `92%`, `Rouge F1 0.95` and `5 AI models`; `mindex facts` mention `85,000+`, `295`, `29 router`, `6 services`.
- [ ] **Step 2: Run** `npx vitest run content` — Expected: FAIL (modules missing).
- [ ] **Step 3: Implement** the modules, copying values from the spec's "Case-study source material" verbatim; drafted `headline` and `summary` strings use only those facts.
- [ ] **Step 4: Run** `npx vitest run content` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: add typed content modules`.

### Task 3: Theme system

**Files:**
- Create: `portfolio/lib/theme.ts`, `portfolio/components/ThemeToggle.tsx`, `portfolio/components/ThemeScript.tsx`
- Modify: `portfolio/app/layout.tsx` (render `ThemeScript` in `<head>` and set `suppressHydrationWarning` on `<html>`)
- Test: `portfolio/tests/theme.test.ts`, `portfolio/tests/e2e/theme.spec.ts`

**Interfaces:**
- Produces: `export type Theme = 'light' | 'dark'`; `export function resolveTheme(stored: Theme | null, systemDark: boolean): Theme`; storage key `kb-theme`; `ThemeToggle()` is a button with `aria-label="Toggle theme"` that flips `data-theme` on `<html>` and stores the choice. `ThemeScript` is an inline script that sets `data-theme` before first paint.

- [ ] **Step 1: Write the failing tests:** `resolveTheme(null, true) === 'dark'`; `resolveTheme(null, false) === 'light'`; `resolveTheme('light', true) === 'light'`. E2E: with `colorScheme: 'dark'` emulation the `<html>` has `data-theme="dark"` immediately; clicking the toggle flips it and a reload keeps the choice.
- [ ] **Step 2: Run** `npx vitest run theme` — Expected: FAIL.
- [ ] **Step 3: Implement** `resolveTheme` and the toggle; `ThemeScript` reads `kb-theme` and `matchMedia('(prefers-color-scheme: dark)')` inside try/catch.
- [ ] **Step 4: Run** unit tests and `npx playwright test theme` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: add theme system without flash`.

### Task 4: Motion foundation and cursor

**Files:**
- Create: `portfolio/lib/motion.ts`, `portfolio/components/SmoothScroll.tsx`, `portfolio/components/Cursor.tsx`
- Modify: `portfolio/app/layout.tsx` (mount `SmoothScroll` and `Cursor`)
- Test: `portfolio/tests/motion.test.ts`, `portfolio/tests/e2e/motion.spec.ts`

**Interfaces:**
- Produces: `export function prefersReducedMotion(): boolean` (false when `window` is undefined); `export const ease = 'power3.out'`; `SmoothScroll({ children })` starts Lenis only when motion is allowed and tears it down on unmount; `Cursor()` renders a 28px ring with a center dot, follows the pointer with GSAP `quickTo`, and renders nothing when `(pointer: coarse)` matches or reduced motion is on. The cursor ring has `data-cursor` and grows when hovering elements marked `data-cursor="view"`.

- [ ] **Step 1: Write the failing tests:** `prefersReducedMotion()` returns true when `matchMedia` is mocked to match `(prefers-reduced-motion: reduce)`, false otherwise. E2E: with a coarse-pointer emulation (`hasTouch: true`) `[data-cursor-ring]` is not in the DOM; with reduced motion, `html` does not get Lenis' `lenis` class.
- [ ] **Step 2: Run** `npx vitest run motion` — Expected: FAIL.
- [ ] **Step 3: Implement** the helpers and components.
- [ ] **Step 4: Run** unit tests and `npx playwright test motion` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: add smooth scroll, cursor and reduced-motion gate`.

### Task 5: Header and type-first hero

**Files:**
- Create: `portfolio/components/Header.tsx`, `portfolio/components/Hero.tsx`, `portfolio/components/SkipLink.tsx`
- Modify: `portfolio/app/page.tsx`
- Test: `portfolio/tests/e2e/hero.spec.ts`

**Interfaces:**
- Consumes: `profile` from Task 2, `ThemeToggle` from Task 3.
- Produces: `Header()` with name, a circled ↓ link to `#work`, nav links About (`#about`), Contact (`#contact`) and the theme toggle (no Writing link at launch); `Hero()` renders `<h1>` with the name in oversized type cropped by a bottom hairline, one `profile.headline` sentence, and a load animation (name rises into place; skipped under reduced motion). `SkipLink()` is the first focusable element, targeting `#main`.

- [ ] **Step 1: Write the failing tests:** the `<h1>` contains `Khaled`; the first Tab press focuses `Skip to content`; at a 320px viewport `document.documentElement.scrollWidth <= 320`; the page has no `Writing` link.
- [ ] **Step 2: Run** `npx playwright test hero` — Expected: FAIL.
- [ ] **Step 3: Implement** with fluid type (`clamp()` based), the hairline as a bordered container with `overflow: hidden`, and the GSAP entrance.
- [ ] **Step 4: Run** `npx playwright test hero` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: add header and type-first hero`.

### Task 6: Work list, Emberbyte card and More work

**Files:**
- Create: `portfolio/components/WorkList.tsx`, `portfolio/components/ProjectRow.tsx`, `portfolio/components/MoreWork.tsx`, `portfolio/public/images/emberbyte-home.png`, `portfolio/public/images/emberbyte-themes.png`
- Modify: `portfolio/app/page.tsx`
- Test: `portfolio/tests/e2e/work.spec.ts`

**Interfaces:**
- Consumes: `projects` from Task 2, `Cursor` hover from Task 4.
- Produces: `WorkList()` renders each non-minor project as a row (title, year, disciplines, boxed-arrow button) with `data-cursor="view"`; Emberbyte's row links out to the repo with `target="_blank" rel="noopener"` and shows its two real screenshots (downloaded from the repo's `fastlane/metadata/android/en-US/images/phoneScreenshots/1_home.png` and `5_themes.png`) and a second link to the Emberbyte site; Mindex and LiteraryHub rows link to `/work/mindex` and `/work/literaryhub`. `MoreWork()` lists the Translation platform as a small item. The Emberbyte accent is applied via the project's `accent` value and nowhere else in the UI chrome.

- [ ] **Step 1: Write the failing tests:** three project rows appear in the order Emberbyte, Mindex, LiteraryHub; the Emberbyte row's link `href` is `https://github.com/Khaledbahaaeldin/Emberbyte` and opens in a new tab; Mindex and LiteraryHub links go to their routes; the Translation platform appears under "More work".
- [ ] **Step 2: Run** `npx playwright test work` — Expected: FAIL.
- [ ] **Step 3: Implement** the components with scroll-triggered reveals (GSAP ScrollTrigger, skipped under reduced motion); every `<img>` has alt text.
- [ ] **Step 4: Run** `npx playwright test work` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: add work list with Emberbyte card`.

### Task 7: Case-study template, routes and transition

**Files:**
- Create: `portfolio/app/work/[slug]/page.tsx`, `portfolio/components/CaseStudy.tsx`, `portfolio/components/TransitionLink.tsx`, `portfolio/components/diagrams/MindexArchitecture.tsx`, `portfolio/components/diagrams/LiteraryHubPipeline.tsx`, `portfolio/app/not-found.tsx`
- Modify: `portfolio/components/ProjectRow.tsx` (use `TransitionLink` for case-study rows)
- Test: `portfolio/tests/e2e/casestudy.spec.ts`

**Interfaces:**
- Consumes: `projects` and `Project` from Task 2.
- Produces: `generateStaticParams()` returning the slugs whose `kind === 'case-study'`; `CaseStudy({ project }: { project: Project })` renders sections in this order: problem, role, architecture diagram, key decisions, outcomes, stack, next project link. `TransitionLink(props: { href: string; children: ReactNode; className?: string })` calls `document.startViewTransition` when it exists and motion is allowed, else navigates normally. `MindexArchitecture()` is an inline SVG drawn in site tokens (clients, 6 Docker services, Celery + Redis queue, PostgreSQL and ChromaDB) that draws in on scroll. `LiteraryHubPipeline()` shows the author upload pipeline through the five models. Diagrams contain only the components named in the spec's facts, with `role="img"` and a text `aria-label`.

- [ ] **Step 1: Write the failing tests:** `/work/mindex` shows an `<h1>` `Mindex IO` and text `295`; `/work/literaryhub` shows `92%`; `/work/emberbyte` returns the 404 page; direct load of `/work/mindex` works; navigating from home and pressing back returns to `/` with the work list in view.
- [ ] **Step 2: Run** `npx playwright test casestudy` — Expected: FAIL.
- [ ] **Step 3: Implement** the routes, template and diagrams; copy for problem/decisions/outcomes is drafted only from the spec's facts and marked in a `// REVIEW COPY` comment for Khaled's review.
- [ ] **Step 4: Run** `npx playwright test casestudy` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: add case-study pages, diagrams and transitions`.

### Task 8: About, Contact and CV download

**Files:**
- Create: `portfolio/components/About.tsx`, `portfolio/components/Contact.tsx`, `portfolio/public/images/khaled.jpg`, `portfolio/public/Khaled_Bahaa_NOV2026_CV.pdf`
- Modify: `portfolio/app/page.tsx`
- Test: `portfolio/tests/e2e/about-contact.spec.ts`

**Interfaces:**
- Consumes: `timeline`, `profile` from Task 2.
- Produces: `About()` renders a short story, the portrait (`khaled.jpg`, copied from Khaled's supplied photo, shown small with a CSS grayscale treatment and descriptive alt text), the `timeline` entries including the Teaching Assistant role. `Contact()` has a `mailto:` link, LinkedIn, GitHub, and a download link to `/Khaled_Bahaa_NOV2026_CV.pdf` (copied from `C:\Users\Khaled\Downloads\Khaled_Bahaa_NOV2026_CV.pdf`). No form.

- [ ] **Step 1: Write the failing tests:** the page text contains `Teaching Assistant`; the contact `mailto:` href is `mailto:khaled.b.20251@gmail.com`; no element has an `href` or text matching `tel:` or `+20`; fetching `/Khaled_Bahaa_NOV2026_CV.pdf` returns 200 with `application/pdf`; the portrait has non-empty alt text.
- [ ] **Step 2: Run** `npx playwright test about-contact` — Expected: FAIL.
- [ ] **Step 3: Implement** the components. Stop and ask Khaled before publishing the PDF if it still contains his phone number (the spec asks him to confirm).
- [ ] **Step 4: Run** `npx playwright test about-contact` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: add about, contact and CV download`.

### Task 9: SEO, accessibility, performance and deploy

**Files:**
- Create: `portfolio/app/opengraph-image.tsx`, `portfolio/app/robots.ts`, `portfolio/app/sitemap.ts`, `portfolio/README.md`
- Modify: `portfolio/app/layout.tsx` (metadata base from `siteUrl`)
- Test: `portfolio/tests/e2e/a11y-seo.spec.ts`

**Interfaces:**
- Consumes: `siteUrl` from Task 1, `projects` from Task 2.
- Produces: metadata with `metadataBase: new URL(siteUrl)`, title, description and Open Graph image; `sitemap()` lists `/` and each case-study route.

- [ ] **Step 1: Write the failing tests:** the page has exactly one `<h1>`; a no-JS render (`javaScriptEnabled: false`) still shows the headline and the three project titles; `/sitemap.xml` includes `/work/mindex`; `og:image` meta tag is present; install `@axe-core/playwright` and assert zero serious or critical violations on `/` and `/work/mindex` in both themes.
- [ ] **Step 2: Run** `npx playwright test a11y-seo` — Expected: FAIL.
- [ ] **Step 3: Implement** the metadata files; fix any axe findings (contrast, labels, focus order).
- [ ] **Step 4: Run** the full suite `npx vitest run && npx playwright test` — Expected: all PASS; run `npx lighthouse http://localhost:3000 --only-categories=performance,accessibility --quiet` against `next start` and record scores in the README (target 90+).
- [ ] **Step 5: Commit** `feat: add SEO, accessibility checks and README`; then ask Khaled before pushing to GitHub and connecting the repo to Vercel.
