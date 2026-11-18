import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { animate, useInView } from "motion/react";
import { home, profile } from "../../content/portfolio";
import { RibbonSculpture } from "./RibbonSculpture";

const reduceMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? true;

// Settles from 0 like an instrument reading; shows the final value without motion.
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(() =>
    reduceMotion() || !("IntersectionObserver" in window) ? String(value) : "0",
  );
  useEffect(() => {
    if (!inView || reduceMotion()) return setShown(String(value));
    const controls = animate(0, value, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (v) => setShown(v.toFixed(1)),
      onComplete: () => setShown(String(value)),
    });
    return () => controls.stop();
  }, [inView, value]);
  return (
    <span ref={ref} aria-hidden="true">
      {shown}
    </span>
  );
}

export function Hero() {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <p className="hero-overline">
              <span aria-hidden="true" />
              {profile.headline}
            </p>
            <h1 id="hero-title">
              <span className="hero-line">Good questions.</span>
              <span className="hero-line accent-text">Better products.</span>
            </h1>
            <p className="hero-introduction">{home.introduction}</p>
            <div className="hero-actions">
              <a href="#projects" className="button button-light">
                View my work
                <span className="button-arrow">
                  <ArrowRight size={21} aria-hidden="true" />
                </span>
              </a>
              <a href="#about" className="button button-outline">
                About me
              </a>
            </div>
            <ol className="hero-process" aria-label="My working process">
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
      <section className="stats-row" aria-label="In numbers">
        <dl className="page-width">
          {home.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd aria-label={`${stat.value}${stat.unit ? ` ${stat.unit}` : ""}`}>
                <CountUp value={stat.value} />
                {stat.unit && <small aria-hidden="true">{stat.unit}</small>}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section
        className="process-strip"
        aria-label="How I work"
      >
        <ol className="page-width">
          {home.steps.map((step, index) => (
            <li key={step.title}>
              <span className="step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
