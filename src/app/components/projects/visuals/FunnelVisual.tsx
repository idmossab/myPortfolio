import { Megaphone, MessageCircle, Package } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useI18n } from "../../../i18n";
import { easeOut } from "../../../motion";

const stepIcons = [Megaphone, MessageCircle, Package];

// Diagram of the campaign flow; no figures, because none are confirmed.
export function FunnelVisual() {
  const reduce = useReducedMotion();
  const v = useI18n().t.ui.visuals;
  const steps = v.funnelSteps;
  return (
    <ol className="funnel-visual" aria-label={v.funnel}>
      {steps.map(({ name, note }, i) => {
        const Icon = stepIcons[i];
        const isLast = i === steps.length - 1;
        return (
          <motion.li
            key={name}
            initial={reduce ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: easeOut, delay: 0.1 + i * 0.12 }}
          >
            <span className="funnel-icon">
              <Icon size={22} aria-hidden="true" />
            </span>
            <span>
              <strong>{name}</strong>
              <small>{note}</small>
            </span>
            {!isLast && <i className="funnel-link" aria-hidden="true" />}
          </motion.li>
        );
      })}
    </ol>
  );
}
