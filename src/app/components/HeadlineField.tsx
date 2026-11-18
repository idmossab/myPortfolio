import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "motion/react";

type Pt = { x: number; y: number };
type Letter = { index: number; line: number; char: string; x: number; y: number; w: number; h: number };
type Layout = { letters: Letter[]; particle: Pt; font: string; ascent: number; width: number };

const SPRING = { stiffness: 260, damping: 30 }; // re-curves in ~300ms, no bounce
const IDLE_CHAR = "o"; // the "o" in "products"
const isLetter = (char: string) => /\p{L}/u.test(char);

// Measure every character of the real text with a Range; the h1 stays plain text.
function measure(root: HTMLElement, origin: DOMRect) {
  const letters: Letter[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines = [...root.querySelectorAll(".hero-line")];
  let index = 0;
  let particle: Letter | undefined;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    const line = lines.findIndex((el) => el.contains(node));
    const source = node.parentElement?.classList.contains("particle-source");
    for (let i = 0; i < text.length; i++, index++) {
      if (!source && !isLetter(text[i])) continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getClientRects()[0];
      if (!r) continue;
      const box = { index, line, char: text[i], x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height };
      if (source) particle = box;
      else letters.push(box);
    }
  }
  return { letters, particle };
}

// Draw one glyph offscreen, keep its edge pixels, then pick evenly spread points.
const outlineCache = new Map<string, Pt[]>();
function outline(char: string, font: string, ascent: number, w: number, h: number, count: number): Pt[] {
  const key = `${char}|${font}|${Math.round(w)}|${Math.round(h)}|${count}`;
  const hit = outlineCache.get(key);
  if (hit) return hit;
  const pad = 4;
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w) + pad * 2;
  canvas.height = Math.ceil(h) + pad * 2;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.font = font;
  ctx.fillText(char, pad, pad + ascent);
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const solid = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < width && y < height && data[(y * width + x) * 4 + 3] > 128;
  const edges: Pt[] = [];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      if (solid(x, y) && (!solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1) || !solid(x, y + 1)))
        edges.push({ x: x - pad, y: y - pad });
  // Farthest-point sampling: each new point is the edge pixel farthest from those chosen.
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

// Unit signal curve from (0,0) to (1,1); scaled into place so it re-curves by transform.
const cubic = (t: number) => {
  const u = 1 - t;
  return {
    x: 3 * u * u * t * 0.08 + 3 * u * t * t * 0.55 + t * t * t,
    y: 3 * u * u * t * 0.75 + 3 * u * t * t * 1.05 + t * t * t,
  };
};
const UNIT_PATH = "M0 0 C0.08 0.75 0.55 1.05 1 1";

function Network({
  letter,
  layout,
  count,
  build,
}: {
  letter: Letter;
  layout: Layout;
  count: number;
  build: boolean;
}) {
  const { nodes, lines } = useMemo(() => {
    const pts = outline(letter.char, layout.font, layout.ascent, letter.w, letter.h, count);
    const c = pts.reduce((a, p) => ({ x: a.x + p.x / pts.length, y: a.y + p.y / pts.length }), { x: 0, y: 0 });
    // A few nodes spill outside the letter and fade out.
    const spill = pts
      .filter((_, i) => i % 5 === 2)
      .slice(0, 3)
      .map((p) => {
        const d = Math.hypot(p.x - c.x, p.y - c.y) || 1;
        return { x: p.x + ((p.x - c.x) / d) * 18, y: p.y + ((p.y - c.y) / d) * 18, from: p };
      });
    const seen = new Set<string>();
    const pairs: [Pt, Pt, boolean][] = [];
    pts.forEach((p, i) =>
      pts
        .map((q, j) => ({ j, d: Math.hypot(q.x - p.x, q.y - p.y) }))
        .filter(({ j }) => j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)
        .forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!seen.has(key)) {
            seen.add(key);
            pairs.push([p, pts[j], false]);
          }
        }),
    );
    spill.forEach((s) => pairs.push([s.from, s, true]));
    return {
      nodes: [...pts.map((p) => ({ ...p, spill: false })), ...spill.map((s) => ({ x: s.x, y: s.y, spill: true }))],
      lines: pairs,
    };
  }, [letter, layout, count]);
  const lineDelay = build ? nodes.length * 0.025 : 0;
  return (
    <motion.g
      className="nw"
      data-key={letter.index}
      initial={{ opacity: build ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      <g transform={`translate(${letter.x} ${letter.y})`}>
      {lines.map(([a, b, spill], i) => (
        <motion.path
          key={i}
          className={`nw-line${spill ? " is-spill" : ""}`}
          d={`M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}`}
          initial={build ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: lineDelay + i * 0.008 }}
        />
      ))}
      {nodes.map((p, i) => (
        <g key={i} className="nw-node" data-x={p.x} data-y={p.y} transform={`translate(${p.x} ${p.y})`}>
          <motion.circle
            className={p.spill ? "is-spill" : undefined}
            r={p.spill ? 1.6 : 2.6}
            style={{ animationDelay: `${(i % 7) * -0.4}s` }}
            initial={build ? { scale: 0, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: "easeOut", delay: build ? i * 0.025 : 0 }}
          />
        </g>
      ))}
      </g>
    </motion.g>
  );
}

const set = (el: Element | null | undefined, transform: string) => el?.setAttribute("transform", transform);

export function HeadlineField({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [small, setSmall] = useState(false);
  const [target, setTarget] = useState<number | null>(null); // index into letters; null = idle "o"
  const [built, setBuilt] = useState(false); // false until the first hover/tour builds a network
  const fast = useRef(false);
  const pointer = useRef<Pt | null>(null);
  const tour = useRef<number[]>([]);
  const ex = useSpring(0, SPRING);
  const ey = useSpring(0, SPRING);

  // Measure on mount, after fonts load, after the entrance animation, and on resize.
  useLayoutEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const update = () => {
      const h1 = root.querySelector("h1");
      if (!h1) return;
      const origin = root.getBoundingClientRect();
      const { letters, particle } = measure(h1, origin);
      if (!particle) return;
      const style = getComputedStyle(h1);
      const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = font;
      const ascent = ctx.measureText(".").fontBoundingBoxAscent;
      // The particle sits on the real period's dot (its outline centroid).
      const dot = outline(".", font, ascent, particle.w, particle.h, 8);
      const c = dot.reduce((a, p) => ({ x: a.x + p.x / dot.length, y: a.y + p.y / dot.length }), { x: 0, y: 0 });
      setLayout({ letters, font, ascent, width: origin.width, particle: { x: particle.x + c.x, y: particle.y + c.y } });
      setSmall(window.innerWidth < 700);
    };
    update();
    document.fonts?.ready.then(update);
    const resize = new ResizeObserver(update);
    resize.observe(root);
    root.addEventListener("animationend", update);
    return () => {
      resize.disconnect();
      root.removeEventListener("animationend", update);
    };
  }, []);

  const products = useMemo(() => layout?.letters.filter((l) => l.line === 1) ?? [], [layout]);
  const idle = products.find((l, i) => l.char === IDLE_CHAR && products[i - 1]?.char === "r");
  const active = (target !== null ? layout?.letters[target] : undefined) ?? idle;
  const count = small ? 11 : 16;
  const arcs = small ? 2 : 4;
  const centroid = useMemo(() => {
    if (!active || !layout) return null;
    const pts = outline(active.char, layout.font, layout.ascent, active.w, active.h, count);
    const c = pts.reduce((a, p) => ({ x: a.x + p.x / pts.length, y: a.y + p.y / pts.length }), { x: 0, y: 0 });
    return { x: active.x + c.x, y: active.y + c.y };
  }, [active, layout, count]);

  // The signal path's end follows the active letter on a spring.
  const placed = useRef(false);
  useEffect(() => {
    if (!centroid) return;
    if (!placed.current || reduce) {
      ex.jump(centroid.x);
      ey.jump(centroid.y);
      placed.current = true;
    } else {
      ex.set(centroid.x);
      ey.set(centroid.y);
    }
  }, [centroid, reduce, ex, ey]);

  // The active letter fades so its network reads as the letter itself.
  useEffect(() => {
    const el = active && wrap.current?.querySelector<HTMLElement>(`[data-index="${active.index}"]`);
    if (!el) return;
    el.classList.add("is-network");
    return () => el.classList.remove("is-network");
  }, [active]);

  // Touch screens: visit a few letters of "products", then rest on the "o".
  useEffect(() => {
    if (reduce || !layout || window.matchMedia("(hover: hover)").matches) return;
    const word = layout.letters.filter((l) => l.line === 1).slice(-8);
    const stops = [word[0], word[3], word[4], word[7]].filter(Boolean).map((l) => layout.letters.indexOf(l));
    tour.current = [...stops, null].map((stop, k) =>
      window.setTimeout(() => {
        setBuilt(true);
        setTarget(stop);
      }, 3000 * (k + 1)),
    );
    return () => tour.current.forEach(window.clearTimeout);
  }, [reduce, layout]);

  // One rAF loop writes transforms, opacity and dash offsets; paused off screen or hidden.
  useEffect(() => {
    const root = svg.current;
    if (!root || !layout) return;
    const { particle } = layout;
    const draw = (time: number) => {
      const t = time / 1000;
      const x = ex.get();
      const y = ey.get();
      set(root.querySelector(".sg-path"), `translate(${particle.x} ${particle.y}) scale(${x - particle.x} ${y - particle.y})`);
      const path = root.querySelector<SVGPathElement>(".sg-path path");
      if (path) path.style.strokeDashoffset = reduce ? "0" : `${-(t * 18) % 60}`;
      const head = cubic(reduce ? 0.6 : (t * 0.8) % 1);
      set(root.querySelector(".sg-head"), `translate(${particle.x + head.x * (x - particle.x)} ${particle.y + head.y * (y - particle.y)})`);
      // Ripples: a burst every 2.5s (faster while the first line is hovered).
      const period = fast.current ? 1.1 : 2.5;
      root.querySelectorAll<SVGGElement>(".wv-arc").forEach((arc, k) => {
        const phase = reduce ? 0.35 : ((t / period - k * 0.12) % 1 + 1) % 1;
        const life = Math.min(1, phase / 0.6);
        const r = 6 + life * 38;
        set(arc, `translate(${particle.x} ${particle.y}) scale(${r})`);
        arc.style.opacity = reduce ? "0.5" : `${phase < 0.6 ? 0.65 * (1 - life) : 0}`;
      });
      // Nodes near the pointer lean toward it, at most 4px.
      const p = pointer.current;
      const net = active ? root.querySelector<SVGGElement>(`.nw[data-key="${active.index}"]`) : null;
      const origin = active ? { x: active.x, y: active.y } : { x: 0, y: 0 };
      net?.querySelectorAll<SVGGElement>(".nw-node").forEach((node) => {
        const nx = Number(node.dataset.x);
        const ny = Number(node.dataset.y);
        let dx = 0;
        let dy = 0;
        if (p && !reduce) {
          const vx = p.x - (origin.x + nx);
          const vy = p.y - (origin.y + ny);
          const d = Math.hypot(vx, vy);
          if (d < 60 && d > 0) {
            const pull = 4 * (1 - d / 60);
            dx = (vx / d) * pull;
            dy = (vy / d) * pull;
          }
        }
        set(node, `translate(${nx + dx} ${ny + dy})`);
      });
    };
    if (reduce) {
      draw(0);
      return;
    }
    let frame = 0;
    let onScreen = true;
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (onScreen && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      run();
    });
    seen.observe(root);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [layout, active, reduce, ex, ey, arcs]);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || !wrap.current || !layout) return;
    tour.current.forEach(window.clearTimeout); // a mouse is in use: no touch tour
    const origin = wrap.current.getBoundingClientRect();
    const px = event.clientX - origin.left;
    const py = event.clientY - origin.top;
    pointer.current = { x: px, y: py };
    const hit = layout.letters.find((l) => px >= l.x && px <= l.x + l.w && py >= l.y && py <= l.y + l.h);
    const firstLine = layout.letters.filter((l) => l.line === 0);
    const top = Math.min(...firstLine.map((l) => l.y));
    const bottom = Math.max(...firstLine.map((l) => l.y + l.h));
    fast.current = py >= top && py <= bottom;
    if (hit?.line === 1) {
      const index = layout.letters.indexOf(hit);
      if (index !== target) {
        setBuilt(true);
        setTarget(index);
      }
    }
  };

  return (
    <div
      ref={wrap}
      className="headline-field"
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        pointer.current = null;
        fast.current = false;
        setTarget(null);
      }}
    >
      {children}
      {layout && active && (
        <svg ref={svg} className="fx-layer" aria-hidden="true">
          <defs>
            <radialGradient id="fx-halo">
              <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.55 }} />
              <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
            </radialGradient>
          </defs>
          <g className="sg-path">
            <path d={UNIT_PATH} vectorEffect="non-scaling-stroke" />
          </g>
          <circle className="sg-head" r="2.6" />
          {Array.from({ length: arcs }, (_, k) => (
            <g key={k} className="wv-arc">
              <path d="M0 -1 A1 1 0 0 1 0 1" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
          <g transform={`translate(${layout.particle.x} ${layout.particle.y})`}>
            <circle className="pt-halo" r="14" fill="url(#fx-halo)" />
            <circle className="pt-core" r="4.2" />
          </g>
          <AnimatePresence initial={false}>
            <Network
              key={active.index}
              letter={active}
              layout={layout}
              count={count}
              build={built && !reduce}
            />
          </AnimatePresence>
        </svg>
      )}
    </div>
  );
}
