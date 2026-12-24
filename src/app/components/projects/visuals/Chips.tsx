import { motion, useReducedMotion } from "motion/react";
import type { Chip } from "../../../../content/portfolio";
import { useI18n } from "../../../i18n";
import { easeOut } from "../../../motion";
import { iconFor } from "./icons";

// Small highlight labels around the visual. They leave fast and enter last;
// the inner span floats 2–4px in CSS. `still`: a plain row without animation (swipe cards).
export function Chips({ chips, still = false }: { chips: Chip[]; still?: boolean }) {
  const v = useI18n().t.ui.visuals;
  const reduce = useReducedMotion();
  const animated = !still && !reduce;
  if (!chips.length) return null;
  return (
    <motion.ul
      className={still ? "chips is-row" : "chips"}
      aria-label={v.highlights}
      initial={animated ? "hidden" : false}
      animate="shown"
      exit={animated ? "exit" : undefined}
      variants={{
        hidden: {},
        shown: { transition: { delayChildren: 0.3, staggerChildren: 0.06 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }}
    >
      {chips.map((chip, i) => {
        const Icon = iconFor(chip.icon);
        return (
          <motion.li
            key={chip.label}
            className={`chip chip-${i}`}
            variants={{
              hidden: { opacity: 0, y: 8, scale: 0.96 },
              shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: easeOut } },
            }}
          >
            <span className="chip-float">
              <Icon size={15} aria-hidden="true" />
              {chip.label}
            </span>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
