import type { Project } from "../../content/portfolio";
import { ProductScreenshots } from "./ProductScreenshots";
import { EntryFacts, ProjectLinks } from "./ProjectParts";
import { SidePanel } from "./SidePanel";
import { useI18n } from "../i18n";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { projects: ui, visuals } = useI18n().t.ui;
  return (
    <SidePanel
      open={!!project}
      onClose={onClose}
      className="project-panel"
      labelledBy="project-dialog-title"
      kicker={project?.category ?? ""}
      closeLabel={ui.closeDetails}
    >
      {project && (
        <>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="panel-summary">{project.summary}</p>
          {project.entries.map((entry) => (
            <section className="panel-entry" key={entry.name} aria-label={entry.name}>
              {project.entries.length > 1 && <h3>{entry.name}</h3>}
              <EntryFacts entry={entry} headingLevel={project.entries.length > 1 ? 4 : 3} />
              <ProjectLinks links={entry.links} />
              {entry.shots.length > 0 && (
                <ProductScreenshots
                  shots={entry.shots}
                  portrait={project.visual === "phone"}
                />
              )}
              {entry.channels && (
                <>
                  <div className="channel-groups">
                    {entry.channels.map((channel) => (
                      <div key={channel.name}>
                        <h4 aria-level={project.entries.length > 1 ? 4 : 3}>{channel.name}</h4>
                        <ProductScreenshots shots={channel.shots} caption="" />
                      </div>
                    ))}
                  </div>
                  <p className="screenshot-source">{visuals.channels}</p>
                </>
              )}
            </section>
          ))}
        </>
      )}
    </SidePanel>
  );
}
