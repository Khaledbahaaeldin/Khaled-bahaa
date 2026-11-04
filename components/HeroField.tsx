"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

const GAP = 22;

/**
 * A quiet field of dots that swells like a slow tide and parts around the
 * cursor. Pure canvas, monochrome (it paints with the page's text colour), and
 * paused whenever it is off screen. Reduced motion gets one still frame.
 */
export function HeroField() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    const still = prefersReducedMotion();
    const fine = hasFinePointer();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let color = "255,255,255";
    let visible = true;
    let raf = 0;
    const target = { x: -9999, y: -9999, on: 0 };
    const cur = { x: -9999, y: -9999, on: 0 };

    const readColor = () => {
      const m = getComputedStyle(el).color.match(/\d+/g);
      if (m) color = `${m[0]},${m[1]},${m[2]}`;
    };
    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / GAP) + 1;
      const rows = Math.ceil(h / GAP) + 1;
      const ox = (w - (cols - 1) * GAP) / 2;
      const oy = (h - (rows - 1) * GAP) / 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * GAP;
          let y = oy + j * GAP;
          const wave =
            (Math.sin(x * 0.011 + t * 0.6) +
              Math.sin(y * 0.016 - t * 0.45) +
              Math.sin((x + y) * 0.006 + t * 0.3) +
              3) /
            6;
          let boost = 0;
          if (cur.on > 0.001) {
            const dx = x - cur.x;
            const dy = y - cur.y;
            const d = Math.hypot(dx, dy);
            const reach = 150;
            if (d < reach && d > 0.01) {
              const k = (1 - d / reach) ** 2 * cur.on;
              x += (dx / d) * k * 22;
              y += (dy / d) * k * 22;
              boost = k;
            }
          }
          // Soften toward the edges so the field has no hard border.
          const edge = Math.min(1, Math.min(x, w - x, y, h - y) / 60);
          const a = (0.1 + wave * wave * 0.55 + boost * 0.5) * Math.max(0, edge);
          const r = 0.7 + wave * wave * 1.5 + boost * 2.2;
          ctx.fillStyle = `rgba(${color},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (ms: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      cur.on += (target.on - cur.on) * 0.08;
      draw(ms / 1000);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      target.on = e.clientY >= r.top - 60 && e.clientY <= r.bottom + 60 ? 1 : 0;
    };
    const onLeave = () => {
      target.on = 0;
    };

    readColor();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const themeObserver = new MutationObserver(() => {
      readColor();
      if (still) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    if (!still) {
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(el);
      raf = requestAnimationFrame(loop);
      if (fine) {
        window.addEventListener("pointermove", onMove);
        document.addEventListener("pointerleave", onLeave);
      }
      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        themeObserver.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      };
    }
    return () => {
      ro.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div data-reveal className="relative -mx-6 my-6 min-h-[160px] flex-1 md:-mx-10">
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full text-fg" />
    </div>
  );
}
