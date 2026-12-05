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

// Seamstress UX case study: a short summary, shown in the Zone01 side panel.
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
        <h3>{cs.sections.overview}</h3>
        <p>{cs.overview}</p>
      </section>

      <section className="panel-block">
        <h3>{cs.sections.flow}</h3>
        <ol className="arch-diagram is-flow">
          {cs.flow.map((screen) => (
            <li key={screen}>
              <span>{screen}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel-block">
        <h3>{cs.sections.features}</h3>
        <ul className="entry-built">
          {cs.features.map((feature) => (
            <li key={feature}>
              <Check size={15} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel-block">
        <h3>{cs.sections.test}</h3>
        <p>{cs.test}</p>
        <p className="entry-result">{cs.result}</p>
      </section>
    </>
  );
}
