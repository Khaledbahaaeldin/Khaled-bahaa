"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ease, prefersReducedMotion } from "@/lib/motion";

/**
 * Wraps an inline SVG diagram. Elements marked `data-draw` (lines, paths) draw
 * in and elements marked `data-node` fade up when the figure scrolls into view.
 */
export function DiagramFrame({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
      tl.fromTo(
        "[data-node]",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease, stagger: 0.08 },
      );
      gsap.utils.toArray<SVGGeometryElement>("[data-draw]").forEach((el, i) => {
        const length = el.getTotalLength();
        el.style.strokeDasharray = `${length}`;
        tl.fromTo(
          el,
          { strokeDashoffset: length, opacity: 1 },
          { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
          0.25 + i * 0.07,
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <figure ref={ref} className="m-0">
      <div role="img" aria-label={label} className="overflow-x-auto">
        <div className="min-w-[640px]">{children}</div>
      </div>
      <figcaption className="label mt-4">{caption}</figcaption>
    </figure>
  );
}
