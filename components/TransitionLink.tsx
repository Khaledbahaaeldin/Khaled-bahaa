"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { prefersReducedMotion } from "@/lib/motion";
import { waitForNavigation } from "@/lib/transition";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> };
};

export function TransitionLink(props: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const router = useRouter();

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition || prefersReducedMotion()) return; // plain navigation

    e.preventDefault();
    // The clicked row's giant title becomes the shared element.
    const title = e.currentTarget
      .closest("[data-row]")
      ?.querySelector<HTMLElement>("[data-row-title]");
    if (title) title.style.viewTransitionName = "project-title";

    const transition = doc.startViewTransition(async () => {
      const arrived = waitForNavigation();
      router.push(props.href);
      await arrived;
    });
    transition.finished.finally(() => {
      if (title) title.style.viewTransitionName = "";
    });
  }

  return (
    <Link href={props.href} onClick={onClick} className={props.className}>
      {props.children}
    </Link>
  );
}
