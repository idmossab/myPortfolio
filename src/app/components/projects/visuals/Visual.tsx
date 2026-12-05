import type { Project } from "../../../../content/portfolio";
import { BrowserFrame } from "./BrowserFrame";
import { PhoneFrame } from "./PhoneFrame";
import { SoonVisual } from "./SoonVisual";
import { StatsVisual } from "./StatsVisual";

// Picks the right visual for a project: phone, browser, stats or a coming-soon card.
// `entry`/`onEntry`: which extension tab the browser shows (ignored by the others).
export function Visual({
  project,
  entry,
  onEntry,
}: {
  project: Project;
  entry: number;
  onEntry: (index: number) => void;
}) {
  switch (project.visual) {
    case "phone":
      return <PhoneFrame project={project} />;
    case "browser":
      return <BrowserFrame project={project} active={entry} onSelect={onEntry} />;
    case "stats":
      return <StatsVisual />;
    default:
      return <SoonVisual project={project} />;
  }
}
