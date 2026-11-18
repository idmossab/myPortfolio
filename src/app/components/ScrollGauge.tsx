import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const SECTIONS = ["home", "projects", "about", "contact"];
const SWEEP = 135; // the arc runs from -135° to +135°, open at the bottom
const point = (deg: number, r: number) => {
  const rad = (deg * Math.PI) / 180;
  return [22 + r * Math.sin(rad), 22 - r * Math.cos(rad)].map((v) => v.toFixed(2));
};
const [startX, startY] = point(-SWEEP, 17);
const [endX, endY] = point(SWEEP, 17);
const INTERACTIVE =
  "a, button, input, textarea, select, label, [role=tab], [tabindex]:not([tabindex=\"-1\"])";
// True when a link, button or field sits under the dial (corners and centre).
function coversControl(gauge: HTMLElement) {
  const r = gauge.getBoundingClientRect();
  const points = [
    [r.left + r.width / 2, r.top + r.height / 2],
    [r.left + 3, r.top + 3],
    [r.right - 3, r.top + 3],
    [r.left + 3, r.bottom - 3],
    [r.right - 3, r.bottom - 3],
  ];
  return points.some(([x, y]) =>
    document
      .elementsFromPoint(x, y)
      .some((el) => !gauge.contains(el) && el.closest(INTERACTIVE)),
  );
}
const ticks = [-SWEEP, -SWEEP / 2, 0, SWEEP / 2, SWEEP].map((deg) => [
  ...point(deg, 13.5),
  ...point(deg, 17),
]);

// Dashboard-style page-progress dial; also the "back to top" button.
export function ScrollGauge() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 });
  const rotate = useTransform(reduce ? scrollYProgress : smooth, [0, 1], [-SWEEP, SWEEP]);
  const button = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState({ visible: false, section: 1 });
  const update = () => {
    const tops = SECTIONS.map(
      (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
    );
    const atEnd =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
    const section = atEnd ? SECTIONS.length : Math.max(1, tops.filter((t) => t <= 180).length);
    // Hidden on the hero. On narrow screens it also steps aside for Contact
    // (form, buttons) and for any control that scrolls underneath it.
    const narrow = window.innerWidth < 768;
    const visible =
      tops[1] <= window.innerHeight * 0.5 &&
      !(
        narrow &&
        (tops[3] < window.innerHeight || (button.current && coversControl(button.current)))
      );
    setState((s) => (s.visible === visible && s.section === section ? s : { visible, section }));
  };
  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <motion.button
      ref={button}
      className="scroll-gauge"
      aria-label="Back to top"
      aria-hidden={state.visible ? undefined : true}
      tabIndex={state.visible ? 0 : -1}
      initial={false}
      animate={{ opacity: state.visible ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
      style={{ pointerEvents: state.visible ? "auto" : "none" }}
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" })}
    >
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <path
          className="gauge-arc"
          d={`M${startX} ${startY} A17 17 0 1 1 ${endX} ${endY}`}
        />
        {ticks.map(([x1, y1, x2, y2]) => (
          <line key={`${x1}${y1}`} className="gauge-tick" x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
        <motion.g style={{ rotate, originX: 0.5, originY: 1 }}>
          <line className="gauge-needle" x1="22" y1="22" x2="22" y2="9" />
        </motion.g>
        <circle className="gauge-hub" cx="22" cy="22" r="2" />
        <text className="gauge-label" x="22" y="36" textAnchor="middle">
          {String(state.section).padStart(2, "0")}
        </text>
      </svg>
    </motion.button>
  );
}
