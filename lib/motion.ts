export const ease = "power3.out";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasFinePointer(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return (
    window.matchMedia("(pointer: fine)").matches &&
    window.matchMedia("(hover: hover)").matches
  );
}

/** Runs `run` once the preloader has finished, or at once if it never ran. Returns a cancel function. */
export function whenLoaded(run: () => void): () => void {
  const root = document.documentElement;
  if (!root.classList.contains("motion-ok") || root.classList.contains("kb-loaded")) {
    run();
    return () => {};
  }
  window.addEventListener("kb:loaded", run, { once: true });
  return () => window.removeEventListener("kb:loaded", run);
}
