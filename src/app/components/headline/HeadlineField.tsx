import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, useReducedMotion, useSpring } from "motion/react";
import { centroidOf, measure, outline, UNIT_PATH, type Layout, type Pt } from "./geometry";
import { Network } from "./Network";
import { useFieldAnimation } from "./useFieldAnimation";

const SPRING = { stiffness: 260, damping: 30 }; // re-curves in ~300ms, no bounce
const IDLE_CHAR = "o"; // the "o" in "products"
const TOUR_STEP_MS = 3000; // touch screens: time between letters on the automatic tour

// The hero headline with a signal layer on top: a signal runs from the period's dot to one letter of
// "products", which turns into a small network. Hovering (mouse) or a short tour (touch) picks the letter.
// The real <h1> text stays untouched underneath; the SVG layer is aria-hidden.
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
      const dot = centroidOf(outline(".", font, ascent, particle.w, particle.h, 8));
      setLayout({ letters, font, ascent, width: origin.width, particle: { x: particle.x + dot.x, y: particle.y + dot.y } });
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

  // The active letter: the hovered one, or the "o" of "products" when idle.
  const products = useMemo(() => layout?.letters.filter((l) => l.line === 1) ?? [], [layout]);
  const idle = products.find((l, i) => l.char === IDLE_CHAR && products[i - 1]?.char === "r");
  const active = (target !== null ? layout?.letters[target] : undefined) ?? idle;
  const count = small ? 11 : 16; // network nodes per letter
  const arcs = small ? 2 : 4; // ripple arcs around the particle
  const centroid = useMemo(() => {
    if (!active || !layout) return null;
    const c = centroidOf(outline(active.char, layout.font, layout.ascent, active.w, active.h, count));
    return { x: active.x + c.x, y: active.y + c.y };
  }, [active, layout, count]);

  // The signal's end follows the active letter on a spring (jumps the first time and with reduced motion).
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
      }, TOUR_STEP_MS * (k + 1)),
    );
    return () => tour.current.forEach(window.clearTimeout);
  }, [reduce, layout]);

  useFieldAnimation({ svg, layout, active, reduce, ex, ey, arcs, pointer, fast });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || !wrap.current || !layout) return;
    tour.current.forEach(window.clearTimeout); // a mouse is in use: no touch tour
    const origin = wrap.current.getBoundingClientRect();
    const px = event.clientX - origin.left;
    const py = event.clientY - origin.top;
    pointer.current = { x: px, y: py };

    // Over the first line: faster ripples.
    const firstLine = layout.letters.filter((l) => l.line === 0);
    const top = Math.min(...firstLine.map((l) => l.y));
    const bottom = Math.max(...firstLine.map((l) => l.y + l.h));
    fast.current = py >= top && py <= bottom;

    // Over a letter of the second line: that letter becomes the network.
    const hit = layout.letters.find((l) => px >= l.x && px <= l.x + l.w && py >= l.y && py <= l.y + l.h);
    if (hit?.line !== 1) return;
    const index = layout.letters.indexOf(hit);
    if (index !== target) {
      setBuilt(true);
      setTarget(index);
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
            <Network key={active.index} letter={active} layout={layout} count={count} build={built && !reduce} />
          </AnimatePresence>
        </svg>
      )}
    </div>
  );
}
