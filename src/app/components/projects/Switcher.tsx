import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useI18n } from "../../i18n";
import { onTabListKeyDown } from "../../keyboard";
import { easeOut } from "../../motion";
import { ProjectCopy } from "./ProjectCopy";
import { TabProgress } from "./TabProgress";
import { projectCount, type OpenProject } from "./projectOrder";
import { useEntries } from "./useEntries";
import { Chips } from "./visuals/Chips";
import { iconFor } from "./visuals/icons";
import { Visual } from "./visuals/Visual";

// Desktop: tabs | text | visual in one panel.
// Pinned: the panel sticks while the section scrolls, and the scroll position picks the project.
// Not pinned (reduced motion): a plain tab panel that switches instantly.
export function Switcher({ pinned, onOpen }: { pinned: boolean; onOpen: OpenProject }) {
  const { t } = useI18n();
  const projects = t.projects;
  const scroller = useRef<HTMLDivElement>(null);
  // Set while a tab click scrolls the page to that project.
  const scrollTarget = useRef<{ index: number; until: number } | null>(null);
  const [active, setActive] = useState(0);
  const { entryOf, setEntry } = useEntries();

  // 0 at the top of the scroller, projectCount at its end.
  const { scrollYProgress } = useScroll({ target: scroller, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, (v) => v * projectCount);
  useMotionValueEvent(position, "change", (v) => {
    if (!pinned) return;
    const index = Math.min(projectCount - 1, Math.max(0, Math.floor(v)));
    // While a tab click scrolls the page, skip the projects passed on the way.
    const goal = scrollTarget.current;
    if (goal && index !== goal.index && performance.now() < goal.until) return;
    scrollTarget.current = null;
    setActive(index);
  });

  const select = (index: number) => {
    setActive(index);
    const el = scroller.current;
    if (!pinned || !el) return;
    // Scroll to the middle of that project's part of the scroller.
    scrollTarget.current = { index, until: performance.now() + 1500 };
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((index + 0.5) / projectCount) * range, behavior: "smooth" });
  };

  const project = projects[active];
  const entry = entryOf(project);
  const panel = (
    <div className={pinned ? "switcher is-pinned" : "switcher"}>
      <div
        className="switcher-tabs"
        role="tablist"
        aria-label={t.ui.projects.tabs}
        aria-orientation="vertical"
        onKeyDown={(event) => onTabListKeyDown(event, projectCount, active, select)}
      >
        {projects.map((item, i) => {
          const Icon = iconFor(item.icon);
          const selected = i === active;
          return (
            <button
              key={item.id}
              id={`project-tab-${item.id}`}
              className="switcher-tab"
              role="tab"
              aria-selected={selected}
              aria-controls="project-tabpanel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
            >
              {selected && (
                <motion.span className="tab-indicator" layoutId="project-tab-indicator" transition={{ duration: 0.3, ease: easeOut }} />
              )}
              <span className="tab-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="tab-text">
                <strong>{item.tab}</strong>
                <small>{item.category}</small>
              </span>
              {pinned && <TabProgress progress={position} index={i} />}
            </button>
          );
        })}
      </div>
      <div className={`switcher-panel is-${project.visual}`} id="project-tabpanel" role="tabpanel" aria-labelledby={`project-tab-${project.id}`}>
        <div className="switcher-copy">
          <AnimatePresence mode="wait" initial={false}>
            <ProjectCopy key={`${project.id}-${entry}`} project={project} entry={entry} onOpen={onOpen} animate={pinned} />
          </AnimatePresence>
        </div>
        <div className={`switcher-stage is-${project.visual}`}>
          <AnimatePresence initial={false}>
            <motion.div
              key={project.id}
              className="stage-visual"
              initial={pinned ? { opacity: 0, scale: 0.96, rotateY: -8 } : false}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={pinned ? { opacity: 0, scale: 0.98 } : undefined}
              transition={{ duration: 0.4, ease: easeOut }}
            >
              <Visual project={project} entry={entry} onEntry={setEntry(project)} />
            </motion.div>
          </AnimatePresence>
          <AnimatePresence initial={false}>
            <Chips key={project.id} chips={project.chips} />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  if (!pinned) return panel;
  // A tall scroller gives each project 70% of a screen of scrolling; the panel sticks inside it.
  return (
    <div ref={scroller} className="switcher-scroller" style={{ height: `calc(${projectCount} * 70svh + 100svh)` }}>
      <div className="switcher-sticky">{panel}</div>
    </div>
  );
}
