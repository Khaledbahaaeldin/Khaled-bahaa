import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { timeline } from "@/content/timeline";

const find = (slug: string) => projects.find((p) => p.slug === slug)!;

describe("content pinned to the design spec", () => {
  it("lists projects in the spec order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "emberbyte",
      "budzy",
      "mindex",
      "literaryhub",
      "translation-platform",
    ]);
  });

  it("emberbyte is a card with repo and site links", () => {
    const e = find("emberbyte");
    expect(e.kind).toBe("card");
    expect(e.accent).toBe("#FF7A3D");
    const hrefs = (e.links ?? []).map((l) => l.href);
    expect(hrefs).toContain("https://github.com/Khaledbahaaeldin/Emberbyte");
    expect(hrefs).toContain("https://emberbyte-site.vercel.app");
  });

  it("budzy is a card with repo and site links, repo first", () => {
    const b = find("budzy");
    expect(b.kind).toBe("card");
    expect(b.accent).toBe("#006972");
    expect(b.caseStudy).toBeUndefined();
    expect(b.links).toEqual([
      { label: "Repository", href: "https://github.com/Khaledbahaaeldin/Budzy" },
      { label: "Website", href: "https://budzy.vercel.app" },
    ]);
  });

  it("budzy credits BudBuddy and is honest about what was tested", () => {
    const b = find("budzy");
    expect(b.summary).toContain("BudBuddy");
    const text = b.facts.join(" ");
    expect(text).toContain("Buds2 Pro and Soundcore Liberty 5; the other models still need testers");
    expect(JSON.stringify(b)).not.toMatch(/download/i);
  });

  it("only emberbyte and budzy are Bahaa Labs products", () => {
    expect(projects.filter((p) => p.maker === "Bahaa Labs").map((p) => p.slug)).toEqual(["emberbyte", "budzy"]);
  });

  it("mindex and literaryhub are case studies; only mindex has a live site", () => {
    for (const slug of ["mindex", "literaryhub"]) {
      const p = find(slug);
      expect(p.kind).toBe("case-study");
      if (slug === "literaryhub") expect(p.links).toBeUndefined();
      expect(p.caseStudy).toBeDefined();
    }
  });

  it("mindex links to its live site", () => {
    expect(find("mindex").links).toEqual([{ label: "Website", href: "https://www.mindexio.com" }]);
  });

  it("the translation platform is a minor item", () => {
    expect(find("translation-platform").kind).toBe("minor");
  });

  it("mindex facts carry the CV numbers", () => {
    const text = find("mindex").facts.join(" ");
    for (const needle of ["85,000+", "295", "29 router", "6 services"]) {
      expect(text).toContain(needle);
    }
  });

  it("literaryhub facts carry the CV numbers", () => {
    const text = find("literaryhub").facts.join(" ");
    for (const needle of ["92%", "Rouge F1 0.95", "5 AI models"]) {
      expect(text).toContain(needle);
    }
  });

  it("contains nothing the spec forbids", () => {
    const everything = JSON.stringify({ projects, profile, timeline });
    expect(everything).not.toMatch(/monofix|khaled-bahaaeldin|\+20|109 695|6\.html/i);
  });

  it("profile uses the correct public handles", () => {
    expect(profile.github).toBe("https://github.com/Khaledbahaaeldin");
    expect(profile.linkedin).toBe("https://linkedin.com/in/Khaledbahaaeldin");
    expect(profile.email).toBe("khaled.b.20251@gmail.com");
  });

  it("timeline has the four roles including teaching", () => {
    expect(timeline.map((t) => t.org)).toEqual([
      "Mindex IO",
      "Alamein International University",
      "Virginia Tech",
      "Louisville Automation & Robotics Research Institute",
    ]);
    expect(timeline[1].role).toContain("Teaching Assistant");
  });
});
