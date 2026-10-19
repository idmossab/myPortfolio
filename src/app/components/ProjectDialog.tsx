import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "../../content/portfolio";
import { ProductScreenshots } from "./ProductScreenshots";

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
          <p className="dialog-description">{project.description}</p>
          <p className="project-status">{project.status}</p>
          <div className="project-detail-copy">
            <h3>The project</h3>
            <p>{project.overview}</p>
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
            {project.limitation && (
              <>
                <h3>Scope and limitations</h3>
                <p>{project.limitation}</p>
              </>
            )}
          </div>
          {project.id === "inspector" ? (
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
                <figcaption>
                  Actual screenshot from the product’s store listing.
                </figcaption>
              </figure>
            )
          )}
          {project.links.length > 0 && (
            <div className="project-source-links">
              {project.links.map((link) => (
                <a
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
