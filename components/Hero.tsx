"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import type { MarkSlug } from "@/lib/marks";
import { ease, prefersReducedMotion, whenLoaded } from "@/lib/motion";
import { LiveClock } from "./LiveClock";
import { HeroField } from "./HeroField";

const works = projects.filter((p) => p.kind !== "minor");

/** Words that rise out of their own line. Plain text to a screen reader. */
function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => (
    <span key={i}>
      <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
        <span data-hero-name className="inline-block">
          {word}
        </span>
      </span>{" "}
    </span>
  ));
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = whenLoaded(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-hero-name]",
          { yPercent: 110, opacity: 1 },
          { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.035 },
        );
        gsap.fromTo(
          "[data-reveal]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8, ease, stagger: 0.06, delay: 0.35 },
        );
      }, root);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  // Left alone, the field works through the list by itself.
  useEffect(() => {
    if (held || prefersReducedMotion()) return;
    const id = setInterval(() => setActive((i) => (i + 1) % works.length), 3800);
    return () => clearInterval(id);
  }, [held]);

  const point = (i: number) => {
    setActive(i);
    setHeld(true);
  };

  return (
    <section
      ref={root}
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden px-6 pb-8 pt-28 md:px-10 md:pb-10"
    >
      <HeroField mark={works[active].slug as MarkSlug} tint={held ? works[active].accent : null} />

      <h1 className="relative text-[clamp(2.125rem,5.4vw,6.25rem)] font-medium leading-[1.02] tracking-[-0.045em]">
        <span className="block">
          <Words>{profile.name}</Words>
        </span>
        <span className="block max-w-[15ch] text-muted">
          <Words>{profile.headline}</Words>
        </span>
      </h1>

      <div data-reveal className="relative mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 md:mt-14">
        <ul
          aria-label="Things I've built"
          className="-mx-2 flex flex-wrap"
          onPointerLeave={() => setHeld(false)}
          onBlur={() => setHeld(false)}
        >
          {works.map((p, i) => (
            <li key={p.slug}>
              <a
                href={`#${p.slug}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && point(i)}
                onFocus={() => point(i)}
                className={`press flex h-11 items-center px-2 text-[15px] sm:text-base md:px-3 md:text-lg ${i === active ? "text-fg" : "text-muted"}`}
              >
                {p.title}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <LiveClock />
        </div>
      </div>
    </section>
  );
}
