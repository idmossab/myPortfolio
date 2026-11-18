import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Clapperboard,
  Copy,
  Eye,
  Facebook,
  GraduationCap,
  Instagram,
  Languages,
  Layers,
  Megaphone,
  MessageCircle,
  Music2,
  Package,
  Pause,
  Play,
  Puzzle,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Terminal,
  WifiOff,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import type { Chip, Project } from "../../content/portfolio";
import { CountUp } from "./Hero";

export const icons = {
  smartphone: Smartphone,
  puzzle: Puzzle,
  clapperboard: Clapperboard,
  bag: ShoppingBag,
  levels: GraduationCap,
  offline: WifiOff,
  languages: Languages,
  store: Store,
  terminal: Terminal,
  layers: Layers,
  copy: Copy,
  views: Eye,
  share: Share2,
  sparkles: Sparkles,
  cash: Banknote,
  megaphone: Megaphone,
} as const;
export const iconFor = (key: string) => icons[key as keyof typeof icons] ?? Sparkles;

// Ease-out without overshoot, shared by every case-study transition.
export const easeOut = [0.22, 1, 0.36, 1] as const;
const SLIDE_MS = 3500;

export function PhoneFrame({ project }: { project: Project }) {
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

export function BrowserFrame({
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
  const list = useRef<HTMLDivElement>(null);
  // Keep the active tab visible when the tab bar scrolls (narrow screens).
  useEffect(() => {
    const bar = list.current;
    const tab = bar?.children[active] as HTMLElement | undefined;
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - bar.offsetLeft - 8 });
  }, [active]);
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
          ref={list}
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

// Real numbers only: the 2M+ views and the four platforms from the CV.
function StatsVisual() {
  const reduce = useReducedMotion();
  const platforms = [
    { name: "YouTube", Icon: Youtube },
    { name: "TikTok", Icon: Music2 },
    { name: "Instagram", Icon: Instagram },
    { name: "Facebook", Icon: Facebook },
  ];
  return (
    <div className="stats-visual">
      <p className="stats-visual-label">
        <Eye size={16} aria-hidden="true" />
        Views on AI-made content
      </p>
      <p className="stats-visual-value" aria-label="Over 2 million">
        <CountUp value={2} />
        <small aria-hidden="true">M+</small>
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
        AI video + audio · YouTube Ads · DistroKid
      </p>
    </div>
  );
}

// Diagram of the campaign flow; no figures, because none are confirmed.
function FunnelVisual() {
  const reduce = useReducedMotion();
  const steps = [
    { name: "Ad", note: "Facebook · Instagram · WhatsApp", Icon: Megaphone },
    { name: "Message", note: "Buyer gets in touch", Icon: MessageCircle },
    { name: "Order", note: "Cash on delivery", Icon: Package },
  ];
  return (
    <ol className="funnel-visual" aria-label="Campaign flow: Ad, Message, Order">
      {steps.map(({ name, note, Icon }, i) => (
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
          {i < steps.length - 1 && <i className="funnel-link" aria-hidden="true" />}
        </motion.li>
      ))}
    </ol>
  );
}

export function Visual({
  project,
  entry,
  onEntry,
}: {
  project: Project;
  entry: number;
  onEntry: (index: number) => void;
}) {
  if (project.visual === "phone") return <PhoneFrame project={project} />;
  if (project.visual === "browser")
    return <BrowserFrame project={project} active={entry} onSelect={onEntry} />;
  if (project.visual === "stats") return <StatsVisual />;
  return <FunnelVisual />;
}

// Chips leave fast and enter last; the inner span floats 2–4px in CSS.
export function Chips({ chips, still = false }: { chips: Chip[]; still?: boolean }) {
  const reduce = useReducedMotion();
  const animated = !still && !reduce;
  return (
    <motion.ul
      className={`chips${still ? " is-row" : ""}`}
      aria-label="Highlights"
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
