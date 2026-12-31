# Khaled Bahaaeldin — Portfolio Website: Design

Date: 2026-11-04. Status: draft for approval.
"Decided" = said by Khaled. "My call" = chosen by Claude, open to change.

## Intent

A personal portfolio, one voice (Khaled only; Monofix is out of the story). A stranger who spends five minutes on it — recruiter, hiring manager, collaborator, open-source contributor — should leave believing Khaled is a strong, current engineer who ships: a corporate lead on a production AI platform, and an open-source maintainer who cares about craft and privacy. The site is itself evidence: fluid, restrained, fast, accessible.

## Who he is (content source of truth)

Source: Khaled_Bahaa_NOV2026_CV.pdf (2 years' experience; fix CV's wrong GitHub handle: correct is `Khaledbahaaeldin`).
- Lead Software Engineer, Mindex IO (Jan 2025–present): end-to-end architecture of a production AI platform; 85K+ LOC TypeScript/TSX; Docker Compose with 6 services, 295 API endpoints across 29 router modules; Celery + Redis queues; PostgreSQL + ChromaDB dual-DB layer; fault-tolerant multimodal ingestion.
- Teaching Assistant, Alamein International University (Jan 2026–present): AIE418 Selected Topics in AI 2 and Web Programming (LLMs, RAG, agent architectures); mentoring.
- Intern, Virginia Tech (Egypt) 2023: UniRoom dormitory booking app (-70% booking time, +50% satisfaction).
- Intern, LARRI, University of Louisville 2022: TIAGo robot; 10+ ROS nodes (C++/Python), MoveIt!/OctoMap.
- Projects: Emberbyte (open source, GPL-3.0), Budzy (open source, GPL-3.0; from its repository, not the CV), LiteraryHub (graduation project, A+), Microservices Translation & Summarization Platform.
- Education: BSc CS (Software Engineering), AIU, 2020–2025. Spoken: Arabic (native), English (fluent), French (basic).
- Public contact: email khaled.b.20251@gmail.com, LinkedIn linkedin.com/in/Khaledbahaaeldin, GitHub Khaledbahaaeldin. Phone number is NOT published.

### Case-study source material (from the CV; the builder uses only this, plus the public Emberbyte and Budzy repos)

- **Mindex IO** (private, employer's product; say only what the CV says, plus the public product description: an AI document-chat platform with document viewer, page-referenced answers, voice): lead end-to-end architecture, own an 85K+ LOC TypeScript/TSX codebase across an agile team; containerized backend (Docker Compose, 6 services) serving 295 endpoints across 29 router modules with high availability; async task queues (Celery, Redis) and a dual-DB layer (PostgreSQL, ChromaDB) for intensive AI workloads and real-time state sync; fault-tolerant third-party integrations and multimodal ingestion hardened for real-world deployment. No internal names, hosts, customers or numbers beyond these.
- **LiteraryHub** (graduation project, grade A+, Sep 2024–Jun 2025): Application Services Team Lead of a team of 4; owned audio streaming, the author upload pipeline, integration tests, and QA sign-off across 5 GitHub repos; audiobook streaming on MongoDB GridFS + Node.js and the end-to-end author pipeline with an AI restricted-topics detection model; integrated 5 AI models: SDXL Turbo (covers), JAIS 13B (Arabic restricted-topic detection), T5-Small (summarization, Rouge F1 0.95), MongoDB vector search (plagiarism), gTTS (audiobooks). Survey (n=12): 92% positive sentiment, 94% recommend.
- **Microservices Translation & Summarization Platform** (Feb–Jun 2024): EN↔AR, 7 Docker services, dark-mode UI with analytics dashboard; Python, Flask, NLTK, Google Translate API, SuperTokens, MongoDB Atlas. Shown as a small "More work" item, not a case study.
- **Emberbyte**: facts from github.com/Khaledbahaaeldin/Emberbyte and its README; website emberbyte-site.vercel.app; CV adds 1,000+ automated tests, reproducible-build CI check, F-Droid-passing build, v1.0 in three weeks, 140+ downloads in two weeks.
- **Budzy** (added 2026-12-30): facts from github.com/Khaledbahaaeldin/Budzy and its README, not the CV; website budzy.vercel.app. A free Android app for Galaxy Buds and some Soundcore earbuds, and a full redesign of BudBuddy by Ben Ege Deniz. Always credit BudBuddy; never say it was built from zero. It knows 18 models, but only Galaxy Buds2 Pro and Soundcore Liberty 5 are tested on real pairs, so never claim all 18 are tested. No download counts yet.

## Goals

- Look and move like the references Khaled named: Joonas Sandell (calls it "perfect"), Francesco Michelini (also loved). Clean, with exceptional motion and UX.
- Monochrome UI in light and dark. Color is allowed only when it comes from the work and integrates cleanly (decided).
- Work for both audiences (companies, FOSS) without feeling split.
- Fast, accessible, usable on phones.

## Non-goals

- No Monofix. No phone number. Nothing from 6.html, ever.
- No skills-logo wall, no fake testimonials, no invented metrics, no mocked-up product screenshots presented as real.
- Not a blog engine at launch.

## Anti-goals (failure even if it technically works)

- Looks like a template or "AI portfolio".
- Motion that is heavy, janky, or blocks reading; motion that ignores reduced-motion preferences.
- Color that fights the monochrome system.
- Overclaiming about Mindex (private, employer-owned) or exposing anything internal.

## Decided

- Monochrome, light and dark, fluid animation, strong UX.
- First screen: "Type-first" (direction A): oversized name cropped by a hairline, tiny header, one sentence, round custom cursor.
- Projects: Emberbyte and Budzy = cards linking out to repo and website, no case study. Mindex and LiteraryHub (no public links) = full case-study pages entered by scroll/transition.
- Visuals for case studies are designed by Claude (diagrams, abstract illustration); Emberbyte and Budzy use their real public screenshots.
- Tech is handed to Claude.

## My calls (please check)

- Stack: Next.js (App Router) + TypeScript, GSAP for choreography, Lenis smooth scroll, hosted on Vercel.
- Theme: follows system preference by default, with a manual toggle; both themes designed, not inverted.
- Project order: Emberbyte, Mindex, Budzy, LiteraryHub, then the Translation platform under "More work" (Budzy's place decided by Khaled, 2026-12-30).
- Header: name + circled ↓ left; About, Writing, Contact right. "Writing" appears only when there is content (hidden at launch).
- Sections: Hero, Work, About (short story + CV timeline + Teaching), Contact. A downloadable CV link.
- Custom circular cursor on pointer devices only; native cursor on touch.
- Accent: Emberbyte orange (#FF7A3D) appears only on the Emberbyte card/cursor and Budzy's own teal (#006972) only on the Budzy card/cursor; Mindex and LiteraryHub get their own single muted accent each, chosen at build time.
- Case studies are their own routes (`/work/mindex`, `/work/literaryhub`) entered with a shared-element/page transition from the Work list; back button and deep links work; the transition is skipped under reduced motion.
- Copy: Claude drafts the hero sentence and About story from the CV facts only; Khaled reviews all copy before launch.
- Contact: a mailto plus social links, no form, no backend. Writing: nothing scaffolded.
- Optional live details (local time, "Now: Lead Engineer, Mindex IO") if they fit without clutter.
- Case-study template: problem, role, architecture diagram, key decisions, outcomes, stack.
- Accessibility: skip link, keyboard focus states, reduced-motion fallback, contrast AA minimum.
- Performance: Lighthouse 90+ target, no layout shift from animation.

## Decided in review (Khaled, 2026-11-04)

- Hosting: the site lives in a GitHub repository and deploys on Vercel. No custom domain yet; it launches on the default Vercel address, and metadata/OG URLs must be easy to change when a domain is added.
- Photo: Khaled supplied one casual portrait (smiling, grey hoodie, Chicago river boat). Use it small, in About only, in monochrome treatment that matches the site; do not put a face in the hero. Builder to confirm it looks right cropped, and Khaled may swap it later.
- CV: Khaled's updated `Khaled_Bahaa_NOV2026_CV.pdf` (correct GitHub handle `Khaledbahaaeldin`) is the downloadable CV and the content source. The CV contains a phone number; the page must not show it, and the published PDF should be the version Khaled approves for public hosting (it currently includes his phone number and military status; Khaled to confirm he is fine publishing the PDF as is).
- Mindex: say only what the CV says plus the public description as an AI document-chat platform.

## Left to the builder

Exact type choices, easing curves and durations, grid, diagram art direction, copywriting polish (using the facts above only), folder/component structure, SEO/OG image, analytics (none by default), domain wiring.

## Redesign, 31 December 2026

This replaces the page layout described above. The content rules, case-study routes and accessibility rules still apply.

- **Idea:** the parent stays and the products pass through it. Bahaa Labs is pinned at full width while each product's colour wipes in behind its name.
- **Order:** Hero, Bahaa Labs (Emberbyte, Budzy), Work with a team (Mindex IO, LiteraryHub), About, Contact.
- **Bahaa Labs:** plain text with no link or logo until it has its own site. Never call it a company. A product joins the stage by setting `maker: "Bahaa Labs"` in `content/projects.ts`, adding two screenshots and a text colour in `LabsStage.tsx`.
- **Hero:** the dot field draws a mark for each project (`lib/marks.ts`). It is monochrome until a project is pointed at.
- **Colour:** belongs to products only. The site and Bahaa Labs stay warm black and off-white.
- **Motion:** the stage works as plain sticky panels without scripts. The steady name needs a mouse; on touch the panels slide over each other. Reduced motion and short screens get no scroll effects. Theme changes open from the button for a pointer and are instant from the keyboard.
