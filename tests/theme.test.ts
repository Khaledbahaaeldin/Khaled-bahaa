import { describe, expect, it } from "vitest";
import { resolveTheme, themeBootScript, THEME_KEY } from "@/lib/theme";

describe("resolveTheme", () => {
  it("follows the system when nothing is stored", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
  });

  it("prefers the stored choice over the system", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
});

describe("themeBootScript", () => {
  it("reads the same storage key the toggle writes", () => {
    expect(themeBootScript).toContain(THEME_KEY);
    expect(themeBootScript).toContain("data-theme");
  });
});
