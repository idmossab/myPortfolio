import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { Project } from "../../../content/portfolio";
import { useI18n } from "../../i18n";
import { cardStep } from "../../carousel";
import { ViewsResult } from "./ViewsResult";
import { entryNumber, type OpenProject } from "./projectOrder";
import { ChannelsVisual } from "./visuals/ChannelsVisual";
import { Chips } from "./visuals/Chips";
import { iconFor } from "./visuals/icons";
import { SoonVisual } from "./visuals/SoonVisual";

// Under 768px: 4 small tabs over a swipe row of compact cards. A card opens the details sheet,
// which holds the screenshots, "What I built", the result and the links.
// AI content is the exception: a full-width card that shows everything.
export function MobileProducts({ onOpen }: { onOpen: OpenProject }) {
  const { t } = useI18n();
  const projects = t.projects;
  const tabs = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const isLong = projects[active]?.visual === "channels";

  const select = (i: number) => {
    // Leaving the long card shortens the page: go back up to the tabs so the next card is on screen.
    if (isLong && i !== active && tabs.current && tabs.current.getBoundingClientRect().top < 0)
      tabs.current.scrollIntoView({ behavior: "instant" });
    setActive(i);
  };

  const show = (i: number) => {
    select(i);
    track.current?.scrollTo({ left: i * cardStep(track.current), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="mproducts">
      <div ref={tabs} className="mproducts-tabs" role="group" aria-label={t.ui.projects.tabs}>
        {projects.map((item, i) => {
          const Icon = iconFor(item.icon);
          return (
            <button
              key={item.id}
              aria-controls={`mcard-${item.id}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => show(i)}
            >
              <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
              {item.short}
            </button>
          );
        })}
      </div>
      <div
        ref={track}
        className={isLong ? "mcards is-long" : "mcards"}
        role="region"
        aria-roledescription="carousel"
        aria-label={t.ui.projects.tabs}
        onScroll={(event) => select(Math.round(event.currentTarget.scrollLeft / cardStep(track.current)))}
      >
        {projects.map((project, i) => {
          if (project.visual === "channels")
            return (
              <article
                key={project.id}
                id={`mcard-${project.id}`}
                className="mcard is-channels"
                aria-roledescription="slide"
                aria-label={t.ui.projects.slide(i + 1, projects.length, project.title)}
              >
                <p className="case-label">
                  <span>{entryNumber(project)}</span>
                  {project.category}
                </p>
                <h3>{project.title}</h3>
                <p className="entry-problem">{project.summary}</p>
                <ViewsResult />
                <ChannelsVisual />
                <button className="case-details" aria-haspopup="dialog" onClick={() => onOpen(project)}>
                  {t.ui.projects.details}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </article>
            );
          const openable = project.entries.some((e) => e.built.length || e.shots.length);
          return (
            <article
              key={project.id}
              id={`mcard-${project.id}`}
              className={openable ? "mcard is-openable" : "mcard"}
              aria-roledescription="slide"
              aria-label={t.ui.projects.slide(i + 1, projects.length, project.title)}
            >
              <div className={`mcard-visual is-${project.visual}`}>
                <CardVisual project={project} />
              </div>
              <h3>
                {/* The button covers the whole card (CSS ::after); a swipe never fires its click. */}
                {openable ? (
                  <button className="mcard-open" aria-haspopup="dialog" onClick={() => onOpen(project)}>
                    <span>{entryNumber(project)}</span>
                    {project.title}
                  </button>
                ) : (
                  <>
                    <span>{entryNumber(project)}</span>
                    {project.title}
                  </>
                )}
              </h3>
              <p className="mcard-summary">{project.summary}</p>
              <Chips chips={project.chips.slice(0, 2)} still />
            </article>
          );
        })}
      </div>
    </div>
  );
}

// A still picture of the project: no controls, so nothing inside competes with the card's tap.
function CardVisual({ project }: { project: Project }) {
  const shot = project.entries[0].shots[0];
  if (!shot) return <SoonVisual project={project} />;
  const img = <img src={shot.src} alt="" width={shot.width} height={shot.height} loading="lazy" decoding="async" />;
  if (project.visual === "phone") return <div className="phone">{img}</div>;
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="browser-view">{img}</div>
    </div>
  );
}
