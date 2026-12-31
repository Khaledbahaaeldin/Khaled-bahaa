"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#labs", label: "Labs" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  // Anchors are hash-only on the home page and absolute elsewhere.
  const prefix = usePathname() === "/" ? "" : "/";
  const item = "press flex h-9 items-center rounded-full px-1.5 hover:bg-fg/10 sm:px-3.5";

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-3 md:top-5">
      <nav
        aria-label="Primary"
        className="flex items-center gap-0.5 rounded-full bg-bg/85 p-1.5 text-[13px] text-fg shadow-[0_8px_30px_rgb(0_0_0/0.06),inset_0_0_0_1px_var(--line)] backdrop-blur-xl sm:gap-1 sm:text-sm"
      >
        <a href={`${prefix}#top`} aria-label={`${profile.name}, back to top`} className={`${item} font-medium`}>
          <span className="md:hidden">KB</span>
          <span className="hidden md:inline">{profile.name}</span>
        </a>
        {links.map((l) => (
          <a key={l.href} href={`${prefix}${l.href}`} className={item}>
            {l.label}
          </a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
