export type Theme = "light" | "dark";

export const THEME_KEY = "kb-theme";

export function resolveTheme(stored: Theme | null, systemDark: boolean): Theme {
  if (stored === "light" || stored === "dark") return stored;
  return systemDark ? "dark" : "light";
}

/**
 * Runs before first paint so the page never flashes the wrong theme.
 * It also adds `motion-ok` to <html> when the visitor allows motion, which is
 * what CSS keys on to hide elements until GSAP reveals them. Without JavaScript
 * the class never appears and everything stays visible. `kb-loaded` marks that
 * the intro has already played this session (or that an automated browser is
 * driving, so tests never wait on it), which keeps the preloader hidden.
 */
export const themeBootScript = `(function(){try{var s=localStorage.getItem("${THEME_KEY}");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=(s==="light"||s==="dark")?s:(d?"dark":"light");document.documentElement.setAttribute("data-theme",t);if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){var c=document.documentElement.classList;c.add("motion-ok");if(sessionStorage.getItem("kb-seen")||navigator.webdriver){c.add("kb-loaded");}}}catch(e){}})();`;
