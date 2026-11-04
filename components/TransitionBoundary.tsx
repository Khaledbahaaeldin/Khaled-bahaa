"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { notifyNavigated } from "@/lib/transition";

/** Tells a pending view transition that the new route is on screen. */
export function TransitionBoundary() {
  const pathname = usePathname();
  useEffect(() => {
    requestAnimationFrame(() => notifyNavigated());
  }, [pathname]);
  return null;
}
