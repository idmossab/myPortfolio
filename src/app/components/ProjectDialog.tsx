import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "../../content/portfolio";
import { ProductScreenshots } from "./ProductScreenshots";
import { EntryFacts, ProjectLinks } from "./ProjectParts";
import { useI18n } from "../i18n";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ui = useI18n().t.ui.projects;
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!project) {
      dialog.current?.close();
      return;
    }
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = old;
    };
  }, [project]);
  return (
    <dialog
      ref={dialog}
      className="project-dialog project-panel"
      aria-labelledby="project-dialog-title"
      onClose={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      {project && (
        <div className="project-dialog-inner">
          <div className="dialog-header">
            <span>{project.category}</span>
            <button
              className="dialog-close"
              onClick={() => dialog.current?.close()}
              aria-label={ui.closeDetails}
              autoFocus
            >
              <X size={24} />
            </button>
          </div>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="panel-summary">{project.summary}</p>
          {project.entries.map((entry) => (
            <section className="panel-entry" key={entry.name} aria-label={entry.name}>
              {project.entries.length > 1 && <h3>{entry.name}</h3>}
              <EntryFacts entry={entry} />
              <ProjectLinks links={entry.links} />
              {entry.shots.length > 0 && (
                <ProductScreenshots
                  shots={entry.shots}
                  portrait={project.visual === "phone"}
                />
              )}
            </section>
          ))}
        </div>
      )}
    </dialog>
  );
}
