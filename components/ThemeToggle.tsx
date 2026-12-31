"use client";

import type { MouseEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { THEME_KEY, type Theme } from "@/lib/theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next: Theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage can be blocked; the choice just won't persist */
    }

    const apply = () => root.setAttribute("data-theme", next);
    // A key press switches at once; only a pointer gets the reveal.
    if (e.detail === 0 || !document.startViewTransition || prefersReducedMotion()) return apply();

    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("theme-switch");
    const change = document.startViewTransition(apply);
    change.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
    change.finished.finally(() => root.classList.remove("theme-switch"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      data-cursor="view"
      className={`press inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-fg/10 ${className}`}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M7 1a6 6 0 0 1 0 12z" fill="currentColor" />
      </svg>
    </button>
  );
}
