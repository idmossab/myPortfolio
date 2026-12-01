import { useMemo } from "react";
import { motion } from "motion/react";
import { centroidOf, outline, type Layout, type Letter, type Pt } from "./geometry";

const SPILL_DISTANCE = 18; // how far (px) the few "spill" nodes sit outside the letter

// Turn a letter's outline points into a small network: nodes, plus lines to each node's two nearest neighbours.
// A few extra "spill" nodes sit just outside the letter and fade out.
function buildNetwork(pts: Pt[]) {
  const c = centroidOf(pts);
  // Every 5th point (from the 3rd on), at most 3, gets a spill node pushed outward from the middle.
  const spill = pts
    .filter((_, i) => i % 5 === 2)
    .slice(0, 3)
    .map((p) => {
      const d = Math.hypot(p.x - c.x, p.y - c.y) || 1;
      return { x: p.x + ((p.x - c.x) / d) * SPILL_DISTANCE, y: p.y + ((p.y - c.y) / d) * SPILL_DISTANCE, from: p };
    });

  // [from, to, isSpill] for every line; a pair of points is linked only once.
  const lines: [Pt, Pt, boolean][] = [];
  const linked = new Set<string>();
  pts.forEach((p, i) => {
    const byDistance = pts
      .map((q, j) => ({ j, d: Math.hypot(q.x - p.x, q.y - p.y) }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d);
    for (const { j } of byDistance.slice(0, 2)) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (linked.has(key)) continue;
      linked.add(key);
      lines.push([p, pts[j], false]);
    }
  });
  for (const s of spill) lines.push([s.from, s, true]);

  const nodes = [...pts.map((p) => ({ ...p, spill: false })), ...spill.map((s) => ({ x: s.x, y: s.y, spill: true }))];
  return { nodes, lines };
}

// The network drawn over the active letter. With `build`, nodes pop in one by one and then the lines draw.
export function Network({ letter, layout, count, build }: { letter: Letter; layout: Layout; count: number; build: boolean }) {
  const { nodes, lines } = useMemo(
    () => buildNetwork(outline(letter.char, layout.font, layout.ascent, letter.w, letter.h, count)),
    [letter, layout, count],
  );
  const lineDelay = build ? nodes.length * 0.025 : 0; // lines start after the last node has appeared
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
            className={spill ? "nw-line is-spill" : "nw-line"}
            d={`M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}`}
            initial={build ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: lineDelay + i * 0.008 }}
          />
        ))}
        {/* data-x/y: the node's resting place; the animation loop leans it toward the pointer from there. */}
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
