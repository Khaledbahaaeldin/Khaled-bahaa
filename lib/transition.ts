let finish: (() => void) | null = null;

/** Resolves when the next route has rendered, or after `timeoutMs` as a safety net. */
export function waitForNavigation(timeoutMs = 1500): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(done, timeoutMs);
    function done() {
      clearTimeout(timer);
      finish = null;
      resolve();
    }
    finish = done;
  });
}

export function notifyNavigated(): void {
  finish?.();
}
