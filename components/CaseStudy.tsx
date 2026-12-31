import type { CSSProperties } from "react";
import Link from "next/link";
import type { Project } from "@/content/types";
import { projects } from "@/content/projects";
import { MindexArchitecture } from "./diagrams/MindexArchitecture";
import { LiteraryHubPipeline } from "./diagrams/LiteraryHubPipeline";
import { TransitionLink } from "./TransitionLink";

function Diagram({ slug }: { slug: Project["slug"] }) {
  if (slug === "mindex") return <MindexArchitecture />;
  if (slug === "literaryhub") return <LiteraryHubPipeline />;
  return null;
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line px-6 py-12 md:grid-cols-12 md:px-10 md:py-16">
      <h2 className="label md:col-span-3">{label}</h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const copy = project.caseStudy!;
  const caseStudies = projects.filter((p) => p.kind === "case-study");
  const index = caseStudies.findIndex((p) => p.slug === project.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const titleSize = `calc((100vw - 4rem) / ${(project.title.length * 0.55).toFixed(2)})`;

  return (
    <article style={{ "--accent": project.accent } as CSSProperties}>
      <header className="flex min-h-[78svh] flex-col justify-between pt-28">
        <div className="flex flex-col gap-10 px-6 md:flex-row md:justify-between md:px-10">
          <div className="flex flex-col gap-6">
            <Link href="/#work" className="label hover:text-fg">
              ← All work
            </Link>
            <p className="max-w-[28ch] text-2xl leading-[1.15] tracking-tight md:text-4xl">
              {project.summary}
            </p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2 self-start">
            <dt className="label">Role</dt>
            <dd>{project.role}</dd>
            <dt className="label">Year</dt>
            <dd>{project.year}</dd>
            <dt className="label">Focus</dt>
            <dd>{project.disciplines.join(" · ")}</dd>
          </dl>
        </div>

        <div className="border-b border-fg">
          <div
            className={`${/[gjpqy]/.test(project.title) ? "h-[1.02em]" : "h-[0.82em]"} overflow-hidden px-6 md:px-10`}
            style={{ fontSize: titleSize, viewTransitionName: "project-title" }}
          >
            <h1 className="whitespace-nowrap font-medium leading-none tracking-[-0.055em]">
              {project.title}
            </h1>
          </div>
        </div>
      </header>

      <Section label="The problem">
        <p className="max-w-[34ch] text-3xl leading-[1.2] tracking-tight md:text-5xl">
          {copy.problem}
        </p>
      </Section>

      <Section label="Role and scope">
        <ul className="grid gap-4 md:grid-cols-2">
          {project.facts.map((fact) => (
            <li key={fact} className="border-t border-line pt-4 text-lg leading-snug">
              {fact}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Architecture">
        <Diagram slug={project.slug} />
      </Section>

      <Section label="Key decisions">
        <ol className="grid gap-10">
          {copy.decisions.map((d, i) => (
            <li key={d.title} className="grid gap-3 md:grid-cols-12 md:gap-6">
              <span className="label md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl tracking-tight md:col-span-4">{d.title}</h3>
              <p className="text-muted md:col-span-7">{d.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Outcomes">
        <ul className="grid gap-6">
          {copy.outcomes.map((o) => (
            <li key={o} className="flex items-start gap-4 text-2xl leading-snug tracking-tight">
              <span
                aria-hidden="true"
                className="mt-3 h-2 w-2 shrink-0 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              {o}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Stack">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-4 py-1.5 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <footer data-row className="group relative border-t border-line" data-cursor="view" data-cursor-label="Next">
        <div className="flex items-center justify-between px-6 pb-4 pt-8 md:px-10">
          <span className="label">Next project</span>
          <span className="label">{next.year}</span>
        </div>
        <div className="h-[1em] overflow-hidden px-6 md:px-10" style={{ fontSize: "min(15vw, 9rem)" }}>
          <div data-row-title className="whitespace-nowrap font-medium leading-none tracking-[-0.055em]">
            <TransitionLink
              href={`/work/${next.slug}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {next.title}
            </TransitionLink>
          </div>
        </div>
      </footer>
    </article>
  );
}
