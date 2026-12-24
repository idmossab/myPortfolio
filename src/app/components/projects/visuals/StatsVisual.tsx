import { Eye, Facebook, Instagram, Music2, Sparkles, Youtube } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useI18n } from "../../../i18n";
import { easeOut } from "../../../motion";
import { CountUp } from "../../CountUp";

const platforms = [
  { name: "YouTube", Icon: Youtube },
  { name: "TikTok", Icon: Music2 },
  { name: "Instagram", Icon: Instagram },
  { name: "Facebook", Icon: Facebook },
];

// Real numbers only: the 2M+ views and the four platforms from the CV.
export function StatsVisual() {
  const v = useI18n().t.ui.visuals;
  const reduce = useReducedMotion();
  return (
    <div className="stats-visual">
      <p className="stats-visual-label">
        <Eye size={16} aria-hidden="true" />
        {v.statsLabel}
      </p>
      <p className="stats-visual-value" role="img" aria-label={v.statsValue}>
        <CountUp value={2} />
        <small aria-hidden="true">{v.statsUnit}</small>
      </p>
      <ul className="stats-visual-platforms">
        {platforms.map(({ name, Icon }, i) => (
          <motion.li
            key={name}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: easeOut, delay: 0.25 + i * 0.06 }}
          >
            <Icon size={18} aria-hidden="true" />
            {name}
          </motion.li>
        ))}
      </ul>
      <p className="stats-visual-foot">
        <Sparkles size={15} aria-hidden="true" />
        {v.statsFoot}
      </p>
    </div>
  );
}
