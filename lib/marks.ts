import type { ProjectSlug } from "@/content/types";

export type MarkSlug = Exclude<ProjectSlug, "translation-platform">;

export const MARK_SIZE = 200;

/** Simple silhouettes on a 200 x 200 board. The hero samples them into its dot field. */
export const shapes: Record<MarkSlug, { fill: string[]; cut?: string[] }> = {
  // A flame, with a smaller one cut out of its base.
  emberbyte: {
    fill: ["M116 4C108 48 38 72 38 134A62 62 0 0 0 162 134C162 106 148 90 143 64C138 76 130 83 119 87C129 60 128 30 116 4Z"],
    cut: ["M104 112C100 132 74 140 74 162A27 27 0 0 0 128 162C128 144 110 134 104 112Z"],
  },
  // A pair of earbuds.
  budzy: {
    fill: [
      "M16 62A36 36 0 1 1 88 62A36 36 0 0 1 80 85V166A14 14 0 0 1 52 166V98A36 36 0 0 1 16 62Z",
      "M184 62A36 36 0 1 0 112 62A36 36 0 0 0 120 85V166A14 14 0 0 0 148 166V98A36 36 0 0 0 184 62Z",
    ],
    cut: ["M34 62A9 9 0 1 0 52 62A9 9 0 1 0 34 62Z", "M148 62A9 9 0 1 0 166 62A9 9 0 1 0 148 62Z"],
  },
  // A document you can talk to: a page with lines, and a tail like a speech bubble.
  mindex: {
    fill: ["M34 14H124L166 56V156H92L58 190V156H34Z"],
    cut: ["M58 72H142V84H58Z", "M58 98H142V110H58Z", "M58 124H110V136H58Z"],
  },
  // An open book.
  literaryhub: {
    fill: ["M8 48C40 34 72 38 94 56V168C72 150 40 146 8 160Z", "M192 48C160 34 128 38 106 56V168C128 150 160 146 192 160Z"],
  },
};

/** Alpha of each pixel of the mark, 0 to 255. */
export function rasterizeMark(slug: MarkSlug): Uint8ClampedArray {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = MARK_SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const { fill, cut } = shapes[slug];
  fill.forEach((d) => ctx.fill(new Path2D(d)));
  ctx.globalCompositeOperation = "destination-out";
  cut?.forEach((d) => ctx.fill(new Path2D(d)));
  const { data } = ctx.getImageData(0, 0, MARK_SIZE, MARK_SIZE);
  const alpha = new Uint8ClampedArray(MARK_SIZE * MARK_SIZE);
  for (let i = 0; i < alpha.length; i++) alpha[i] = data[i * 4 + 3];
  return alpha;
}
