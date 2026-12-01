import { ArrowUpRight, Github, Play } from "lucide-react";
import type { Zone01Project } from "../../../content/portfolio";
import { useI18n } from "../../i18n";
import { Shot } from "./Shot";
import { Tiles } from "./Tiles";

// What is inside one Zone01 card: picture, number and title, short text, logos and links.
export function CardContent({
  project,
  index,
  onOpen,
}: {
  project: Zone01Project;
  index: number;
  onOpen: () => void;
}) {
  const ui = useI18n().t.zone01;
  const card = ui.cards[project.id];
  return (
    <>
      <Shot project={project} />
      <div className="z-body">
        <div className="z-titlebar">
          <span className="z-number">2.{index + 1}</span>
          <h4>
            <button className="z-open" aria-haspopup="dialog" aria-label={ui.details(project.title)} onClick={onOpen}>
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
    </>
  );
}
