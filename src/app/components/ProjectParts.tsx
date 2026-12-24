import { ArrowUpRight, Check, Github } from "lucide-react";
import type { ProjectEntry, ProjectLink } from "../../content/portfolio";
import { useI18n } from "../i18n";

export function EntryFacts({ entry, headingLevel = 4 }: { entry: ProjectEntry; headingLevel?: number }) {
  const ui = useI18n().t.ui.projects;
  return (
    <div className="entry-facts">
      <p className="entry-problem">{entry.problem}</p>
      {entry.built.length > 0 && (
        <>
          <h4 aria-level={headingLevel}>{ui.built}</h4>
          <ul className="entry-built">
            {entry.built.map((item) => (
              <li key={item}>
                <Check size={15} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </>
      )}
      {entry.result && (
        <>
          <h4 aria-level={headingLevel}>{ui.result}</h4>
          <p className="entry-result">{entry.result}</p>
        </>
      )}
    </div>
  );
}

function linkProps(link: ProjectLink) {
  return {
    href: link.href,
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;
}

// Store links are primary; the official Play badge is used unmodified.
export function ProjectLinks({ links }: { links: ProjectLink[] }) {
  if (!links.length) return null;
  return (
    <div className="project-links">
      {links.map((link) =>
        link.kind === "play" ? (
          <a key={link.href} className="play-badge" {...linkProps(link)}>
            <img
              src="/media/google-play-badge.png"
              alt={link.label}
              width={564}
              height={168}
              loading="lazy"
              decoding="async"
            />
          </a>
        ) : (
          <a
            key={link.href}
            className={`link-button ${link.kind === "store" ? "is-primary" : ""}`}
            {...linkProps(link)}
          >
            {link.kind === "github" && <Github size={17} aria-hidden="true" />}
            {link.label}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ),
      )}
    </div>
  );
}
