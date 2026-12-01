// Measuring the headline's letters and turning a letter's shape into points.

export type Pt = { x: number; y: number };
// One measured character: its position and size relative to the headline box.
export type Letter = { index: number; line: number; char: string; x: number; y: number; w: number; h: number };
// Everything measured once per layout: the letters, where the particle (the period's dot) sits, and the font.
export type Layout = { letters: Letter[]; particle: Pt; font: string; ascent: number; width: number };

const isLetter = (char: string) => /\p{L}/u.test(char);

// The average position of some points (the middle of a letter's outline).
export const centroidOf = (pts: Pt[]) =>
  pts.reduce((a, p) => ({ x: a.x + p.x / pts.length, y: a.y + p.y / pts.length }), { x: 0, y: 0 });

// Measure every character of the real text with a Range; the h1 itself stays plain text.
// Returns the letters and the box of the `.particle-source` character (the final period).
export function measure(root: HTMLElement, origin: DOMRect) {
  const letters: Letter[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines = [...root.querySelectorAll(".hero-line")];
  let index = 0;
  let particle: Letter | undefined;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    const line = lines.findIndex((el) => el.contains(node));
    const isParticle = node.parentElement?.classList.contains("particle-source");
    for (let i = 0; i < text.length; i++, index++) {
      if (!isParticle && !isLetter(text[i])) continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getClientRects()[0];
      if (!r) continue;
      const box = { index, line, char: text[i], x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height };
      if (isParticle) particle = box;
      else letters.push(box);
    }
  }
  return { letters, particle };
}

// Draw one glyph offscreen, keep its edge pixels, then pick `count` evenly spread points on that edge.
const outlineCache = new Map<string, Pt[]>();
export function outline(char: string, font: string, ascent: number, w: number, h: number, count: number): Pt[] {
  const key = `${char}|${font}|${Math.round(w)}|${Math.round(h)}|${count}`;
  const cached = outlineCache.get(key);
  if (cached) return cached;

  const pad = 4;
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w) + pad * 2;
  canvas.height = Math.ceil(h) + pad * 2;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.font = font;
  ctx.fillText(char, pad, pad + ascent);

  // An edge pixel is a solid pixel with at least one empty neighbour.
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const solid = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < width && y < height && data[(y * width + x) * 4 + 3] > 128;
  const edges: Pt[] = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const isEdge = solid(x, y) && (!solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1) || !solid(x, y + 1));
      if (isEdge) edges.push({ x: x - pad, y: y - pad });
    }
  }

  // Farthest-point sampling: each new point is the edge pixel farthest from those already chosen.
  const picked: Pt[] = [];
  const nearest = edges.map(() => Infinity);
  let next = 0;
  while (edges.length && picked.length < Math.min(count, edges.length)) {
    const p = edges[next];
    picked.push(p);
    let best = 0;
    edges.forEach((e, i) => {
      nearest[i] = Math.min(nearest[i], Math.hypot(e.x - p.x, e.y - p.y));
      if (nearest[i] > nearest[best]) best = i;
    });
    next = best;
  }
  outlineCache.set(key, picked);
  return picked;
}

// The signal curve from (0,0) to (1,1). It is drawn once at this unit size and
// stretched into place with a transform, so it re-curves without redrawing.
export const UNIT_PATH = "M0 0 C0.08 0.75 0.55 1.05 1 1";

// The point at t (0..1) along UNIT_PATH (same control points as the path above).
export const cubic = (t: number) => {
  const u = 1 - t;
  return {
    x: 3 * u * u * t * 0.08 + 3 * u * t * t * 0.55 + t * t * t,
    y: 3 * u * u * t * 0.75 + 3 * u * t * t * 1.05 + t * t * t,
  };
};
