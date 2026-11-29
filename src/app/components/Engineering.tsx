import { Check } from "lucide-react";
import type { EngineeringId, Zone01Project } from "../../content/portfolio";
import { useI18n } from "../i18n";
import { ProjectLinks } from "./ProjectParts";
import { ProductScreenshots } from "./ProductScreenshots";

// Engineering project details, shown in the Zone01 side panel.
export function EngineeringDetails({ project, titleId }: { project: Zone01Project; titleId: string }) {
  const { t } = useI18n();
  const ui = t.engineering;
  const text = ui.items[project.id as EngineeringId];
  return (
    <>
      <h2 id={titleId}>{project.title}</h2>
      <p className="panel-summary">{t.zone01.cards[project.id].line}</p>
      {text.overview && (
        <section className="panel-block">
          <h3>{text.labels?.overview ?? ui.overview}</h3>
          <p>{text.overview}</p>
        </section>
      )}
      <section className="panel-block">
        <h3>{text.labels?.architecture ?? ui.architecture}</h3>
        <p>{text.architecture}</p>
        <ol className="arch-diagram" aria-label={ui.diagram}>
          {text.diagram.map((node) => (
            <li key={node}>
              <span>{node}</span>
            </li>
          ))}
        </ol>
      </section>
      {text.commands && (
        <section className="panel-block">
          <h3>{text.commands.title}</h3>
          <ul className="command-grid">
            {text.commands.names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="command-note">{text.commands.note}</p>
        </section>
      )}
      <section className="panel-block">
        <h3>{ui.stack}</h3>
        <ul className="tag-list">
          {project.stack.map((tech) => (
            <li key={tech}>{t.zone01.tech[tech] ?? tech}</li>
          ))}
          {project.team && <li className="is-team">{t.zone01.team}</li>}
        </ul>
      </section>
      <section className="panel-block">
        <h3>{text.labels?.features ?? ui.features}</h3>
        <ul className="entry-built">
          {text.features.map((feature) => (
            <li key={feature}>
              <Check size={15} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </section>
      {text.challenges && (
        <section className="panel-block">
          <h3>{text.labels?.challenges ?? ui.challenges}</h3>
          <ul className="entry-built">
            {text.challenges.map((item) => (
              <li key={item}>
                <Check size={15} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}
      {text.performance && (
        <section className="panel-block">
          <h3>{text.labels?.performance ?? ui.performance}</h3>
          <p>{text.performance}</p>
        </section>
      )}
      {project.gallery && text.gallery && (
        <section className="panel-block is-gallery">
          <h3>{ui.gallery}</h3>
          <ProductScreenshots
            caption={ui.galleryNote}
            shots={project.gallery.map((shot) => ({
              src: `/media/engineering/${shot.file}`,
              alt: text.gallery?.[shot.file] ?? "",
              width: shot.width,
              height: shot.height,
            }))}
          />
        </section>
      )}
      {project.team && text.role && (
        <section className="panel-block">
          <h3>{ui.role}</h3>
          <p>{text.role}</p>
        </section>
      )}
      {(project.repo || project.play) && (
        <section className="panel-block">
          <h3>{ui.links}</h3>
          <ProjectLinks
            links={[
              ...(project.play ? [{ label: t.zone01.play, href: project.play, kind: "store" as const }] : []),
              ...(project.repo ? [{ label: "GitHub", href: project.repo, kind: "github" as const }] : []),
            ]}
          />
        </section>
      )}
    </>
  );
}
