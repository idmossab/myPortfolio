import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "../../content/portfolio";
import { ProductScreenshots } from "./ProductScreenshots";
import { ProjectFacts } from "./Projects";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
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
      className="project-dialog"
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
              aria-label="Close project details"
              autoFocus
            >
              <X size={24} />
            </button>
          </div>
          <h2 id="project-dialog-title">{project.title}</h2>
          <div className="project-detail-copy">
            <ProjectFacts project={project} />
          </div>
          {project.id === "extensions" ? (
            <ProductScreenshots />
          ) : (
            project.media && (
              <figure className="detail-media">
                <img
                  src={project.media.src}
                  alt={project.media.alt}
                  width={project.media.width}
                  height={project.media.height}
                  loading="lazy"
                />
              </figure>
            )
          )}
        </div>
      )}
    </dialog>
  );
}
