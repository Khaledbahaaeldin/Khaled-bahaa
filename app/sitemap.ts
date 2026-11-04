import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = projects
    .filter((p) => p.kind === "case-study")
    .map((p) => ({ url: `${siteUrl}/work/${p.slug}` }));
  return [{ url: siteUrl }, ...caseStudies];
}
