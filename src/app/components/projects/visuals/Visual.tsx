import type { Project } from "../../../../content/portfolio";
import { BrowserFrame } from "./BrowserFrame";
import { ChannelsVisual } from "./ChannelsVisual";
import { PhoneFrame } from "./PhoneFrame";
import { SoonVisual } from "./SoonVisual";

// Picks the right visual for a project: phone, browser, channels or a coming-soon card.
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
    case "channels":
      return <ChannelsVisual />;
    default:
      return <SoonVisual project={project} />;
  }
}
