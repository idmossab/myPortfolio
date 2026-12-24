import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { useI18n } from "../i18n";
import { useMediaQuery } from "../useMediaQuery";
import { CountUp } from "./CountUp";
import { RibbonSculpture } from "./RibbonSculpture";
import { SignalName } from "./SignalName";
import { HeadlineField } from "./headline/HeadlineField";

export function Hero() {
  const { lang, t } = useI18n();
  const { home } = t;
  const [first, second] = t.ui.hero.headline;
  // Phones: the steps are closed rows; one opens at a time.
  const phone = useMediaQuery("(max-width: 767px)");
  const [openStep, setOpenStep] = useState<number | null>(null);
  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <SignalName />
            <p className="hero-overline">
              <span aria-hidden="true" />
              {t.profile.headline}
            </p>
            {/* Remount on language change so the effect re-measures the new letters. */}
            <HeadlineField key={lang}>
              <h1 id="hero-title">
                {/* The period stays in the text; only its glyph is hidden under the particle. */}
                <span className="hero-line">
                  {first.slice(0, -1)}
                  <span className="particle-source">.</span>
                </span>
                <span className="hero-line accent-text">
                  {/* Inline spans keep one selectable text; the active letter fades into its network. */}
                  {[...second].map((char, i) => (
                    <span key={i} data-index={first.length + i}>
                      {char}
                    </span>
                  ))}
                </span>
              </h1>
            </HeadlineField>
            <p className="hero-introduction">{home.introduction}</p>
            <div className="hero-actions">
              <a href="#projects" className="button button-light">
                {t.ui.hero.viewWork}
                <span className="button-arrow">
                  <ArrowRight size={21} aria-hidden="true" />
                </span>
              </a>
              <a href="#about" className="button button-outline">
                {t.ui.hero.aboutMe}
              </a>
            </div>
            <ol className="hero-process" aria-label={t.ui.hero.process}>
              {home.process.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
          <RibbonSculpture />
          <svg
            className="hero-curve"
            viewBox="0 0 1440 650"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M590 590C810 300 1100 600 1500 200" />
          </svg>
        </div>
      </section>
      <section className="stats-row" aria-label={t.ui.hero.stats}>
        <dl className="page-width">
          {home.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <span className="contact-sr-only">{`${stat.value}${stat.unit ? ` ${stat.unit}` : ""}`}</span>
                <CountUp value={stat.value} />
                {stat.unit && <small aria-hidden="true">{stat.unit}</small>}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section
        className="process-strip"
        aria-label={t.ui.hero.steps}
      >
        <ol className="page-width">
          {home.steps.map((step, index) => (
            <li key={step.title}>
              {phone ? (
                <h2>
                  <button
                    type="button"
                    className="step-toggle"
                    aria-expanded={openStep === index}
                    aria-controls={`step-text-${index}`}
                    onClick={() => setOpenStep(openStep === index ? null : index)}
                  >
                    <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                    {step.title}
                    <Plus size={20} aria-hidden="true" />
                  </button>
                </h2>
              ) : (
                <>
                  <span className="step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2>{step.title}</h2>
                </>
              )}
              <p id={`step-text-${index}`} hidden={phone && openStep !== index}>
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
