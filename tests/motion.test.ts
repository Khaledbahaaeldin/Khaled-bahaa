import { afterEach, describe, expect, it, vi } from "vitest";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

function mockMedia(matching: string[]) {
  vi.stubGlobal(
    "matchMedia",
    (query: string) => ({ matches: matching.includes(query), media: query }),
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("prefersReducedMotion", () => {
  it("is true when the user asks for reduced motion", () => {
    mockMedia(["(prefers-reduced-motion: reduce)"]);
    expect(prefersReducedMotion()).toBe(true);
  });

  it("is false otherwise", () => {
    mockMedia([]);
    expect(prefersReducedMotion()).toBe(false);
  });
});

describe("hasFinePointer", () => {
  it("needs both a fine pointer and hover", () => {
    mockMedia(["(pointer: fine)", "(hover: hover)"]);
    expect(hasFinePointer()).toBe(true);
    mockMedia(["(pointer: fine)"]);
    expect(hasFinePointer()).toBe(false);
    mockMedia([]);
    expect(hasFinePointer()).toBe(false);
  });
});
