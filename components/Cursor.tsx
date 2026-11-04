"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ease, hasFinePointer, prefersReducedMotion } from "@/lib/motion";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("View");
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEnabled(hasFinePointer() && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current!;
    const dot = dotRef.current!;
    const disc = discRef.current!;
    document.documentElement.classList.add("has-cursor");

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });
    const rx = gsap.quickTo(ring, "x", { duration: 0.55, ease });
    const ry = gsap.quickTo(ring, "y", { duration: 0.55, ease });
    const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease });
    const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease });

    const move = (e: PointerEvent) => {
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      gsap.to([ring, dot], { opacity: 1, duration: 0.3, overwrite: "auto" });
    };

    const over = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      const on = Boolean(target);
      if (target) setLabel(target.dataset.cursorLabel ?? "View");
      gsap.to(disc, { scale: on ? 1 : 0.28, duration: 0.5, ease });
      gsap.to(dot, { scale: on ? 0.4 : 1, duration: 0.3, ease });
      gsap.to(disc.querySelector("svg"), { opacity: on ? 1 : 0, duration: 0.3 });
    };

    const leave = () => gsap.to([ring, dot], { opacity: 0, duration: 0.3 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  const text = `${label.toUpperCase()} · `.repeat(3);

  return (
    <>
      <div
        ref={ringRef}
        data-cursor-ring
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[96px] w-[96px] text-white mix-blend-difference"
      >
        <div
          ref={discRef}
          className="h-full w-full scale-[0.28] rounded-full border border-current"
        >
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full animate-[spin_14s_linear_infinite] opacity-0"
          >
            <defs>
              <path id="cursor-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text fontSize="7.5" letterSpacing="2.4" fill="currentColor" fontFamily="var(--font-geist-mono), monospace">
              <textPath href="#cursor-circle">{text}</textPath>
            </text>
          </svg>
        </div>
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-2 w-2 rounded-full bg-white mix-blend-difference"
      />
    </>
  );
}
