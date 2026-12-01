import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { profile } from "../../content/portfolio";
import { prefersReducedMotion } from "../motion";

// Flat, then a few small waves; y = 10 is the baseline the wave settles onto.
const WAVE =
  "M1 10 H62 C70 10 72 3 80 3 S92 17 100 17 S112 3 120 3 S132 17 140 17 S152 5 160 5 S172 15 180 15 S192 7 200 7 S212 13 220 13 S232 10 240 10 H279";
const SIGNAL_KEY = "signal-name-played"; // sessionStorage flag: the animation plays once per visit
const easeOutCubic = [0.33, 1, 0.68, 1] as const;

function playedSignal() {
  try {
    return sessionStorage.getItem(SIGNAL_KEY) === "1";
  } catch {
    return false; // storage blocked: play it, but nothing breaks
  }
}

// One letter of the name; it appears when the line's tip passes its position x (0–1).
function Letter({ char, x, head }: { char: string; x: number; head: MotionValue<number> }) {
  const opacity = useTransform(head, [x - 0.03, x + 0.01], [0, 1]);
  return <motion.span style={{ opacity }}>{char === " " ? " " : char}</motion.span>;
}

// The name is written by an oscilloscope line once per visit, then underlined.
// One motion value drives both the stroke and the letters so they never drift apart.
export function SignalName() {
  const name = profile.name;
  const [play] = useState(() => !prefersReducedMotion() && !playedSignal());
  const wave = useRef<SVGPathElement>(null);
  const table = useRef<number[]>([]);
  const draw = useMotionValue(play ? 0 : 1);
  const settle = useMotionValue(play ? 0 : 1);
  // Map drawn length (0–1) to the x of the line's tip (0–1), from the real path.
  const head = useTransform(draw, (v) => {
    const t = table.current;
    return t.length ? t[Math.round(v * (t.length - 1))] : v;
  });
  const flatten = useTransform(settle, (v) => 1 - v);
  useEffect(() => {
    try {
      sessionStorage.setItem(SIGNAL_KEY, "1");
    } catch {
      /* storage blocked: the signal may replay, which is harmless */
    }
    const path = wave.current;
    if (!play || !path) return;
    const length = path.getTotalLength();
    table.current = Array.from({ length: 101 }, (_, i) => path.getPointAtLength((i / 100) * length).x / 280);
    // Draw the wave, then flatten it into the underline.
    let rest: ReturnType<typeof animate> | undefined;
    const run = animate(draw, 1, { delay: 0.2, duration: 1.2, ease: easeOutCubic });
    run.then(() => {
      rest = animate(settle, 1, { duration: 0.4, ease: easeOutCubic });
    });
    return () => {
      run.stop();
      rest?.stop();
    };
  }, [play, draw, settle]);
  return (
    <p className="signal-name">
      <span className="contact-sr-only">{name}</span>
      <span className="signal-letters" aria-hidden="true">
        {[...name].map((char, i, all) => (
          <Letter key={i} char={char} x={(i + 0.5) / all.length} head={head} />
        ))}
      </span>
      {/* Keeps its own aspect ratio (no stretching), so it stays sharp at any width. */}
      <svg className="signal-line" viewBox="0 0 280 20" aria-hidden="true">
        {play && (
          <motion.g style={{ scaleY: flatten, opacity: flatten }}>
            <motion.path ref={wave} d={WAVE} style={{ pathLength: draw }} />
          </motion.g>
        )}
        {/* The wave settles into this flat underline, which stays. */}
        <motion.path className="signal-underline" d="M1 10 H279" style={{ opacity: settle }} />
      </svg>
    </p>
  );
}
