export type ProjectSlug =
  | "emberbyte"
  | "mindex"
  | "budzy"
  | "literaryhub"
  | "translation-platform";

export type CaseStudyCopy = {
  problem: string;
  decisions: { title: string; body: string }[];
  outcomes: string[];
};

export type Project = {
  slug: ProjectSlug;
  title: string;
  kind: "card" | "case-study" | "minor";
  year: string;
  role: string;
  /** The name the product ships under. Bahaa Labs products share one stage on the home page. */
  maker?: "Bahaa Labs";
  disciplines: string[];
  summary: string;
  accent: string;
  stack: string[];
  facts: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
  caseStudy?: CaseStudyCopy;
};

export type TimelineEntry = {
  org: string;
  role: string;
  period: string;
  points: string[];
};

export type Profile = {
  name: string;
  headline: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
};
