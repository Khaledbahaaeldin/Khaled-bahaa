import { afterEach, describe, expect, it, vi } from "vitest";
import { notifyNavigated, waitForNavigation } from "@/lib/transition";

afterEach(() => vi.useRealTimers());

describe("waitForNavigation", () => {
  it("resolves when navigation is announced", async () => {
    const waiting = waitForNavigation();
    notifyNavigated();
    await expect(waiting).resolves.toBeUndefined();
  });

  it("resolves on its own after the timeout", async () => {
    vi.useFakeTimers();
    const waiting = waitForNavigation(500);
    vi.advanceTimersByTime(500);
    await expect(waiting).resolves.toBeUndefined();
  });

  it("does nothing when nobody is waiting", () => {
    expect(() => notifyNavigated()).not.toThrow();
  });
});
