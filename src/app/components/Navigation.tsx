import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { profile } from "../../content/portfolio";
import type { Lang } from "../../content/i18n";
import { useI18n } from "../i18n";
const ids = ["home", "projects", "about", "contact"];
const THRESHOLD = 180; // a section counts as reached when its top passes this line
const MARKER_SPRING = { stiffness: 260, damping: 38, mass: 0.6 }; // smooth, no overshoot
const LINE_Y = 4; // the line's height inside its SVG; the black hole sits on it
const HOLE_R = 9;

// One path: straight, then it dips under and around the black hole (lensing), then straight again.
function linePath(x: number, width: number) {
  const reach = 34;
  const deep = LINE_Y + HOLE_R + 3;
  const a = Math.max(0, x - reach);
  const b = Math.min(width, x + reach);
  return `M0 ${LINE_Y} H${a.toFixed(1)} C${(x - 16).toFixed(1)} ${LINE_Y} ${(x - 13).toFixed(1)} ${deep} ${x.toFixed(1)} ${deep} C${(x + 13).toFixed(1)} ${deep} ${(x + 16).toFixed(1)} ${LINE_Y} ${b.toFixed(1)} ${LINE_Y} H${width}`;
}

// Scroll position as a continuous index: 1.5 = halfway from Projects to About.
function scrollProgress() {
  const y = scrollY;
  const end = document.documentElement.scrollHeight - innerHeight;
  // Scroll position at which each section counts as reached; Home at 0, Contact at the latest at the page end.
  const tops = ids.map(
    (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) + scrollY - THRESHOLD,
  );
  tops[0] = 0;
  tops[tops.length - 1] = Math.min(tops[tops.length - 1], end - 1);
  for (let i = 0; i < tops.length - 1; i++)
    if (y < tops[i + 1]) return i + Math.max(0, (y - tops[i]) / (tops[i + 1] - tops[i]));
  return tops.length - 1;
}

function LanguageToggle({ id }: { id: string }) {
  const { lang, t, setLang } = useI18n();
  const options: { code: Lang; label: string; name: string }[] = [
    { code: "en", label: "EN", name: "English" },
    { code: "de", label: "DE", name: "Deutsch" },
  ];
  return (
    <div className="lang-toggle" role="group" aria-label={t.ui.nav.language}>
      {options.map((option, i) => (
        <span key={option.code} className="lang-option">
          {i > 0 && (
            <span className="lang-divider" aria-hidden="true">
              |
            </span>
          )}
          <button
            lang={option.code}
            aria-label={option.name}
            aria-pressed={lang === option.code}
            onClick={() => setLang(option.code)}
          >
            {option.label}
            {lang === option.code && (
              <motion.span
                className="lang-underline"
                layoutId={`lang-underline-${id}`}
                transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              />
            )}
          </button>
        </span>
      ))}
    </div>
  );
}

export function Navigation() {
  const { t } = useI18n();
  const labels = t.ui.nav;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const line = useRef<SVGPathElement>(null);
  const navWidth = useRef(0);
  const hover = useRef<number | null>(null);
  const refresh = useRef(() => {});
  const markerX = useSpring(0, MARKER_SPRING);
  const trail = useRef<HTMLSpanElement>(null);
  const last = useRef({ x: 0, t: 0 });
  const fade = useRef(0);
  useMotionValueEvent(markerX, "change", (x) => {
    line.current?.setAttribute("d", linePath(x, navWidth.current));
    // A short glow trails behind the black hole in the direction it moved, fading as it slows.
    const now = performance.now();
    const v = ((x - last.current.x) / Math.max(1, now - last.current.t)) * 1000;
    last.current = { x, t: now };
    if (!trail.current) return;
    trail.current.style.transform = `scaleX(${reduce ? 0 : Math.max(-1, Math.min(1, -v / 500))})`;
    trail.current.style.opacity = reduce ? "0" : String(Math.min(1, Math.abs(v) / 250));
    // No more movement events once it stops: fade the trail out then.
    window.clearTimeout(fade.current);
    fade.current = window.setTimeout(() => {
      if (trail.current) trail.current.style.opacity = "0";
    }, 90);
  });
  useEffect(() => {
    let scheduled = false;
    let placed = false;
    let boxes: number[] = [];
    const measure = () => {
      boxes = [...(navRef.current?.querySelectorAll("a") ?? [])].map((a) => a.offsetLeft + a.offsetWidth / 2);
      navWidth.current = navRef.current?.offsetWidth ?? 0;
      line.current?.setAttribute("d", linePath(markerX.get(), navWidth.current));
    };
    const update = () => {
      scheduled = false;
      const p = scrollProgress();
      const index = Math.min(ids.length - 1, Math.floor(p + 0.001));
      setActive(index);
      setScrolled(scrollY > 80);
      if (!boxes.length || !navWidth.current) return;
      // Hover pulls it under a link; otherwise it glides in proportion to the scroll
      // (reduced motion: it sits on the active link).
      let x: number;
      if (hover.current !== null) x = boxes[hover.current];
      else {
        const from = boxes[reduce ? index : Math.floor(p)];
        const to = boxes[Math.min(boxes.length - 1, Math.floor(p) + 1)];
        x = from + (to - from) * (reduce ? 0 : p - Math.floor(p));
      }
      if (!placed || reduce) {
        markerX.jump(x);
        placed = true;
      } else markerX.set(x);
    };
    refresh.current = update;
    const schedule = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update);
      }
    };
    const resize = () => {
      measure();
      placed = false;
      schedule();
    };
    resize();
    document.fonts?.ready.then(resize);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", resize);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", resize);
    };
  }, [reduce, markerX, t]);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const resize = () => {
      if (innerWidth >= 768) setOpen(false);
    };
    addEventListener("keydown", key);
    addEventListener("resize", resize);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("resize", resize);
    };
  }, [open]);
  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a
        className="brand"
        href="#home"
        aria-label={labels.home(profile.name)}
        onClick={() => setOpen(false)}
      >
        <span className="brand-box">
          <BrandMark />
        </span>
        <span className="brand-name">
          {profile.name.split(" ").map((part) => (
            <span key={part}>{part}</span>
          ))}
        </span>
      </a>
      <nav
        ref={navRef}
        id="main-navigation"
        className={`navigation ${open ? "is-open" : ""}`}
        aria-label={labels.main}
        onMouseLeave={() => {
          hover.current = null;
          refresh.current();
        }}
      >
        {labels.links.map((label, i) => (
          <a
            key={ids[i]}
            href={`#${ids[i]}`}
            style={{ "--i": i } as CSSProperties}
            aria-current={active === i ? "location" : undefined}
            onClick={() => setOpen(false)}
            onMouseEnter={() => {
              hover.current = i;
              refresh.current();
            }}
          >
            {label}
          </a>
        ))}
        <span className="nav-track" aria-hidden="true">
          <svg className="nav-line">
            <path ref={line} />
          </svg>
          <motion.span className="nav-hole" style={{ x: markerX }}>
            <span ref={trail} className="nav-trail" />
            <span className="nav-halo" />
            <span className="nav-ring" />
            <span className="nav-disc" />
          </motion.span>
        </span>
        <div className="nav-lang-mobile">
          <LanguageToggle id="mobile" />
        </div>
      </nav>
      <div className="header-actions">
        <LanguageToggle id="desktop" />
        <a className="header-contact" href="#contact">
          <span>{labels.letsTalk}</span>
          <span className="talk-button">
            <ArrowUpRight size={20} aria-hidden="true" />
          </span>
        </a>
      </div>
      <button
        className="menu-toggle"
        ref={toggle}
        aria-controls="main-navigation"
        aria-expanded={open}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen(!open)}
      >
        <span className="menu-icon" aria-hidden="true">
          <Menu size={22} />
          <X size={22} />
        </span>
        <span>{open ? labels.closeShort : labels.menu}</span>
      </button>
    </header>
  );
}
