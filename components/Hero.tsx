"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { profile } from "@/content/profile";
import { ease, prefersReducedMotion, whenLoaded } from "@/lib/motion";
import { LiveClock } from "./LiveClock";
import { HeroField } from "./HeroField";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const cancel = whenLoaded(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-hero-name]",
          { yPercent: 110, opacity: 1 },
          { yPercent: 0, duration: 1.5, ease: "power4.out", delay: 0.1 },
        );
        gsap.fromTo(
          "[data-reveal]",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 1, ease, stagger: 0.1, delay: 0.45 },
        );
      }, root);
    });
    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-svh flex-col justify-between overflow-hidden px-6 pt-28 md:px-10"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <p
          data-reveal
          className="max-w-[22ch] text-2xl leading-[1.15] tracking-tight md:text-4xl"
        >
          {profile.headline}
        </p>
        <div data-reveal className="flex flex-col gap-1 md:items-end md:text-right">
          <span className="label">Software engineer</span>
          <span className="label">Production AI · Open source</span>
          <LiveClock />
        </div>
      </div>

      <HeroField />

      <div className="-mx-6 border-b border-fg md:-mx-10">
        <div className="h-[0.82em] overflow-hidden px-6 text-[calc((100vw-3rem)/7.8)] md:px-10 md:text-[calc((100vw-5rem)/7.8)]">
          <h1
            data-hero-name
            className="whitespace-nowrap text-[1em] font-medium leading-none tracking-[-0.055em]"
          >
            {profile.name}
          </h1>
        </div>
      </div>
    </section>
  );
}
