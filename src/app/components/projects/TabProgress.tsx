import { motion, useTransform, type MotionValue } from "motion/react";

// Thin bar under a project tab that fills while the page scrolls through that project.
export function TabProgress({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const fill = useTransform(progress, (v) => Math.min(1, Math.max(0, v - index)));
  return (
    <span className="tab-progress" aria-hidden="true">
      <motion.span style={{ scaleX: fill }} />
    </span>
  );
}
