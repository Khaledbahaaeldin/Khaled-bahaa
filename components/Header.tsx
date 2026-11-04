"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  // Anchors are hash-only on the home page and absolute elsewhere.
  const prefix = usePathname() === "/" ? "" : "/";

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 text-white mix-blend-difference md:px-10">
      <div className="flex items-center gap-3 text-sm md:gap-4 md:text-base">
        <a href={`${prefix}#top`} className="hover:opacity-60">
          {profile.name}
        </a>
        <span aria-hidden="true" className="hidden h-px w-6 bg-current md:block" />
        <a
          href={`${prefix}#work`}
          data-cursor="view"
          data-cursor-label="Work"
          aria-label="Scroll to work"
          className="hidden items-center gap-2 md:inline-flex"
        >
          <span className="hidden md:inline">Work</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6 1v10M2 7l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        </a>
      </div>
      <nav aria-label="Primary" className="flex items-center gap-5 text-sm md:gap-8 md:text-base">
        <a href={`${prefix}#about`} className="hover:opacity-60">About</a>
        <a href={`${prefix}#contact`} className="hover:opacity-60">Contact</a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
