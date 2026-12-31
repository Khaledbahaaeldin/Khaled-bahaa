"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { MARK_SIZE, rasterizeMark, type MarkSlug } from "@/lib/marks";

type Rgb = [number, number, number];

const rgb = (css: string): Rgb => {
  if (css.startsWith("#")) {
    const n = parseInt(css.slice(1), 16);
    return [n >> 16, (n >> 8) & 255, n & 255];
  }
  const m = css.match(/[\d.]+/g) ?? ["0", "0", "0"];
  return [Number(m[0]), Number(m[1]), Number(m[2])];
};

/**
 * A field of dots that draws the project it is given. Each dot swells or
 * shrinks towards the new mark, starting at its centre, so one project turns
 * into the next instead of being swapped. The field parts around the cursor,
 * stops when it is off screen, and holds a still frame under reduced motion.
 * `tint` colours the mark; without it the field stays in the text colour.
 */
export function HeroField({ mark, tint }: { mark: MarkSlug; tint: string | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const show = useRef<((mark: MarkSlug, tint: string | null) => void) | null>(null);
  const first = useRef({ mark, tint });

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    const still = prefersReducedMotion();
    const cache = new Map<MarkSlug, Uint8ClampedArray>();
    const alphaOf = (slug: MarkSlug) => {
      if (!cache.has(slug)) cache.set(slug, rasterizeMark(slug));
      return cache.get(slug)!;
    };

    let { mark: slug, tint: tintCss } = first.current;
    let w = 0;
    let h = 0;
    let gap = 14;
    let n = 0;
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let base = new Float32Array(0);
    let delay = new Float32Array(0);
    let goal = new Float32Array(0);
    let value = new Float32Array(0);
    let ink: Rgb = [0, 0, 0];
    const color: Rgb = [0, 0, 0];
    let changedAt = -10;
    let now = 0;
    let visible = true;
    let raf = 0;
    const target = { x: -9999, y: -9999, on: 0 };
    const cur = { x: -9999, y: -9999, on: 0 };

    const readInk = () => {
      ink = rgb(getComputedStyle(el).color);
    };
    const wanted = (): Rgb => {
      if (!tintCss) return ink;
      const t = rgb(tintCss);
      // On the dark theme a deep tint would sink into the page, so lift it a little.
      const lift = ink[0] > 128 ? 0.35 : 0;
      return [0, 1, 2].map((i) => t[i] + (ink[i] - t[i]) * lift) as Rgb;
    };

    /** Top of the headline: on a phone the mark lives between the nav and the words. */
    const wordsTop = () => {
      const h1 = el.parentElement?.querySelector("h1");
      return h1 ? h1.getBoundingClientRect().top - el.getBoundingClientRect().top : h * 0.5;
    };

    const aim = () => {
      const wide = w >= 768;
      const top = 84;
      const space = wordsTop() - top - 20;
      const size = wide ? Math.min(h * 0.66, w * 0.36) : Math.max(0, Math.min(w * 0.72, space));
      const cx = wide ? w * 0.79 : w * 0.5;
      const cy = wide ? h * 0.47 : top + space / 2;
      const alpha = alphaOf(slug);
      for (let i = 0; i < n; i++) {
        const mx = Math.floor(((px[i] - cx) / size + 0.5) * MARK_SIZE);
        const my = Math.floor(((py[i] - cy) / size + 0.5) * MARK_SIZE);
        const inside = mx >= 0 && my >= 0 && mx < MARK_SIZE && my < MARK_SIZE;
        goal[i] = inside ? alpha[my * MARK_SIZE + mx] / 255 : 0;
        delay[i] = (Math.hypot(px[i] - cx, py[i] - cy) / size) * 0.45;
      }
    };

    const layout = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = w >= 768;
      gap = wide ? Math.max(13, Math.min(w, 1800) / 96) : 7;
      const words = wide ? 0 : wordsTop();
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      n = cols * rows;
      px = new Float32Array(n);
      py = new Float32Array(n);
      base = new Float32Array(n);
      delay = new Float32Array(n);
      goal = new Float32Array(n);
      for (let j = 0, i = 0; j < rows; j++) {
        for (let k = 0; k < cols; k++, i++) {
          px[i] = (k + 0.5) * gap;
          py[i] = (j + 0.5) * gap;
          // The words sit on the left (or at the bottom of a phone); the field thins out there.
          const room = wide ? (px[i] / w - 0.5) / 0.2 : (words - py[i]) / 60;
          base[i] = Math.max(0, Math.min(1, room));
        }
      }
      aim();
      value = Float32Array.from(goal);
      if (still) paint(0);
    };

    const paint = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${color.map(Math.round).join(",")})`;
      const reach = 130;
      for (let i = 0; i < n; i++) {
        const v = value[i];
        const room = Math.max(base[i], v);
        if (room < 0.02) continue;
        let x = px[i];
        let y = py[i];
        const wave = (Math.sin(x * 0.011 + t * 0.6) + Math.sin(y * 0.016 - t * 0.45) + 2) / 4;
        let push = 0;
        if (cur.on > 0.01) {
          const dx = x - cur.x;
          const dy = y - cur.y;
          const d = Math.hypot(dx, dy);
          if (d < reach && d > 0.01) {
            push = (1 - d / reach) ** 2 * cur.on;
            x += (dx / d) * push * 26;
            y += (dy / d) * push * 26;
          }
        }
        ctx.globalAlpha = Math.min(1, (0.1 + wave * 0.14) * room + v * (0.72 + wave * 0.28) + push * 0.2 * room);
        ctx.beginPath();
        ctx.arc(x, y, gap * (0.055 + wave * 0.03 + v * (0.27 + wave * 0.09)), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const snapColor = () => wanted().forEach((c, i) => (color[i] = c));

    show.current = (nextMark, nextTint) => {
      tintCss = nextTint;
      if (nextMark !== slug) {
        slug = nextMark;
        aim();
        changedAt = now;
      }
      if (still) {
        value = Float32Array.from(goal);
        snapColor();
        paint(0);
      }
    };

    const loop = (ms: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const last = now;
      now = ms / 1000;
      // Same speed at 60 Hz and 144 Hz; a long pause never makes it jump.
      const dt = Math.min(0.05, now - last);
      const k = 1 - Math.exp(-dt * 7);
      const since = now - changedAt;
      for (let i = 0; i < n; i++) if (since > delay[i]) value[i] += (goal[i] - value[i]) * k;
      wanted().forEach((c, i) => (color[i] += (c - color[i]) * k));
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      cur.on += (target.on - cur.on) * k;
      paint(now);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (cur.on < 0.02) {
        cur.x = target.x;
        cur.y = target.y;
      }
      target.on = e.clientY <= r.bottom ? 1 : 0;
    };
    const onLeave = () => {
      target.on = 0;
    };

    readInk();
    snapColor();
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    const themeObserver = new MutationObserver(() => {
      readInk();
      if (still) {
        snapColor();
        paint(0);
      }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (!still) {
      io.observe(el);
      raf = requestAnimationFrame(loop);
      if (hasFinePointer()) {
        window.addEventListener("pointermove", onMove);
        document.documentElement.addEventListener("pointerleave", onLeave);
      }
    }
    return () => {
      show.current = null;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    first.current = { mark, tint };
    show.current?.(mark, tint);
  }, [mark, tint]);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full text-fg" />;
}
