import { Check } from "lucide-react";
import type { EngineeringId, Zone01Project } from "../../content/portfolio";
import { useI18n } from "../i18n";
import { ProjectLinks } from "./ProjectParts";

// Engineering project details, shown in the Zone01 side panel.
export function EngineeringDetails({ project, titleId }: { project: Zone01Project; titleId: string }) {
  const { t } = useI18n();
  const ui = t.engineering;
  const text = ui.items[project.id as EngineeringId];
  return (
    <>
      <h2 id={titleId}>{project.title}</h2>
      <p className="panel-summary">{t.zone01.cards[project.id].line}</p>
      <section className="panel-block">
        <h3>{ui.architecture}</h3>
        <p>{text.architecture}</p>
        <ol className="arch-diagram" aria-label={ui.diagram}>
          {text.diagram.map((node) => (
            <li key={node}>
              <span>{node}</span>
            </li>
          ))}
        </ol>
      </section>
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
        <h3>{ui.features}</h3>
        <ul className="entry-built">
          {text.features.map((feature) => (
            <li key={feature}>
              <Check size={15} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </section>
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
