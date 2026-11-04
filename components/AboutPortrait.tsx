"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, whenLoaded } from "@/lib/motion";

/**
 * The portrait is the section's anchor: it stays pinned beside the story while
 * the experience scrolls past. It opens like a shutter on entry, then drifts
 * slightly slower than the page so it feels set into the layout, not pasted on.
 */
export function AboutPortrait() {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !frame.current || !img.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "power4.inOut",
          scrollTrigger: { trigger: frame.current, start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        img.current,
        { scale: 1.3, yPercent: 5 },
        {
          scale: 1.15,
          yPercent: -5,
          ease: "none",
          scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, frame);
    // Layout settles after the intro wipe; measure again once it is gone.
    const cancel = whenLoaded(() => ScrollTrigger.refresh());
    return () => {
      cancel();
      ctx.revert();
    };
  }, []);

  return (
    <figure className="w-full md:sticky md:top-24">
      <div ref={frame} className="relative aspect-[4/5] w-full overflow-hidden bg-panel md:max-h-[calc(100svh-11rem)]">
        <div ref={img} className="absolute inset-0 will-change-transform">
          <Image
            src="/images/khaled.jpg"
            alt="Portrait of Khaled Bahaaeldin, smiling in a hooded sweatshirt on a boat with a city skyline behind him"
            fill
            priority={false}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="object-cover object-[52%_50%]"
          />
        </div>
        <span className="label absolute left-3 top-3 text-white mix-blend-difference">Fig. 01</span>
      </div>
      <figcaption className="label mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
        <span>Khaled Bahaaeldin</span>
        <span>Alexandria, Egypt</span>
      </figcaption>
    </figure>
  );
}
