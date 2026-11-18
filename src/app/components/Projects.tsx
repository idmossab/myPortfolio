import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { projects, type Project } from "../../content/portfolio";

export function Projects({ onOpen }: { onOpen: (project: Project) => void }) {
  const [filter, setFilter] = useState<"all" | "products" | "marketing">("all");
  const shown = projects.filter(
    (project) => filter === "all" || project.group === filter,
  );
  const featured = shown.filter((project) => project.featured);
  const additional = shown.filter((project) => !project.featured);
  return (
    <section
      id="projects"
      className="projects-section page-width"
      aria-labelledby="projects-title"
    >
      <p className="section-overline">
        <span aria-hidden="true" />
        Selected work
      </p>
      <div className="projects-heading">
        <h2 id="projects-title">
          Built around
          <br />
          real needs.
        </h2>
        <p>
          Independent products, practical
          <br className="desktop-break" /> tools, and marketing work.
        </p>
        <div className="project-filters" role="group" aria-label="Filter work">
          {(["all", "products", "marketing"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="project-results" aria-live="polite">
        {featured.map((project, index) => (
          <article
            className={`featured-project ${index % 2 ? "is-reversed" : ""}`}
            key={project.id}
          >
            <button
              className={`project-media ${project.media ? "has-screenshot" : "is-artwork"}`}
              onClick={() => onOpen(project)}
              aria-label={`View ${project.title} project details`}
            >
              <span className="media-caption">
                {project.media
                  ? "Product screenshot · cropped"
                  : "Project artwork"}
              </span>
              {project.media ? (
                <img
                  src={project.media.src}
                  alt={project.media.alt}
                  width={project.media.width}
                  height={project.media.height}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div
                  className="word-artwork"
                  aria-label="Typographic project cover, not an app screenshot"
                >
                  <div className="word-paper">
                    <span>{project.title}</span>
                    <strong
                      lang={project.id === "wortsuche" ? "de" : undefined}
                    >
                      {project.id === "wortsuche" ? (
                        <>
                          Wort<span>suche.</span>
                        </>
                      ) : (
                        project.title
                      )}
                    </strong>
                  </div>
                  <div className="word-paper-back">
                    <span lang={project.id === "wortsuche" ? "de" : undefined}>
                      {project.id === "wortsuche"
                        ? "Wörter entdecken."
                        : project.category}
                    </span>
                    <small>
                      {project.id === "wortsuche"
                        ? "Words to discover."
                        : "Selected work"}
                    </small>
                  </div>
                  <svg viewBox="0 0 500 300" aria-hidden="true">
                    <path d="M40 290C510 90 590 110 350 280" />
                  </svg>
                </div>
              )}
            </button>
            <div className="project-copy">
              <p className="project-index-number">
                {String(index + 1).padStart(2, "0")}
                <span aria-hidden="true" />
              </p>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <button
                className="project-action"
                onClick={() => onOpen(project)}
              >
                View project
                <span className="arrow-circle">
                  <ArrowRight size={22} aria-hidden="true" />
                </span>
              </button>
            </div>
          </article>
        ))}
        {additional.length > 0 && (
          <div className="additional-work">
            <div className="additional-label">
              <span>{filter === "marketing" ? "Marketing" : "03"}</span>
              <span>Additional work</span>
            </div>
            <div className="additional-grid">
              {additional.map((project) => (
                <button
                  className={`additional-project ${project.group === "marketing" ? "marketing-project" : ""}`}
                  onClick={() => onOpen(project)}
                  key={project.id}
                >
                  <span>
                    <strong>{project.title}</strong>
                    <span>{project.description}</span>
                  </span>
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
