"use client";

import { useEffect, useRef, useState } from "react";

/** Copies the address. The label swaps through a slight blur so it reads as one change. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // the address itself is a link right beside this button
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  const face = "col-start-1 row-start-1 transition-[opacity,filter,transform] duration-200 ease-(--ease-snap)";
  const off = "scale-95 opacity-0 blur-[2px]";

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="press grid h-12 place-items-center rounded-full bg-bg px-6 text-[15px] font-medium text-fg"
      >
        <span aria-hidden="true" className={`${face} ${copied ? off : ""}`}>Copy address</span>
        <span aria-hidden="true" className={`${face} ${copied ? "" : off}`}>Copied</span>
      </button>
      <span role="status" className="sr-only">{copied ? "Email address copied" : ""}</span>
    </>
  );
}
