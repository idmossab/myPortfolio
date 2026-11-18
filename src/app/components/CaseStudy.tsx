import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { Project } from "../../content/portfolio";
import { EntryFacts, ProjectLinks } from "./ProjectParts";

// Ease-out without overshoot, shared by every case-study transition.
export const easeOut = [0.22, 1, 0.36, 1] as const;
export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
};
const SLIDE_MS = 3500;

export function CaseStudy({
  project,
  number,
  onOpen,
}: {
  project: Project;
  number: string;
  onOpen: (project: Project) => void;
}) {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const entry = project.entries[active];
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: gauge } = useScroll({
    target: root,
    offset: ["start 0.75", "end 0.5"],
  });
  const parallax = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [20, -20]);
  return (
    <motion.article
      ref={root}
      className={`case-study is-${project.frame}`}
      aria-labelledby={`${project.id}-title`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="case-gauge" aria-hidden="true">
        <motion.span style={{ scaleY: gauge }} />
      </div>
      <motion.div
        className="case-copy"
        variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.p className="case-label" variants={fadeUp}>
          <span>{number}</span>
          {project.category}
        </motion.p>
        <motion.h3 id={`${project.id}-title`} variants={fadeUp}>
          {project.title}
        </motion.h3>
        <motion.div variants={fadeUp}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: easeOut }}
            >
              {project.entries.length > 1 && (
                <p className="case-entry-name" aria-live="polite">
                  {entry.name}
                </p>
              )}
              <EntryFacts entry={entry} />
              <ProjectLinks links={entry.links} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <motion.button
          className="case-details"
          variants={fadeUp}
          onClick={() => onOpen(project)}
        >
          All details and screenshots
          <ArrowRight size={18} aria-hidden="true" />
        </motion.button>
      </motion.div>
      <motion.div
        className="case-device"
        style={{ y: parallax }}
        variants={{
          hidden: { opacity: 0, x: 24, scale: 0.96 },
          shown: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: { duration: 0.6, ease: easeOut, delay: 0.24 },
          },
        }}
      >
        <Tilt>
          {project.frame === "phone" ? (
            <PhoneFrame project={project} />
          ) : (
            <BrowserFrame project={project} active={active} onSelect={setActive} />
          )}
        </Tilt>
      </motion.div>
    </motion.article>
  );
}

// Pointer tilt, desktop pointers only, at most 4 degrees on each axis.
function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const fine =
    typeof window !== "undefined" &&
    window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const set = (x: number, y: number) => {
    ref.current?.style.setProperty("--tilt-x", `${(-y * 8).toFixed(2)}deg`);
    ref.current?.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
  };
  if (reduce || !fine) return <div className="case-tilt">{children}</div>;
  return (
    <div
      ref={ref}
      className="case-tilt"
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        const box = event.currentTarget.getBoundingClientRect();
        set(
          (event.clientX - box.left) / box.width - 0.5,
          (event.clientY - box.top) / box.height - 0.5,
        );
      }}
      onPointerLeave={() => set(0, 0)}
    >
      {children}
    </div>
  );
}

function PhoneFrame({ project }: { project: Project }) {
  const shots = project.entries[0].shots;
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(track, { amount: 0.5 });
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const go = (next: number) => {
    const el = track.current;
    if (!el) return;
    const n = (next + shots.length) % shots.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  const autoplay = !reduce && !hovered && !stopped && inView;
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div
      className="phone-carousel"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false);
      }}
    >
      <div className="phone">
        <div
          ref={track}
          className="phone-track"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${project.title} screenshots`}
          tabIndex={0}
          onScroll={(event) => {
            const el = event.currentTarget;
            setIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
        >
          {shots.map((shot, i) => (
            <div
              className="phone-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${shots.length}`}
              key={shot.src}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button
          className="carousel-arrow"
          onClick={() => go(index - 1)}
          aria-label="Previous screenshot"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <div className="carousel-dots">
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              aria-label={`Show screenshot ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          className="carousel-arrow"
          onClick={() => go(index + 1)}
          aria-label="Next screenshot"
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        {!reduce && (
          <button
            className="carousel-arrow carousel-pause"
            onClick={() => setStopped((value) => !value)}
            aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
          >
            {stopped ? (
              <Play size={16} aria-hidden="true" />
            ) : (
              <Pause size={16} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}

function BrowserFrame({
  project,
  active,
  onSelect,
}: {
  project: Project;
  active: number;
  onSelect: (index: number) => void;
}) {
  const tabs = project.entries;
  const shot = tabs[active].shots[0];
  const tabId = (i: number) => `${project.id}-tab-${i}`;
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    onSelect(next);
    document.getElementById(tabId(next))?.focus();
  };
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div
          className="browser-tabs"
          role="tablist"
          aria-label={`${project.title}`}
          onKeyDown={onKeyDown}
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.name}
              id={tabId(i)}
              role="tab"
              aria-selected={i === active}
              aria-controls={`${project.id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => onSelect(i)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>
      <div
        className="browser-view"
        id={`${project.id}-panel`}
        role="tabpanel"
        aria-labelledby={tabId(active)}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="browser-shot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: easeOut }}
          >
            {shot ? (
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="browser-empty">
                <strong>{tabs[active].name}</strong>
                <span>Screenshot coming soon.</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
