"use client";

import { useEffect, useState } from "react";

function cairoTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(cairoTime());
    const id = setInterval(() => setTime(cairoTime()), 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="label tabular-nums" aria-label="Local time in Alexandria">
      Alexandria · {time ?? "--:--"}
    </span>
  );
}
