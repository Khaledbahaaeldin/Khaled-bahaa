"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

/** Renders `value` as is (so it is correct without JavaScript), then counts up to it on entry. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\d+)(.*)$/);
    if (!el || !m || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const end = Number(m[1]);
    const state = { n: 0 };
    const tween = gsap.to(state, {
      n: end,
      duration: 1.6,
      ease: "power3.out",
      paused: true,
      onUpdate: () => {
        el.textContent = `${Math.round(state.n)}${m[2]}`;
      },
    });
    el.textContent = `0${m[2]}`;
    const st = ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => tween.play() });
    return () => {
      st.kill();
      tween.kill();
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
