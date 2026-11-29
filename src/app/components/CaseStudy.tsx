import { Check } from "lucide-react";
import { seamstress } from "../../content/portfolio";
import { useI18n } from "../i18n";
import { ProjectLinks } from "./ProjectParts";

export function CaseImg({ name, alt, className }: { name: string; alt: string; className?: string }) {
  const [width, height] = seamstress.sizes[name.startsWith("screen") ? "screen" : name];
  return (
    <img
      className={className}
      src={seamstress.image(name)}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  );
}

// Seamstress UX case study: the full story, shown in the Zone01 side panel.
export function CaseStudyDetails({ titleId }: { titleId: string }) {
  const { t } = useI18n();
  const cs = t.caseStudy;
  const links = [
    { label: cs.links.github, href: seamstress.repo, kind: "github" as const },
    { label: cs.links.figjam, href: seamstress.figjam },
  ];
  return (
    <>
      <h2 id={titleId}>{cs.title}</h2>
      <p className="panel-summary">{t.zone01.cards.seamstress.line}</p>
      <ul className="tag-list">
        {cs.meta.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <ProjectLinks links={links} />

      <section className="panel-block">
        <h3>{cs.sections.context}</h3>
        <p>{cs.context}</p>
        <CaseImg name="interviews" alt={cs.alts.interviews} className="panel-doc" />
      </section>

      <section className="panel-block">
        <h3>{cs.sections.persona}</h3>
        <div className="cs-persona">
          <CaseImg name="persona" alt={cs.alts.persona} />
          <div>
            <p>{cs.persona.about}</p>
            {cs.persona.lists.map((list) => (
              <div key={list.title}>
                <h4>{list.title}</h4>
                <ul>
                  {list.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <h4 className="panel-subhead">{cs.sections.insights}</h4>
        <ol className="cs-numbered">
          {cs.insights.map((insight) => (
            <li key={insight.title}>
              <strong>{insight.title}</strong>
              <span>{insight.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel-block">
        <h3>{cs.sections.problem}</h3>
        <blockquote className="cs-hmw">{cs.hmw}</blockquote>
      </section>

      <section className="panel-block">
        <h3>{cs.sections.ideation}</h3>
        <p>{cs.ideation.text}</p>
        <h4 className="panel-subhead">{cs.ideation.concept}</h4>
        <ul className="entry-built">
          {cs.ideation.features.map((feature) => (
            <li key={feature}>
              <Check size={15} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
        <CaseImg name="ideation" alt={cs.alts.ideation} className="panel-doc" />
      </section>

      <section className="panel-block">
        <h3>{cs.sections.solution}</h3>
        <ol className="arch-diagram is-flow">
          {cs.solution.flow.map((screen) => (
            <li key={screen}>
              <span>{screen}</span>
            </li>
          ))}
        </ol>
        <p>{cs.solution.text}</p>
        <CaseImg name="user-flow" alt={cs.alts.userFlow} className="panel-doc" />
        <div className="cs-screens">
          {cs.solution.screens.map((screen) => (
            <CaseImg key={screen.n} name={`screen-${screen.n}`} alt={screen.alt} />
          ))}
        </div>
      </section>

      <section className="panel-block">
        <h3>{cs.sections.test}</h3>
        <p>{cs.test.text}</p>
        <p className="entry-result">{cs.test.result}</p>
        <h4 className="panel-subhead">{cs.sections.learnings}</h4>
        <ol className="cs-numbered">
          {cs.test.learnings.map((learning) => (
            <li key={learning.title}>
              <strong>{learning.title}</strong>
              <span>{learning.text}</span>
              {learning.change && (
                <span className="cs-change">
                  <em>{cs.sections.change}:</em> {learning.change}
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
