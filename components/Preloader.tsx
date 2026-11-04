"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { profile } from "@/content/profile";

/**
 * One-time intro: a counter climbs to 100, the numerals lift away, and the
 * panel wipes up to reveal the page. It only renders (via CSS) when motion is
 * allowed and the intro has not played this session; the boot script decides.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("motion-ok") || html.classList.contains("kb-loaded")) return;

    const finish = () => {
      html.classList.add("kb-loaded");
      try {
        sessionStorage.setItem("kb-seen", "1");
      } catch {}
      window.dispatchEvent(new Event("kb:loaded"));
    };

    const state = { n: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo("[data-pl-in]", { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.08 }, 0.1)
        .to(
          state,
          {
            n: 100,
            duration: 1.9,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(state.n)).padStart(3, "0");
            },
          },
          0.1,
        )
        .to(bar.current, { scaleX: 1, duration: 1.9, ease: "power2.inOut" }, 0.1)
        .to("[data-pl-in]", { yPercent: -110, duration: 0.7, ease: "power3.in", stagger: 0.05 }, 2.15)
        .to(root.current, { yPercent: -100, duration: 1, ease: "power4.inOut" }, 2.6);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader fixed inset-0 z-[100] bg-bg text-fg"
    >
      <div className="flex h-full flex-col justify-between px-6 py-6 md:px-10 md:py-8">
        <div className="flex justify-between text-sm">
          <div className="overflow-hidden">
            <span data-pl-in className="block">{profile.name}</span>
          </div>
          <div className="overflow-hidden">
            <span data-pl-in className="label block">Portfolio · 2026</span>
          </div>
        </div>
        <div>
          <div className="h-[0.82em] overflow-hidden text-[26vw] md:text-[18vw]">
            <span
              ref={count}
              data-pl-in
              className="block font-medium leading-none tracking-[-0.055em] tabular-nums"
            >
              000
            </span>
          </div>
          <div className="mt-4 h-px w-full bg-line">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-fg" />
          </div>
        </div>
      </div>
    </div>
  );
}
