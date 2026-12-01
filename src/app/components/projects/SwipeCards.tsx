import { useRef, useState } from "react";
import { useI18n } from "../../i18n";
import { cardStep } from "../../carousel";
import { ProjectCopy } from "./ProjectCopy";
import { projectCount, type OpenProject } from "./projectOrder";
import { useEntries } from "./useEntries";
import { Chips } from "./visuals/Chips";
import { Visual } from "./visuals/Visual";

// Under 900px: one swipe card per project (visual on top, text below) and a dot per card.
export function SwipeCards({ onOpen }: { onOpen: OpenProject }) {
  const { t } = useI18n();
  const projects = t.projects;
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { entryOf, setEntry } = useEntries();
  return (
    <div className="swipe">
      <div
        ref={track}
        className="swipe-track"
        role="region"
        aria-roledescription="carousel"
        aria-label={t.ui.projects.tabs}
        onScroll={(event) => setIndex(Math.round(event.currentTarget.scrollLeft / cardStep(track.current)))}
      >
        {projects.map((project, i) => (
          <article
            key={project.id}
            className="swipe-card"
            role="group"
            aria-roledescription="slide"
            aria-label={t.ui.projects.slide(i + 1, projectCount, project.title)}
          >
            <div className={`swipe-stage is-${project.visual}`}>
              <Visual project={project} entry={entryOf(project)} onEntry={setEntry(project)} />
            </div>
            <Chips chips={project.chips} still />
            <ProjectCopy project={project} entry={entryOf(project)} onOpen={onOpen} animate={false} />
          </article>
        ))}
      </div>
      <div className="swipe-dots">
        {projects.map((project, i) => (
          <button
            key={project.id}
            aria-label={t.ui.projects.show(i + 1, project.title)}
            aria-current={i === index ? "true" : undefined}
            onClick={() => track.current?.scrollTo({ left: i * cardStep(track.current), behavior: "smooth" })}
          />
        ))}
      </div>
    </div>
  );
}
