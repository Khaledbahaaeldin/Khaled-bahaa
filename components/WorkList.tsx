"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/content/projects";
import { ease, prefersReducedMotion } from "@/lib/motion";
import { ProjectRow } from "./ProjectRow";

export function WorkList() {
  const root = useRef<HTMLDivElement>(null);
  const featured = projects.filter((p) => p.kind !== "minor");

  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 72%", once: true },
        });
        tl.fromTo(
          row.querySelectorAll("[data-reveal]"),
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.9, ease, stagger: 0.07 },
        ).fromTo(
          row.querySelector("[data-row-title]"),
          { yPercent: 110, opacity: 1 },
          { yPercent: 0, duration: 1.3, ease: "power4.out" },
          0.1,
        );

        const parallax = row.querySelector("[data-parallax]");
        if (parallax) {
          gsap.fromTo(
            parallax,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root}>
      {featured.map((project, i) => (
        <ProjectRow key={project.slug} project={project} index={i} />
      ))}
    </div>
  );
}
