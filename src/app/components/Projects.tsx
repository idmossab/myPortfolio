import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../../content/portfolio";

// Screenshots open the detail dialog; artwork is a plain, non-interactive cover.
function MediaFrame({
  project,
  onOpen,
  children,
}: {
  project: Project;
  onOpen: (project: Project) => void;
  children: ReactNode;
}) {
  return project.media ? (
    <button
      className="project-media has-screenshot"
      onClick={() => onOpen(project)}
      aria-label={`View ${project.title} screenshots`}
    >
      {children}
    </button>
  ) : (
    <div className="project-media is-artwork">{children}</div>
  );
}

// Entry numbers within section 02, independent of the active filter.
const entryNumber = (project: Project) =>
  `2.${projects.indexOf(project) + 1}`;

export function ProjectFacts({ project }: { project: Project }) {
  return (
    <>
      <dl className="project-facts">
        <div>
          <dt>Problem</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>Built</dt>
          <dd>{project.built}</dd>
        </div>
        {project.result && (
          <div className="is-result">
            <dt>Result</dt>
            <dd>{project.result}</dd>
          </div>
        )}
      </dl>
      {project.links.length > 0 && (
        <ul className="project-links">
          {project.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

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
        <span className="section-number">02</span>
        Selected work
        <span className="section-rule" aria-hidden="true" />
        <span className="section-reading">{projects.length} projects</span>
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
            <MediaFrame project={project} onOpen={onOpen}>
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
                  role="img"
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
            </MediaFrame>
            <div className="project-copy">
              <p className="project-index-number">
                {entryNumber(project)}
                <span aria-hidden="true" />
              </p>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <ProjectFacts project={project} />
              {project.media && (
                <button
                  className="project-action"
                  onClick={() => onOpen(project)}
                >
                  View screenshots
                  <span className="arrow-circle">
                    <ArrowRight size={22} aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>
          </article>
        ))}
        {additional.length > 0 && (
          <div className="additional-work">
            <div className="additional-label">
              <span>Marketing work</span>
            </div>
            <div className="additional-grid">
              {additional.map((project) => (
                <article
                  className={`additional-project ${project.group === "marketing" ? "marketing-project" : ""}`}
                  key={project.id}
                >
                  <p className="project-index-number">
                    {entryNumber(project)}
                    <span aria-hidden="true" />
                  </p>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <ProjectFacts project={project} />
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
