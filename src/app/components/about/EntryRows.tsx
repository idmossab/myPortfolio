import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { BackgroundEntry } from "../../../content/portfolio";
import { easeOut } from "../../motion";

// A list of jobs or schools. Rows with a note open and close on click.
export function EntryRows({ entries, id }: { entries: BackgroundEntry[]; id: string }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className="journey-rows">
      {entries.map((entry, i) => {
        const key = `${id}-${i}`;
        const expanded = open === key;
        const head = (
          <span className="journey-head">
            <span className="journey-period">{entry.period}</span>
            <span className="journey-title">{entry.title}</span>
            <span className="journey-place">{entry.detail}</span>
          </span>
        );
        return (
          <li key={key}>
            {entry.note ? (
              <button
                className="journey-row"
                aria-expanded={expanded}
                aria-controls={`${key}-detail`}
                onClick={() => setOpen(expanded ? null : key)}
              >
                {head}
                <ChevronDown size={18} aria-hidden="true" className="journey-chevron" />
              </button>
            ) : (
              <div className="journey-row">{head}</div>
            )}
            <AnimatePresence initial={false}>
              {entry.note && expanded && (
                <motion.div
                  id={`${key}-detail`}
                  className="journey-detail"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: easeOut }}
                >
                  <p>{entry.note}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
