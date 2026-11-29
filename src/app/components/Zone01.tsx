import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { siGo, siMiro, siRust, siSpringboot, type SimpleIcon } from "simple-icons";
import angularLogo from "devicon/icons/angular/angular-original.svg";
import css3Logo from "devicon/icons/css3/css3-original.svg";
import dockerLogo from "devicon/icons/docker/docker-original.svg";
import figmaLogo from "devicon/icons/figma/figma-original.svg";
import html5Logo from "devicon/icons/html5/html5-original.svg";
import javaLogo from "devicon/icons/java/java-original.svg";
import javascriptLogo from "devicon/icons/javascript/javascript-original.svg";
import postgresqlLogo from "devicon/icons/postgresql/postgresql-original.svg";
import sqliteLogo from "devicon/icons/sqlite/sqlite-original.svg";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Play,
} from "lucide-react";
import { engineeringImage, profile, zone01, type Zone01Id, type Zone01Project } from "../../content/portfolio";
import { useI18n } from "../i18n";
import { CaseImg, CaseStudyDetails } from "./CaseStudy";
import { EngineeringDetails } from "./Engineering";
import { SidePanel } from "./SidePanel";

// Full-color Devicon logos where they exist; otherwise simple-icons, tinted.
// `color` tints the fallback. Rust's official black mark and Miro's near-black navy
// use warm white so they stay visible on the dark card.
type Logo = { color: string } & ({ src: string } | { icon: SimpleIcon });
const WARM = "#f4f1eb";
const logos: Record<string, Logo> = {
  Go: { icon: siGo, color: "#00ADD8" },
  SQLite: { src: sqliteLogo, color: "#0F80CC" },
  Docker: { src: dockerLogo, color: "#2496ED" },
  "Spring Boot": { icon: siSpringboot, color: "#6DB33F" },
  Angular: { src: angularLogo, color: "#F20755" },
  PostgreSQL: { src: postgresqlLogo, color: "#4169E1" },
  Java: { src: javaLogo, color: "#E76F00" },
  Figma: { src: figmaLogo, color: "#F24E1E" },
  Miro: { icon: siMiro, color: WARM },
  Rust: { icon: siRust, color: WARM },
  JavaScript: { src: javascriptLogo, color: "#F7DF1E" },
  HTML5: { src: html5Logo, color: "#E34F26" },
  CSS3: { src: css3Logo, color: "#1572B6" },
};
const MAX_TILES = 5; // more than this: show 4 and a "+N" tile

function Tile({ name }: { name: string }) {
  const logo = logos[name];
  if (!logo)
    return (
      <li className="z-tile is-text" title={name}>
        {name}
      </li>
    );
  return (
    <li className="z-tile" title={name}>
      {"src" in logo ? (
        <img src={logo.src} alt={name} width={26} height={26} draggable={false} />
      ) : (
        <svg role="img" aria-label={name} viewBox="0 0 24 24" width={26} height={26} fill={logo.color}>
          <path d={logo.icon.path} />
        </svg>
      )}
    </li>
  );
}

function Tiles({ names }: { names: string[] }) {
  const more = useI18n().t.zone01.moreTech;
  const shown = names.length > MAX_TILES ? names.slice(0, 4) : names;
  const rest = names.slice(shown.length);
  return (
    <ul className="z-tech">
      {shown.map((name) => (
        <Tile key={name} name={name} />
      ))}
      {rest.length > 0 && (
        <li className="z-tile is-text" title={rest.join(", ")} aria-label={`${more}: ${rest.join(", ")}`}>
          +{rest.length}
        </li>
      )}
    </ul>
  );
}

const count = zone01.length;

// Frame per project type; the image inside is the real screenshot, or initials until it exists.
const frameOf = (id: Zone01Id) =>
  id === "seamstress"
    ? "phones"
    : id === "make-your-game" || id === "lem-in"
      ? "bare"
    : id === "java-localserver" || id === "0-shell"
      ? "terminal"
      : "browser";

function Shot({ project }: { project: Zone01Project }) {
  const alt = useI18n().t.caseStudy.alts.card;
  const frame = frameOf(project.id);
  if (frame === "phones")
    return (
      <div className="z-shot is-phones" role="img" aria-label={alt}>
        {[2, 3, 5].map((n) => (
          <div key={n} className="z-phone">
            <CaseImg name={`screen-${n}`} alt="" />
          </div>
        ))}
      </div>
    );
  const src = engineeringImage(project);
  if (frame === "bare" && src)
    return (
      <div className="z-shot is-bare">
        <img src={src} alt="" width={1672} height={941} loading="lazy" decoding="async" draggable={false} />
      </div>
    );
  return (
    <div className={`z-shot is-${frame}`}>
      <div className="z-window">
        <div className="z-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          {frame === "browser" && <span className="z-url" />}
        </div>
        <div className="z-screen">
          {src ? (
            <img src={src} alt="" width={1280} height={800} loading="lazy" decoding="async" draggable={false} />
          ) : (
            <span className="z-placeholder" aria-hidden="true">
              {project.initials}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Zone01({ number }: { number: string }) {
  const { t } = useI18n();
  const ui = t.zone01;
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [openId, setOpenId] = useState<Zone01Id | null>(null);
  const open = zone01.find((p) => p.id === openId) ?? null;

  // Cards enter (staggered) once the carousel scrolls into view.
  useEffect(() => {
    const el = track.current;
    if (!el || !("IntersectionObserver" in window)) return setInView(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = () => {
    const cards = track.current?.children;
    return cards && cards.length > 1
      ? (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft
      : 1;
  };
  const atEnd = (el: HTMLElement) => el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
  const nearest = () => Math.round((track.current?.scrollLeft ?? 0) / step());
  const go = (target: number) => {
    const el = track.current;
    if (!el) return;
    const i = Math.max(0, Math.min(count - 1, target));
    setIndex(i);
    el.scrollTo({ left: i * step(), behavior: reduce ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(atEnd(el) ? count - 1 : nearest());
  };
  const focusCard = (i: number) => {
    const button = track.current?.children[i]?.querySelector<HTMLButtonElement>(".z-open");
    button?.focus({ preventScroll: true });
    go(i);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const card = (event.target as HTMLElement).closest("li");
    const current = card ? [...event.currentTarget.children].indexOf(card) : index;
    const keys: Record<string, number> = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: count - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    focusCard(Math.max(0, Math.min(count - 1, keys[event.key])));
  };

  // Mouse drag; touch uses native swipe.
  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = event.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      event.currentTarget.classList.add("is-dragging");
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (d.moved) event.currentTarget.scrollLeft = d.left - dx;
  };
  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved) {
      drag.current = null;
      return;
    }
    event.currentTarget.classList.remove("is-dragging");
    go(nearest());
    window.setTimeout(() => (drag.current = null), 0); // swallow the click that ends a drag
  };

  const tilt = (event: PointerEvent<HTMLLIElement>) => {
    if (reduce || drag.current?.moved || event.pointerType !== "mouse") return; // mouse only: no tilt on touch
    const r = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    event.currentTarget.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
  };
  const untilt = (event: PointerEvent<HTMLLIElement>) => {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  };

  return (
    <div className="zone01">
      <div className="z-head">
        <span className="section-number">{number}</span>
        <h3 id="zone01-title">{ui.title}</h3>
        <span className="z-ruler" aria-hidden="true" />
        <span className="z-reading">{ui.reading}</span>
        <div className="z-arrows">
          <button aria-label={ui.prev} aria-controls="zone01-track" disabled={index === 0} onClick={() => go(nearest() - 1)}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            aria-label={ui.next}
            aria-controls="zone01-track"
            disabled={index === count - 1}
            onClick={() => go(nearest() + 1)}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="z-carousel" role="region" aria-roledescription="carousel" aria-labelledby="zone01-title">
        <ul
          ref={track}
          id="zone01-track"
          className={`z-track${inView ? " is-entered" : ""}`}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(event) => {
            if (drag.current?.moved) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          {zone01.map((project, i) => {
            const card = ui.cards[project.id];
            return (
              <li
                key={project.id}
                className="z-card"
                style={{ "--i": i } as CSSProperties}
                onPointerMove={tilt}
                onPointerLeave={untilt}
              >
                <Shot project={project} />
                <div className="z-body">
                  <div className="z-titlebar">
                    <span className="z-number">2.{i + 1}</span>
                    <h4>
                      <button
                        className="z-open"
                        aria-haspopup="dialog"
                        aria-label={ui.details(project.title)}
                        onClick={() => setOpenId(project.id)}
                      >
                        {project.title}
                      </button>
                    </h4>
                    {project.team && <span className="z-team">{ui.team}</span>}
                  </div>
                  <p className="z-category">{card.category}</p>
                  <p className="z-line">{card.line}</p>
                  <div className="z-foot">
                    <Tiles names={project.logos} />
                    {project.play && (
                      <a className="z-play" href={project.play} target="_blank" rel="noopener noreferrer">
                        <Play size={15} aria-hidden="true" />
                        {ui.play}
                      </a>
                    )}
                    {project.repo && (
                      <a
                        className="z-github"
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={ui.github(project.title)}
                        draggable={false}
                      >
                        <Github size={22} aria-hidden="true" />
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="z-bottom">
          <div className="z-dots" role="group" aria-label={ui.dots}>
            {zone01.map((project, i) => (
              <button
                key={project.id}
                aria-label={ui.dot(i + 1, count, project.title)}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <a className="z-more" href={profile.github} target="_blank" rel="noopener noreferrer">
            {ui.more}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
      <SidePanel
        open={!!open}
        onClose={() => setOpenId(null)}
        className="zone01-panel"
        labelledBy="zone01-panel-title"
        kicker={open ? ui.cards[open.id].category : ""}
        closeLabel={open?.id === "seamstress" ? t.caseStudy.close : t.engineering.close}
      >
        {open &&
          (open.id === "seamstress" ? (
            <CaseStudyDetails titleId="zone01-panel-title" />
          ) : (
            <EngineeringDetails project={open} titleId="zone01-panel-title" />
          ))}
      </SidePanel>
    </div>
  );
}
