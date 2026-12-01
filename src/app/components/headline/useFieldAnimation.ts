import { useEffect, type RefObject } from "react";
import type { MotionValue } from "motion/react";
import { cubic, type Layout, type Letter, type Pt } from "./geometry";

const LEAN_RADIUS = 60; // nodes closer than this (px) to the pointer lean toward it
const LEAN_MAX = 4; // …by at most this many px

const setTransform = (el: Element | null | undefined, transform: string) => el?.setAttribute("transform", transform);

// How far a node at (x, y) leans toward the pointer: more when the pointer is closer, none outside the radius.
function leanToward(pointer: Pt, x: number, y: number) {
  const vx = pointer.x - x;
  const vy = pointer.y - y;
  const d = Math.hypot(vx, vy);
  if (d >= LEAN_RADIUS || d === 0) return { dx: 0, dy: 0 };
  const pull = LEAN_MAX * (1 - d / LEAN_RADIUS);
  return { dx: (vx / d) * pull, dy: (vy / d) * pull };
}

// One requestAnimationFrame loop moves everything in the headline's SVG layer by writing attributes directly
// (no React re-render per frame). It pauses when the headline is off screen or the tab is hidden.
// With reduced motion it draws one still frame instead.
export function useFieldAnimation({
  svg,
  layout,
  active,
  reduce,
  ex,
  ey,
  arcs,
  pointer,
  fast,
}: {
  svg: RefObject<SVGSVGElement>;
  layout: Layout | null;
  active: Letter | undefined;
  reduce: boolean | null;
  ex: MotionValue<number>; // where the signal ends (follows the active letter on a spring)
  ey: MotionValue<number>;
  arcs: number; // number of ripple arcs (only listed so the loop restarts when it changes)
  pointer: RefObject<Pt | null>;
  fast: RefObject<boolean>; // true while the mouse is over the first line: ripples come faster
}) {
  useEffect(() => {
    const root = svg.current;
    if (!root || !layout) return;
    const { particle } = layout;

    // The signal line from the particle to the active letter, with a dot running along it.
    const drawSignal = (t: number) => {
      const x = ex.get();
      const y = ey.get();
      setTransform(root.querySelector(".sg-path"), `translate(${particle.x} ${particle.y}) scale(${x - particle.x} ${y - particle.y})`);
      const path = root.querySelector<SVGPathElement>(".sg-path path");
      if (path) path.style.strokeDashoffset = reduce ? "0" : `${-(t * 18) % 60}`;
      const head = cubic(reduce ? 0.6 : (t * 0.8) % 1);
      setTransform(root.querySelector(".sg-head"), `translate(${particle.x + head.x * (x - particle.x)} ${particle.y + head.y * (y - particle.y)})`);
    };

    // Ripples around the particle: a burst every 2.5s (1.1s while the first line is hovered).
    const drawRipples = (t: number) => {
      const period = fast.current ? 1.1 : 2.5;
      root.querySelectorAll<SVGGElement>(".wv-arc").forEach((arc, k) => {
        const phase = reduce ? 0.35 : ((t / period - k * 0.12) % 1 + 1) % 1;
        const life = Math.min(1, phase / 0.6);
        const r = 6 + life * 38;
        setTransform(arc, `translate(${particle.x} ${particle.y}) scale(${r})`);
        arc.style.opacity = reduce ? "0.5" : `${phase < 0.6 ? 0.65 * (1 - life) : 0}`;
      });
    };

    // Nodes of the active letter's network near the pointer lean toward it.
    const drawNodes = () => {
      const p = pointer.current;
      const net = active ? root.querySelector<SVGGElement>(`.nw[data-key="${active.index}"]`) : null;
      const origin = active ? { x: active.x, y: active.y } : { x: 0, y: 0 };
      net?.querySelectorAll<SVGGElement>(".nw-node").forEach((node) => {
        const nx = Number(node.dataset.x);
        const ny = Number(node.dataset.y);
        const { dx, dy } = p && !reduce ? leanToward(p, origin.x + nx, origin.y + ny) : { dx: 0, dy: 0 };
        setTransform(node, `translate(${nx + dx} ${ny + dy})`);
      });
    };

    const draw = (time: number) => {
      const t = time / 1000;
      drawSignal(t);
      drawRipples(t);
      drawNodes();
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
    // (Re)start the loop only while the headline is visible.
    const run = () => {
      cancelAnimationFrame(frame);
      if (onScreen && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      run();
    });
    visibility.observe(root);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [layout, active, reduce, ex, ey, arcs]); // eslint-disable-line react-hooks/exhaustive-deps
}
