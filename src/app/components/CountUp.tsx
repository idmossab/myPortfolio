import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { prefersReducedMotion } from "../motion";

// A number that counts up from 0 when it scrolls into view, like an instrument settling.
// With reduced motion it shows the final value straight away.
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(() =>
    prefersReducedMotion() || !("IntersectionObserver" in window) ? String(value) : "0",
  );
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return setShown(String(value));
    const controls = animate(0, value, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (v) => setShown(v.toFixed(1)),
      onComplete: () => setShown(String(value)),
    });
    return () => controls.stop();
  }, [inView, value]);
  return (
    <span ref={ref} aria-hidden="true">
      {shown}
    </span>
  );
}
