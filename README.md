# Khaled Bahaaeldin — Portfolio

A monochrome, motion-led personal portfolio. Next.js (App Router), TypeScript, Tailwind CSS, GSAP and Lenis.

- Design: [`docs/portfolio-design.md`](docs/portfolio-design.md)
- Implementation plan: [`docs/superpowers/plans/2026-11-04-portfolio-site.md`](docs/superpowers/plans/2026-11-04-portfolio-site.md)

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests (Vitest)
npm run test:e2e   # end-to-end and accessibility tests (Playwright)
npm run build && npm start
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the deployed address (no trailing slash). It drives metadata, the sitemap and the Open Graph image.

## Where things live

| Path | What |
|:--|:--|
| `content/` | All copy and facts: `projects.ts`, `timeline.ts`, `skills.ts`, `profile.ts`. Tests pin these to the CV. |
| `components/` | Hero dot field, the Bahaa Labs stage, team work, case-study template, diagrams, About, Contact, cursor and smooth scroll. |
| `app/work/[slug]/` | Case-study routes, generated from the `case-study` entries in `content/projects.ts`. |
| `lib/` | Theme, motion helpers, view-transition helper. |
| `public/` | Portrait, Emberbyte, Mindex and Budzy screenshots, CV PDF. |

## Things to know

- **Theme** follows the system by default and remembers a manual choice (`kb-theme` in `localStorage`).
- **Motion** is skipped entirely for visitors who prefer reduced motion. Without JavaScript everything stays visible.
- **Copy marked `REVIEW COPY`** in the source was drafted from the CV and needs your approval before launch.
- **The CV PDF** in `public/` contains a phone number and military-service status. Replace it with the version you want public before deploying.
- **Case-study content** only uses facts from the CV. Mindex is a private product, so nothing internal is shown.

## Measured

Lighthouse on the production build (desktop defaults, 2026-11-04): home 95 performance / 100 accessibility / 100 best practices / 100 SEO; `/work/mindex` 98 / 100 / 100 / 100. Layout shift 0. axe reports no serious or critical issues in either theme.

## Deploy

Push to GitHub and import the repository in Vercel. Set `NEXT_PUBLIC_SITE_URL` in the project's environment variables. No other configuration is needed.
