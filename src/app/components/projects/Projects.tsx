import {
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { Project } from "../../content/portfolio";
import { dictionaries } from "../../content/i18n";
import { useI18n } from "../i18n";
import { EntryFacts, ProjectLinks } from "./ProjectParts";
import { Chips, Visual, easeOut, iconFor } from "./ProjectVisuals";
import { Zone01 } from "./Zone01";

type Open = (project: Project) => void;
const order = dictionaries.en.projects.map((p) => p.id); // same order in every language
const count = order.length;
// Entry numbers within section 02.
const entryNumber = (project: Project) => `2.${order.indexOf(project.id) + 1}`;

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// Which extension tab each project shows (only the browser visual has several).
function useEntries() {
  const [entries, setEntries] = useState<Record<string, number>>({});
  const entryOf = (project: Project) => entries[project.id] ?? 0;
  const setEntry = (project: Project) => (index: number) =>
    setEntries((current) => ({ ...current, [project.id]: index }));
  return { entryOf, setEntry };
}

export function Projects({ onOpen }: { onOpen: Open }) {
  const ui = useI18n().t.ui.projects;
  const wide = useMedia("(min-width: 900px)");
  const reduce = useReducedMotion();
  return (
    <section
      id="projects"
      className="projects-section page-width"
      aria-labelledby="projects-title"
    >
      <p className="section-overline">
        <span className="section-number">02</span>
        {ui.overline}
        <span className="section-rule" aria-hidden="true" />
        <span className="section-reading">{ui.count(count)}</span>
      </p>
      <div className="projects-heading">
        <h2 id="projects-title">
          {ui.heading[0]}
          <br />
          {ui.heading[1]}
        </h2>
        <p>
          {ui.intro[0]}
          <br className="desktop-break" /> {ui.intro[1]}
        </p>
      </div>
      {wide ? (
        <Switcher pinned={!reduce} onOpen={onOpen} />
      ) : (
        <SwipeCards onOpen={onOpen} />
      )}
      <Zone01 number={`02.${count + 1}`} />
    </section>
  );
}

function ProjectCopy({
  project,
  entry,
  onOpen,
  animate,
}: {
  project: Project;
  entry: number;
  onOpen: Open;
  animate: boolean;
}) {
  const current = project.entries[entry];
  const ui = useI18n().t.ui.projects;
  const line = {
    hidden: { opacity: 0, y: 16 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.35, ease: easeOut } },
  };
  return (
    <motion.div
      className="project-copy"
      initial={animate ? "hidden" : false}
      animate="shown"
      exit={animate ? "exit" : undefined}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: 0.06 } },
        exit: { opacity: 0, y: -16, transition: { duration: 0.2, ease: easeOut } },
      }}
    >
      <motion.p className="case-label" variants={line}>
        <span>{entryNumber(project)}</span>
        {project.category}
      </motion.p>
      <motion.h3 variants={line}>{project.title}</motion.h3>
      {project.entries.length > 1 && (
        <motion.p className="case-entry-name" variants={line}>
          {current.name}
        </motion.p>
      )}
      <motion.div variants={line}>
        <EntryFacts entry={current} />
      </motion.div>
      <motion.div variants={line}>
        <ProjectLinks links={current.links} />
      </motion.div>
      <motion.button
        className="case-details"
        variants={line}
        onClick={() => onOpen(project)}
      >
        {ui.details}
        <ArrowRight size={18} aria-hidden="true" />
      </motion.button>
    </motion.div>
  );
}

function TabProgress({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const fill = useTransform(progress, (v) => Math.min(1, Math.max(0, v - index)));
  return (
    <span className="tab-progress" aria-hidden="true">
      <motion.span style={{ scaleX: fill }} />
    </span>
  );
}

// Desktop: one sticky panel. Pinned, scroll position picks the project;
// with reduced motion it is a plain tab panel that switches instantly.
function Switcher({ pinned, onOpen }: { pinned: boolean; onOpen: Open }) {
  const { t } = useI18n();
  const projects = t.projects;
  const scroller = useRef<HTMLDivElement>(null);
  const target = useRef<{ index: number; until: number } | null>(null);
  const [active, setActive] = useState(0);
  const { entryOf, setEntry } = useEntries();
  const { scrollYProgress } = useScroll({
    target: scroller,
    offset: ["start start", "end end"],
  });
  const position = useTransform(scrollYProgress, (v) => v * count);
  useMotionValueEvent(position, "change", (v) => {
    if (!pinned) return;
    const index = Math.min(count - 1, Math.max(0, Math.floor(v)));
    // While a tab click scrolls the page, skip the projects passed on the way.
    const goal = target.current;
    if (goal && index !== goal.index && performance.now() < goal.until) return;
    target.current = null;
    setActive(index);
  });
  const select = (index: number) => {
    setActive(index);
    const el = scroller.current;
    if (!pinned || !el) return;
    target.current = { index, until: performance.now() + 1500 };
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((index + 0.5) / count) * range, behavior: "smooth" });
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + count) % count;
    select(next);
    document.getElementById(`project-tab-${projects[next].id}`)?.focus();
  };
  const project = projects[active];
  const entry = entryOf(project);
  const panel = (
    <div className={`switcher${pinned ? " is-pinned" : ""}`}>
      <div
        className="switcher-tabs"
        role="tablist"
        aria-label={t.ui.projects.tabs}
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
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
                <motion.span
                  className="tab-indicator"
                  layoutId="project-tab-indicator"
                  transition={{ duration: 0.3, ease: easeOut }}
                />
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
      <div
        className="switcher-panel"
        id="project-tabpanel"
        role="tabpanel"
        aria-labelledby={`project-tab-${project.id}`}
      >
        <div className="switcher-copy">
          <AnimatePresence mode="wait" initial={false}>
            <ProjectCopy
              key={`${project.id}-${entry}`}
              project={project}
              entry={entry}
              onOpen={onOpen}
              animate={pinned}
            />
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
  return (
    <div
      ref={scroller}
      className="switcher-scroller"
      style={{ height: `calc(${count} * 70svh + 100svh)` }}
    >
      <div className="switcher-sticky">{panel}</div>
    </div>
  );
}

// Under 900px: one swipe card per project, visual on top, text below.
function SwipeCards({ onOpen }: { onOpen: Open }) {
  const { t } = useI18n();
  const projects = t.projects;
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { entryOf, setEntry } = useEntries();
  const step = () => {
    const cards = track.current?.children;
    return cards && cards.length > 1
      ? (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft
      : 1;
  };
  return (
    <div className="swipe">
      <div
        ref={track}
        className="swipe-track"
        role="region"
        aria-roledescription="carousel"
        aria-label={t.ui.projects.tabs}
        onScroll={(event) =>
          setIndex(Math.round(event.currentTarget.scrollLeft / step()))
        }
      >
        {projects.map((project, i) => (
          <article
            key={project.id}
            className="swipe-card"
            role="group"
            aria-roledescription="slide"
            aria-label={t.ui.projects.slide(i + 1, count, project.title)}
          >
            <div className={`swipe-stage is-${project.visual}`}>
              <Visual
                project={project}
                entry={entryOf(project)}
                onEntry={setEntry(project)}
              />
            </div>
            <Chips chips={project.chips} still />
            <ProjectCopy
              project={project}
              entry={entryOf(project)}
              onOpen={onOpen}
              animate={false}
            />
          </article>
        ))}
      </div>
      <div className="swipe-dots">
        {projects.map((project, i) => (
          <button
            key={project.id}
            aria-label={t.ui.projects.show(i + 1, project.title)}
            aria-current={i === index ? "true" : undefined}
            onClick={() =>
              track.current?.scrollTo({ left: i * step(), behavior: "smooth" })
            }
          />
        ))}
      </div>
    </div>
  );
}
