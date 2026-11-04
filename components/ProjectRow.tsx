import type { CSSProperties } from "react";
import type { Project } from "@/content/types";
import { TransitionLink } from "./TransitionLink";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const external = project.kind === "card";
  const primary = project.links?.[0]?.href;
  const href = external ? primary! : `/work/${project.slug}`;
  const site = project.links?.find((l) => l.label === "Website");
  const number = String(index + 1).padStart(2, "0");
  const titleSize = `min(19vw, calc((100vw - 4rem) / ${(project.title.length * 0.52).toFixed(2)}))`;

  const titleLink = external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="after:absolute after:inset-0 after:content-['']"
    >
      {project.title}
    </a>
  ) : (
    <TransitionLink href={href} className="after:absolute after:inset-0 after:content-['']">
      {project.title}
    </TransitionLink>
  );

  const enter =
    "relative z-10 flex h-14 w-12 items-center justify-center rounded-lg border border-fg transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-bg hover:bg-[var(--accent)] hover:text-bg";
  const arrow = (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M4 3v7h9M10 7l3 3-3 3" />
    </svg>
  );

  return (
    <article
      data-row
      data-cursor="view"
      data-cursor-label={external ? "Open" : "View"}
      className="group relative border-t border-line"
      style={{ "--accent": project.accent } as CSSProperties}
    >
      <div className="grid gap-8 px-6 pb-10 pt-8 md:grid-cols-12 md:gap-6 md:px-10 md:pb-14 md:pt-10">
        <div data-reveal className="label flex items-start gap-3 md:col-span-2 md:flex-col md:gap-2">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
            P/{number}
          </span>
          <span>{project.year}</span>
        </div>

        <div data-reveal className="relative aspect-[16/11] overflow-hidden bg-panel md:col-span-6">
          <ProjectVisual slug={project.slug} />
        </div>

        <div className="flex flex-col justify-between gap-8 md:col-span-4">
          <div className="flex flex-col gap-4">
            <h3 data-reveal className="text-3xl font-medium tracking-tight">
              {titleLink}
            </h3>
            <p data-reveal className="max-w-[38ch] text-base leading-relaxed text-muted">
              {project.summary}
            </p>
            <ul data-reveal className="flex flex-wrap gap-x-4 gap-y-1">
              {project.highlights.map((h) => (
                <li key={h} className="label">
                  {h}
                </li>
              ))}
            </ul>
            <p data-reveal className="label">
              {project.disciplines.join(" · ")}
            </p>
          </div>

          <div data-reveal className="flex items-end justify-between gap-4">
            <span className="label">{project.role}</span>
            {site ? (
              <a
                href={site.href}
                target="_blank"
                rel="noopener"
                aria-label={`Open the ${project.title} website`}
                data-cursor="view"
                data-cursor-label="Visit"
                className={enter}
              >
                {arrow}
              </a>
            ) : (
              <span aria-hidden="true" className={enter}>
                {arrow}
              </span>
            )}
          </div>
        </div>
      </div>

      <div
        className={`${/[gjpqy]/.test(project.title) ? "h-[1em]" : "h-[0.82em]"} overflow-hidden px-6 md:px-10`}
        style={{ fontSize: titleSize }}
        aria-hidden="true"
      >
        <div data-row-title className="whitespace-nowrap font-medium leading-none tracking-[-0.055em]">
          {project.title}
        </div>
      </div>
    </article>
  );
}
