import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  Atom,
  Box,
  Briefcase,
  ChevronDown,
  Code2,
  Download,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portrait, profile, type BackgroundEntry } from "../../content/portfolio";
import { useI18n } from "../i18n";

const pathIcons = { atom: Atom, wrench: Wrench, code: Code2, megaphone: Megaphone, box: Box };
const ease = [0.22, 1, 0.36, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

// Arrow keys move between sibling tabs (roving tabindex).
function tabKeys(event: KeyboardEvent<HTMLElement>, count: number, current: number, select: (i: number) => void) {
  const keys: Record<string, number> = {
    ArrowRight: current + 1,
    ArrowDown: current + 1,
    ArrowLeft: current - 1,
    ArrowUp: current - 1,
    Home: 0,
    End: count - 1,
  };
  if (!(event.key in keys)) return;
  event.preventDefault();
  const next = (keys[event.key] + count) % count;
  select(next);
  (event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next])?.focus();
}

export function SocialLinks({
  labels = false,
  name = profile.name,
  email = profile.email,
}: {
  labels?: boolean;
  name?: string;
  email?: string;
}) {
  const social = useI18n().t.ui.social;
  return (
    <div className={labels ? "social-links with-labels" : "social-links"}>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.github(name)}
      >
        <Github size={23} aria-hidden="true" />
        {labels && "GitHub"}
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.linkedin(name)}
      >
        <Linkedin size={23} aria-hidden="true" />
        {labels && "LinkedIn"}
      </a>
      {!labels && (
        <a href={`mailto:${email}`} aria-label={social.email(name)}>
          <Mail size={23} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
function CvMenu() {
  const { lang, t } = useI18n();
  // In German, the German CV comes first.
  const cvs = lang === "de" ? [...profile.cv].reverse() : profile.cv;
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
    const outside = (event: MouseEvent) => {
      if (!menu.current?.contains(event.target as Node) && event.target !== button.current) setOpen(false);
    };
    document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, [open]);
  const onMenuKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const items = [...(menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])];
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      items[(at + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
    } else if (event.key === "Tab") setOpen(false);
  };
  return (
    <div className="cv-menu">
      <button
        ref={button}
        className="cv-menu-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="cv-menu-list"
        onClick={() => setOpen((v) => !v)}
      >
        <Download size={17} aria-hidden="true" />
        {t.ui.about.cv}
        <ChevronDown size={16} aria-hidden="true" className="cv-chevron" />
      </button>
      {open && (
        <ul ref={menu} id="cv-menu-list" className="cv-menu-list" role="menu" aria-label={t.ui.about.cvMenu} onKeyDown={onMenuKey}>
          {cvs.map((cv) => (
            <li key={cv.href} role="none">
              <a role="menuitem" href={cv.href} hrefLang={cv.lang} download onClick={() => setOpen(false)}>
                {cv.lang === "de" ? "Deutsch" : "English"}
                <span>PDF</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PathRuler() {
  const { t } = useI18n();
  const about = t.about;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(about.path.length - 1);
  const step = about.path[active];
  const row = useRef<HTMLDivElement>(null);
  // On phones the stops scroll sideways: keep the active one in view (row only, not the page).
  useEffect(() => {
    const el = row.current;
    const chip = el?.querySelectorAll<HTMLElement>("[role=tab]")[active];
    if (el && chip && el.scrollWidth > el.clientWidth) el.scrollTo({ left: chip.offsetLeft - el.offsetLeft });
  }, [active]);
  return (
    <div className="path-ruler">
      <div
        ref={row}
        className="path-stops"
        role="tablist"
        aria-label={t.ui.about.path}
        onKeyDown={(event) => tabKeys(event, about.path.length, active, setActive)}
      >
        {/* Grey up to the last past stop, orange into "Now", then dots: the path goes on. */}
        <span className="path-track" aria-hidden="true">
          <span className="path-track-now" />
          <span className="path-track-next" />
        </span>
        {about.path.map((item, i) => {
          const Icon = pathIcons[item.icon as keyof typeof pathIcons];
          return (
            <button
              key={item.title}
              id={`path-tab-${i}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="path-lesson"
              tabIndex={i === active ? 0 : -1}
              className={`path-stop${i === about.path.length - 1 ? " is-now" : ""}`}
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

function EntryRows({ entries, id }: { entries: BackgroundEntry[]; id: string }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className="journey-rows">
      {entries.map((entry, i) => {
        const key = `${id}-${i}`;
        const expanded = open === key;
        const head = (
          <>
            <span className="journey-period">{entry.period}</span>
            <span className="journey-title">{entry.title}</span>
            <span className="journey-place">{entry.detail}</span>
          </>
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
                <span className="journey-head">{head}</span>
                <ChevronDown size={18} aria-hidden="true" className="journey-chevron" />
              </button>
            ) : (
              <div className="journey-row">
                <span className="journey-head">{head}</span>
              </div>
            )}
            <AnimatePresence initial={false}>
              {entry.note && expanded && (
                <motion.div
                  id={`${key}-detail`}
                  className="journey-detail"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease }}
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

const journeyTabs = [
  { id: "experience", Icon: Briefcase },
  { id: "education", Icon: GraduationCap },
  { id: "languages", Icon: Languages },
] as const;

function JourneyPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const about = t.about;
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(0);
  useEffect(() => {
    if (!open) return dialog.current?.close();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = old;
    };
  }, [open]);
  const current = journeyTabs[tab].id;
  return (
    <dialog
      ref={dialog}
      className="project-dialog journey-panel"
      aria-labelledby="journey-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      {open && (
        <div className="project-dialog-inner">
          <div className="dialog-header">
            <span>{profile.fullName}</span>
            <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label={t.ui.about.closeJourney} autoFocus>
              <X size={24} />
            </button>
          </div>
          <h2 id="journey-title">{t.ui.about.journeyTitle}</h2>
          <div
            className="journey-tabs"
            role="tablist"
            aria-label={t.ui.about.journeyTabs}
            onKeyDown={(event) => tabKeys(event, journeyTabs.length, tab, setTab)}
          >
            {journeyTabs.map(({ id, Icon }, i) => (
              <button
                key={id}
                id={`journey-tab-${id}`}
                role="tab"
                aria-selected={i === tab}
                aria-controls="journey-tabpanel"
                tabIndex={i === tab ? 0 : -1}
                onClick={() => setTab(i)}
              >
                {i === tab && (
                  <motion.span className="journey-indicator" layoutId="journey-indicator" transition={{ duration: 0.3, ease }} />
                )}
                <Icon size={17} aria-hidden="true" />
                {t.ui.about.tabs[i]}
              </button>
            ))}
          </div>
          <div id="journey-tabpanel" role="tabpanel" aria-labelledby={`journey-tab-${current}`} className="journey-tabpanel">
            {current === "experience" && <EntryRows entries={about.experience} id="experience" />}
            {current === "education" && <EntryRows entries={about.education} id="education" />}
            {current === "languages" && (
              <ul className="journey-languages">
                {about.languages.map((language) => (
                  <li key={language.name}>
                    <span className="journey-title">{language.name}</span>
                    <span className="journey-place">{language.level}</span>
                    <span className="journey-bar" aria-hidden="true">
                      <span style={{ transform: `scaleX(${language.bar})` }} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

export function About() {
  const { t } = useI18n();
  const about = t.about;
  const [journey, setJourney] = useState(false);
  return (
    <section id="about" className="about-section page-width" aria-labelledby="about-title">
      <div className="about-composition">
        <div className="about-identity-card">
          <img
            className="about-portrait"
            src={portrait.src}
            alt={about.portraitAlt}
            width={portrait.width}
            height={portrait.height}
            loading="lazy"
            decoding="async"
          />
          <div className="about-identity-panel">
            <h3>{profile.fullName}</h3>
            <p className="about-role">{profile.role}</p>
            <p className="location about-location">
              <MapPin size={17} aria-hidden="true" />
              {t.profile.location}
            </p>
            <SocialLinks name={profile.fullName} email={profile.email} />
          </div>
        </div>
        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07 } } }}
        >
          <motion.p className="section-overline about-overline" variants={fadeUp}>
            <span className="section-number">03</span>
            {about.label}
            <span className="section-rule" aria-hidden="true" />
            <span className="section-reading">{t.ui.about.present}</span>
          </motion.p>
          <motion.h2 id="about-title" className="about-title" variants={fadeUp}>
            {about.heading[0]}
            <span>{about.heading[1]}</span>
          </motion.h2>
          <motion.p className="about-intro" variants={fadeUp}>
            {about.introduction}
          </motion.p>
          <motion.p className="about-disciplines" variants={fadeUp}>
            {about.disciplines.join(" / ")}
          </motion.p>
          <motion.div className="about-actions" variants={fadeUp}>
            <button className="about-journey-button" onClick={() => setJourney(true)}>
              {t.ui.about.journey}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <CvMenu />
          </motion.div>
          <motion.div variants={fadeUp}>
            <PathRuler />
          </motion.div>
        </motion.div>
      </div>
      <JourneyPanel open={journey} onClose={() => setJourney(false)} />
    </section>
  );
}
