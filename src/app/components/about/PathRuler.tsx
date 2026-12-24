import { useEffect, useRef, useState } from "react";
import { Atom, Box, Code2, Megaphone, Wrench } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useI18n } from "../../i18n";
import { onTabListKeyDown } from "../../keyboard";
import { useMediaQuery } from "../../useMediaQuery";

const pathIcons = { atom: Atom, wrench: Wrench, code: Code2, megaphone: Megaphone, box: Box };

// The career path as clickable stops (Physics → … → Now); the chosen stop's lesson is shown below.
export function PathRuler() {
  const { t } = useI18n();
  const path = t.about.path;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(path.length - 1);
  const step = path[active];
  const row = useRef<HTMLDivElement>(null);
  // Phones: a vertical timeline; tapping a step opens its lesson under it ("Now" starts open).
  const phone = useMediaQuery("(max-width: 767px)");
  const [open, setOpen] = useState<number | null>(path.length - 1);

  // On phones the stops scroll sideways: keep the active one in view (row only, not the page).
  useEffect(() => {
    const el = row.current;
    const stop = el?.querySelectorAll<HTMLElement>("[role=tab]")[active];
    if (el && stop && el.scrollWidth > el.clientWidth) el.scrollTo({ left: stop.offsetLeft - el.offsetLeft });
  }, [active]);

  if (phone)
    return (
      <ol className="path-ruler path-timeline" aria-label={t.ui.about.path}>
        {path.map((item, i) => {
          const Icon = pathIcons[item.icon as keyof typeof pathIcons];
          return (
            <li key={item.title} className={i === path.length - 1 ? "is-now" : undefined}>
              <button
                className="path-step"
                aria-expanded={open === i}
                aria-controls={`path-step-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="path-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="path-step-text">
                  <span className="path-year">{item.year}</span>
                  <strong>{item.title}</strong>
                </span>
              </button>
              <div id={`path-step-${i}`} className="path-step-lesson" hidden={open !== i}>
                {item.overline && <p className="path-lesson-overline">{item.overline}</p>}
                <p>{item.lesson}</p>
              </div>
            </li>
          );
        })}
      </ol>
    );

  return (
    <div className="path-ruler">
      <div
        ref={row}
        className="path-stops"
        role="tablist"
        aria-label={t.ui.about.path}
        onKeyDown={(event) => onTabListKeyDown(event, path.length, active, setActive)}
      >
        {/* Grey up to the last past stop, orange into "Now", then dots: the path goes on. */}
        <span className="path-track" aria-hidden="true">
          <span className="path-track-now" />
          <span className="path-track-next" />
        </span>
        {path.map((item, i) => {
          const Icon = pathIcons[item.icon as keyof typeof pathIcons];
          const isNow = i === path.length - 1;
          return (
            <button
              key={item.title}
              id={`path-tab-${i}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="path-lesson"
              tabIndex={i === active ? 0 : -1}
              className={isNow ? "path-stop is-now" : "path-stop"}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="path-icon">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="path-year">{item.year}</span>
              <strong>{item.title}</strong>
            </button>
          );
        })}
      </div>
      <div id="path-lesson" className="path-lesson" role="tabpanel" aria-labelledby={`path-tab-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.title}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <p className="path-lesson-overline">{step.overline ?? step.title}</p>
            <p>{step.lesson}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
