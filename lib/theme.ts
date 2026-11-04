export type Theme = "light" | "dark";

export const THEME_KEY = "kb-theme";

export function resolveTheme(stored: Theme | null, systemDark: boolean): Theme {
  if (stored === "light" || stored === "dark") return stored;
  return systemDark ? "dark" : "light";
}

/** Runs before first paint so the page never flashes the wrong theme. */
export const themeBootScript = `(function(){try{var s=localStorage.getItem("${THEME_KEY}");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=(s==="light"||s==="dark")?s:(d?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;
