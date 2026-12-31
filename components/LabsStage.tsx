"use client";

import { useEffect, useRef, type FocusEvent } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { hasFinePointer, prefersReducedMotion, whenLoaded } from "@/lib/motion";
import { Arrow } from "./Arrow";

type Shot = { src: string; alt: string; width: number; height: number };

const shots: Partial<Record<Project["slug"], [Shot, Shot]>> = {
  emberbyte: [
    { src: "/images/emberbyte-home.png", alt: "Emberbyte home screen showing today's data use and a quota forecast", width: 1080, height: 2340 },
    { src: "/images/emberbyte-themes.png", alt: "Emberbyte theme picker with twelve themes", width: 1080, height: 2340 },
  ],
  budzy: [
    { src: "/images/budzy-home.webp", alt: "Budzy home screen with Buds2 Pro inside a ring of three battery levels", width: 640, height: 1421 },
    { src: "/images/budzy-rules.webp", alt: "Budzy rules screen with rules for podcast, jazz and techno", width: 640, height: 1421 },
  ],
};

/** Text colour that stays readable on each product's own colour. */
const inkOn: Partial<Record<Project["slug"], string>> = { emberbyte: "#1c0d05", budzy: "#f3f8f7" };

const products = projects.filter((p) => p.maker === "Bahaa Labs");

function Phone({ shot, className }: { shot: Shot; className: string }) {
  return (
    <div
      data-phone
      className={`w-[min(36vw,25svh)] shrink-0 rounded-[min(5vw,3.2svh)] bg-[#0b0b0b] p-[min(0.9vw,0.6svh)] shadow-[0_40px_80px_-24px_rgb(0_0_0/0.35)] md:w-[min(17vw,31svh)] md:rounded-[min(2.6vw,4.4svh)] md:p-[min(0.5vw,0.8svh)] ${className}`}
    >
      <Image {...shot} alt={shot.alt} sizes="(min-width: 768px) 18vw, 36vw" className="block h-auto w-full rounded-[min(4.3vw,2.7svh)] md:rounded-[min(2.2vw,3.7svh)]" />
    </div>
  );
}

function Product({ project }: { project: Project }) {
  const [front, back] = shots[project.slug]!;
  const site = project.links!.find((l) => l.label === "Website")!;
  const repo = project.links!.find((l) => l.label === "Repository")!;
  const ink = inkOn[project.slug]!;

  return (
    <article
      data-labs-layer
      data-product={project.slug}
      className="labs-layer"
      style={{ background: project.accent, color: ink }}
    >
      <div data-labs-inner className="flex h-full flex-col px-6 pb-6 pt-24 md:px-10 md:pb-10 md:pt-28">
        {/* The parent's name again, in this product's ink, exactly where it already was. */}
        <div aria-hidden="true" className="labs-word">
          Bahaa Labs
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col md:grid md:grid-cols-12 md:items-end md:gap-6">
          <div className="relative -mx-6 min-h-0 flex-1 overflow-clip md:absolute md:-inset-x-10 md:-bottom-10 md:-top-[7svh] md:mx-0">
            <div className="flex items-start justify-center gap-[3vw] pt-5 md:gap-[1.6vw] md:pt-0">
              <Phone shot={front} className="mt-[2svh] md:mt-[2svh]" />
              <Phone shot={back} className="mt-[6svh] md:mt-[10svh]" />
            </div>
          </div>

          <div className="relative flex flex-col items-start pt-5 md:col-span-4 md:pt-0">
            <h3 className="text-[2rem] font-medium leading-none tracking-[-0.04em] md:text-[clamp(2.5rem,4.4vw,4.5rem)]">
              {project.title}
            </h3>
            <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed md:mt-5 md:max-w-[30ch] md:text-lg md:leading-snug">
              {project.summary}
            </p>
            <div className="mt-5 flex items-center gap-5 md:mt-8">
              <a
                href={site.href}
                target="_blank"
                rel="noopener"
                aria-label={`Open the ${project.title} website`}
                className="press pill text-[15px] font-medium"
                style={{ background: ink, color: project.slug === "budzy" ? "#00474d" : "#fff" }}
              >
                Open website
                <span className="well">
                  <Arrow />
                </span>
              </a>
              <a
                href={repo.href}
                target="_blank"
                rel="noopener"
                aria-label={`${project.title} source code on GitHub`}
                className="press flex h-11 items-center text-[15px] underline decoration-1 underline-offset-4"
              >
                Source
              </a>
            </div>
          </div>

          <ul className="relative hidden flex-col gap-2 text-right text-base md:col-span-3 md:col-start-10 md:flex">
            <li>{project.role}</li>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

/**
 * Bahaa Labs and its products. The layers are plain sticky panels, so they
 * stack without any script. With a mouse, each arriving panel is held still
 * inside its own edge, which makes the parent's name look fixed while the next
 * product's colour wipes up behind it.
 */
export function LabsStage() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(min-height: 600px)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const wipe = hasFinePointer();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-labs-layer]").forEach((layer) => {
        const inner = layer.querySelector("[data-labs-inner]");
        const trigger = layer.previousElementSibling;
        const arrive = { trigger, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true };
        if (wipe) gsap.fromTo(inner, { yPercent: -100 }, { yPercent: 0, ease: "none", scrollTrigger: arrive });
        layer.querySelectorAll("[data-phone]").forEach((phone, i) => {
          gsap.fromTo(
            phone,
            { yPercent: 26 + i * 16 },
            { yPercent: 0, ease: "power2.out", scrollTrigger: { ...arrive, end: "top -25%" } },
          );
        });
      });
    }, root);
    const cancel = whenLoaded(() => ScrollTrigger.refresh());
    return () => {
      cancel();
      ctx.revert();
    };
  }, []);

  // A covered panel can still take keyboard focus, so bring it to the top.
  const onFocus = (e: FocusEvent) => {
    if (!e.target.matches(":focus-visible")) return;
    const slug = e.target.closest<HTMLElement>("[data-product]")?.dataset.product;
    if (slug) document.getElementById(slug)?.scrollIntoView();
  };

  return (
    <section ref={root} aria-labelledby="labs-title" onFocusCapture={onFocus}>
      <span id="labs" className="block" />
      <div data-labs-layer className="labs-layer bg-panel">
        <div data-labs-inner className="flex h-full flex-col justify-between px-6 pb-8 pt-24 md:px-10 md:pb-10 md:pt-28">
          <h2 id="labs-title" className="labs-word">
            Bahaa Labs
          </h2>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[20ch] text-balance text-3xl leading-[1.12] tracking-[-0.03em] md:text-5xl">
              The name I build my own products under.
            </p>
            <p className="max-w-[34ch] text-base leading-relaxed text-muted md:text-lg">
              Emberbyte and Budzy are the first two. Both are free and open source, with no accounts
              and no tracking.
            </p>
          </div>
        </div>
      </div>
      <div className="labs-hold" />
      {products.map((p) => (
        <LayerWithAnchor key={p.slug} project={p} />
      ))}
    </section>
  );
}

function LayerWithAnchor({ project }: { project: Project }) {
  return (
    <>
      <span id={project.slug} className="block" />
      <Product project={project} />
      <div className="labs-hold" />
    </>
  );
}
