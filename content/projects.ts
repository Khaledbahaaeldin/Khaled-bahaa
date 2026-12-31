import type { Project } from "./types";

// Every number below comes from the CV, the Emberbyte repo or the Budzy repo.
// Prose marked REVIEW COPY is drafted from those facts; Khaled approves it before launch.
export const projects: Project[] = [
  {
    slug: "emberbyte",
    title: "Emberbyte",
    kind: "card",
    year: "2026",
    role: "Creator & Maintainer",
    maker: "Bahaa Labs",
    disciplines: ["Open source", "Android", "Privacy"],
    summary:
      "A free Android data-usage monitor that runs entirely on-device and asks for no internet permission.",
    accent: "#FF7A3D",
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Glance", "GitHub Actions"],
    facts: [
      "Forecasts when your data plan will run out",
      "AES-256-GCM encrypted backups with Argon2id",
      "12 themes, home-screen widgets, TalkBack and RTL support",
      "1,000+ automated tests",
      "Reproducible-build check in CI; the build passed F-Droid's own pipeline",
      "v1.0 in three weeks; 140+ downloads in the first two weeks",
    ],
    highlights: ["v1.0 in 3 weeks", "140+ downloads in 2 weeks", "No internet permission"],
    links: [
      { label: "Repository", href: "https://github.com/Khaledbahaaeldin/Emberbyte" },
      { label: "Website", href: "https://emberbyte-site.vercel.app" },
    ],
  },
  {
    // REVIEW COPY. Facts come from the Budzy repo, not the CV. Always credit BudBuddy.
    slug: "budzy",
    title: "Budzy",
    kind: "card",
    year: "2026",
    role: "Creator & Maintainer",
    maker: "Bahaa Labs",
    disciplines: ["Open source", "Android", "Bluetooth"],
    summary:
      "A free Android app that controls Galaxy Buds and Soundcore earbuds without the maker's app. Redesigned from the open-source BudBuddy.",
    accent: "#006972",
    stack: ["Kotlin", "Jetpack Compose", "Material 3 Expressive", "Glance", "Bluetooth", "GitHub Actions"],
    facts: [
      "Knows 18 earbud models: 14 Galaxy Buds and 4 Soundcore",
      "Tested on real Galaxy Buds2 Pro and Soundcore Liberty 5; the other models still need testers",
      "Music rules change the equalizer and noise control to match a song, artist or genre",
      "Experimental head gestures on some Galaxy Buds: nod to pause, shake to skip",
      "Home-screen widgets, a Quick Settings tile and four languages",
      "350+ automated tests, run by GitHub Actions on every app change",
      "GPL-3.0, with no account, ads or tracking",
    ],
    highlights: ["18 earbud models", "350+ tests", "No account or ads"],
    links: [
      { label: "Repository", href: "https://github.com/Khaledbahaaeldin/Budzy" },
      { label: "Website", href: "https://budzy.vercel.app" },
    ],
  },
  {
    slug: "mindex",
    title: "Mindex IO",
    kind: "case-study",
    year: "2025 — Present",
    role: "Lead Software Engineer",
    disciplines: ["AI platform", "Backend architecture", "Full-stack"],
    summary:
      "An AI document-chat platform in production: upload documents, ask questions, get page-referenced answers.",
    accent: "#7C8CF8",
    links: [{ label: "Website", href: "https://www.mindexio.com" }],
    stack: ["TypeScript", "Docker Compose", "Celery", "Redis", "PostgreSQL", "ChromaDB"],
    facts: [
      "Lead end-to-end architecture of a production AI platform",
      "Own an 85,000+ LOC TypeScript/TSX codebase across an agile team",
      "Containerized backend: Docker Compose, 6 services",
      "295 API endpoints across 29 router modules, built for high availability",
      "Asynchronous task queues with Celery and Redis",
      "Dual-database layer (PostgreSQL and ChromaDB) for intensive AI workloads and real-time state sync",
      "Fault-tolerant third-party API integrations and multimodal ingestion, hardened for real-world deployment",
    ],
    highlights: ["295 endpoints", "6 services", "85K+ LOC"],
    caseStudy: {
      problem:
        "People work inside documents, not chat boxes. Mindex lets them upload files and talk to them, with answers that point back to the page they came from. The hard part is keeping that fast and reliable once real users and real files show up.",
      decisions: [
        {
          title: "Keep slow work off the conversation",
          body: "Interactive requests stay in the API. Heavy AI work runs on asynchronous task queues (Celery, Redis), so one slow document never blocks someone mid-chat.",
        },
        {
          title: "Two databases, two jobs",
          body: "PostgreSQL holds application state and ChromaDB serves vector search. The dual-database layer keeps intensive AI workloads and real-time state in sync.",
        },
        {
          title: "Contain everything",
          body: "Six services run under Docker Compose, serving 295 endpoints across 29 router modules, organised so each area of the API stays small enough to reason about.",
        },
        {
          title: "Assume integrations fail",
          body: "Third-party API integrations and multimodal ingestion are fault-tolerant and hardened for real-world deployment.",
        },
      ],
      outcomes: [
        "A production AI platform with 295 API endpoints across 29 router modules",
        "An 85,000+ LOC TypeScript/TSX codebase owned end to end across an agile team",
        "A containerized backend of 6 services built for high availability",
      ],
    },
  },
  {
    slug: "literaryhub",
    title: "LiteraryHub",
    kind: "case-study",
    year: "2024 — 2025",
    role: "Application Services Team Lead",
    disciplines: ["AI", "Full-stack", "Team leadership"],
    summary:
      "An AI-powered Arabic literature platform, built as a graduation project by a team of four.",
    accent: "#C98A5B",
    stack: ["Node.js", "MongoDB", "GridFS", "SDXL Turbo", "JAIS 13B", "T5-Small", "gTTS"],
    facts: [
      "Graduation project, grade A+",
      "Co-led a team of 4 as Application Services Team Lead",
      "Owned audio streaming, the author upload pipeline, integration tests and QA sign-off across 5 GitHub repos",
      "Audiobook streaming on MongoDB GridFS and Node.js",
      "Integrated 5 AI models: SDXL Turbo (covers), JAIS 13B (Arabic restricted-topic detection), T5-Small (summarization, Rouge F1 0.95), MongoDB vector search (plagiarism), gTTS (audiobooks)",
      "Survey (n=12): 92% positive sentiment, 94% recommend",
    ],
    highlights: ["Team of 4", "5 AI models", "Grade A+"],
    caseStudy: {
      problem:
        "An Arabic literature platform where authors upload their work and readers can read it or listen to it, with AI handling the parts that are slow or hard to do by hand.",
      decisions: [
        {
          title: "Treat models as a pipeline",
          body: "Five models each own one job: SDXL Turbo for covers, JAIS 13B for Arabic restricted-topic detection, T5-Small for summaries, MongoDB vector search for plagiarism, and gTTS for audiobooks.",
        },
        {
          title: "Gate publishing with a model",
          body: "The author upload pipeline runs an AI restricted-topics detection model end to end before a work goes anywhere.",
        },
        {
          title: "Stream audio natively",
          body: "Audiobooks stream from MongoDB GridFS through Node.js, so listening starts without downloading a whole file.",
        },
        {
          title: "Own quality, not only code",
          body: "Owning integration tests and QA sign-off across 5 GitHub repos kept a four-person team shipping the same product.",
        },
      ],
      outcomes: [
        "Graded A+ as a graduation project",
        "Summarization scored Rouge F1 0.95",
        "Survey (n=12): 92% positive sentiment, 94% recommend",
      ],
    },
  },
  {
    slug: "translation-platform",
    title: "Translation & Summarization Platform",
    kind: "minor",
    year: "2024",
    role: "Architect",
    disciplines: ["Cloud-native", "Microservices"],
    summary:
      "A cloud-native English to Arabic translation and summarization platform across 7 Docker services, with a dark-mode UI and analytics dashboard.",
    accent: "#111111",
    stack: ["Python", "Flask", "NLTK", "Google Translate API", "SuperTokens", "MongoDB Atlas"],
    facts: ["7 Docker services", "Dark-mode UI and analytics dashboard"],
    highlights: ["7 services"],
  },
];
