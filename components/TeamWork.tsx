import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { shapes } from "@/lib/marks";
import { Arrow } from "./Arrow";
import { Reveal } from "./Reveal";
import { TransitionLink } from "./TransitionLink";

function MindexWindow() {
  const shot = "absolute inset-0 h-full w-full object-cover object-left-top";
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden">
      <Image
        src="/images/mindex-light.png"
        alt="Mindex home screen: a greeting and a box to ask anything about your documents"
        width={1440}
        height={900}
        sizes="(min-width: 768px) 60vw, 90vw"
        className={shot}
      />
      <Image
        src="/images/mindex-app.png"
        alt="The same Mindex screen in its dark theme"
        width={1886}
        height={960}
        sizes="(min-width: 768px) 60vw, 90vw"
        className={`theme-dark-shot ${shot}`}
      />
    </div>
  );
}

/** The open book the hero draws, set in the same dots. */
function BookMark() {
  const { fill, cut } = shapes.literaryhub;
  return (
    <div className="flex aspect-[16/10] h-full w-full items-center justify-center bg-panel md:aspect-auto">
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="w-[58%] transition-transform duration-500 ease-(--ease-snap) group-hover:scale-[1.04] md:w-[78%]"
      >
        <defs>
          <pattern id="book-dots" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="3" fill="var(--accent)" />
          </pattern>
          <mask id="book-mask">
            {fill.map((d) => <path key={d} d={d} fill="#fff" />)}
            {cut?.map((d) => <path key={d} d={d} fill="#000" />)}
          </mask>
        </defs>
        <rect width="200" height="200" fill="url(#book-dots)" mask="url(#book-mask)" />
      </svg>
    </div>
  );
}

function Card({ project, visual, className }: { project: Project; visual: ReactNode; className: string }) {
  const site = project.links?.find((l) => l.label === "Website");
  return (
    <article
      id={project.slug}
      data-row
      className={`group relative flex scroll-mt-28 flex-col ${className}`}
      style={{ "--accent": project.accent } as CSSProperties}
    >
      <div data-reveal className="tray flex flex-1 flex-col">
        <div className="inlay flex-1">{visual}</div>
      </div>
      <div data-reveal className="flex flex-col gap-3 px-2 pt-6">
        <h3 data-row-title className="w-fit text-3xl font-medium tracking-[-0.035em] md:text-4xl">
          <TransitionLink href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </TransitionLink>
        </h3>
        <p className="max-w-[46ch] text-lg leading-snug text-muted">{project.summary}</p>
        <p className="label">
          {project.role}. {project.highlights.join(", ")}.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-5 text-[15px]">
          <span aria-hidden="true" className="pill bg-fg font-medium text-bg">
            Read the case study
            <span className="well">
              <Arrow />
            </span>
          </span>
          {site && (
            <a
              href={site.href}
              target="_blank"
              rel="noopener"
              aria-label={`Open the ${project.title} website`}
              className="press relative z-10 flex h-11 items-center underline decoration-1 underline-offset-4"
            >
              Website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function TeamWork() {
  const find = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;
  const minor = projects.filter((p) => p.kind === "minor");

  return (
    <section id="work" aria-labelledby="work-title">
      <Reveal className="mx-auto max-w-[1600px] px-6 pb-24 pt-28 md:px-10 md:pb-36 md:pt-40">
        <h2 id="work-title" data-reveal className="max-w-[16ch] text-4xl font-medium leading-[1.04] tracking-[-0.04em] md:text-7xl">
          Work with a team
        </h2>
        <div className="mt-12 grid gap-16 md:mt-20 md:grid-cols-12 md:gap-8">
          <Card project={find("mindex")} visual={<MindexWindow />} className="md:col-span-8" />
          <Card project={find("literaryhub")} visual={<BookMark />} className="md:col-span-4" />
        </div>
        <h3 data-reveal className="label mt-20 md:mt-28">
          More work
        </h3>
        <ul>
          {minor.map((p) => (
            <li key={p.slug} data-reveal className="mt-4 grid gap-2 border-t border-line pt-5 md:grid-cols-12 md:gap-8">
              <span className="text-xl tracking-tight md:col-span-5">{p.title}</span>
              <span className="text-muted md:col-span-6">{p.summary}</span>
              <span className="label md:col-span-1 md:text-right">{p.year}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
