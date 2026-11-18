import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { profile } from "../../content/portfolio";
import type { Lang } from "../../content/i18n";
import { useI18n } from "../i18n";
const ids = ["home", "projects", "about", "contact"];
const THRESHOLD = 180; // a section counts as reached when its top passes this line
const SEGMENT_SPRING = { stiffness: 320, damping: 36 }; // slides smoothly, no overshoot
const SEGMENT = 100; // the segment is 100px wide, scaled to the active link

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
  const nav = t.ui.nav;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const segmentX = useSpring(0, SEGMENT_SPRING);
  const segmentScale = useSpring(0, SEGMENT_SPRING);
  useEffect(() => {
    let scheduled = false;
    const update = () => {
      scheduled = false;
      let current = 0;
      ids.forEach((id, i) => {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= THRESHOLD) current = i;
      });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 8) current = ids.length - 1;
      setActive(current);
      setScrolled(scrollY > 80);
    };
    const schedule = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update);
      }
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);
  // Slide the segment under the active link; jump on first placement, resize and font load.
  const placed = useRef(false);
  useEffect(() => {
    const place = (jump: boolean) => {
      const link = navRef.current?.querySelectorAll("a")[active];
      if (!link || !link.offsetWidth) return;
      const x = link.offsetLeft + link.offsetWidth / 2 - SEGMENT / 2;
      const scale = (link.offsetWidth - 16) / SEGMENT;
      if (jump || !placed.current) {
        segmentX.jump(x);
        segmentScale.jump(scale);
        placed.current = true;
      } else {
        segmentX.set(x);
        segmentScale.set(scale);
      }
    };
    place(false);
    const resize = () => place(true);
    addEventListener("resize", resize);
    document.fonts?.ready.then(resize);
    return () => removeEventListener("resize", resize);
  }, [active, t, segmentX, segmentScale]);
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
      <a className="brand" href="#home" aria-label={nav.home(profile.name)} onClick={() => setOpen(false)}>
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
        aria-label={nav.main}
      >
        {nav.links.map((label, i) => (
          <a
            key={ids[i]}
            href={`#${ids[i]}`}
            style={{ "--i": i } as CSSProperties}
            aria-current={active === i ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <span className="nav-track" aria-hidden="true">
          <motion.span className="nav-segment" style={{ x: segmentX, scaleX: segmentScale }} />
        </span>
        <div className="nav-lang-mobile">
          <LanguageToggle id="mobile" />
        </div>
      </nav>
      <div className="header-actions">
        <LanguageToggle id="desktop" />
        <a className="header-contact" href="#contact">
          <span>{nav.letsTalk}</span>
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
        aria-label={open ? nav.close : nav.open}
        onClick={() => setOpen(!open)}
      >
        <span className="menu-icon" aria-hidden="true">
          <Menu size={22} />
          <X size={22} />
        </span>
        <span>{open ? nav.closeShort : nav.menu}</span>
      </button>
    </header>
  );
}
