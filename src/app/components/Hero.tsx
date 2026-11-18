import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";
import { profile } from "../../content/portfolio";
import { useI18n } from "../i18n";
import { RibbonSculpture } from "./RibbonSculpture";
import { HeadlineField } from "./HeadlineField";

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

// Flat, then a few small waves; y = 10 is the baseline the wave settles onto.
const WAVE =
  "M1 10 H62 C70 10 72 3 80 3 S92 17 100 17 S112 3 120 3 S132 17 140 17 S152 5 160 5 S172 15 180 15 S192 7 200 7 S212 13 220 13 S232 10 240 10 H279";
const SIGNAL_KEY = "signal-name-played";
const easeOutCubic = [0.33, 1, 0.68, 1] as const;

function playedSignal() {
  try {
    return sessionStorage.getItem(SIGNAL_KEY) === "1";
  } catch {
    return false; // storage blocked: play it, but nothing breaks
  }
}

function Letter({ char, x, head }: { char: string; x: number; head: MotionValue<number> }) {
  const opacity = useTransform(head, [x - 0.03, x + 0.01], [0, 1]);
  return <motion.span style={{ opacity }}>{char === " " ? "\u00a0" : char}</motion.span>;
}

// The name is written by an oscilloscope line once per visit, then underlined.
// One motion value drives both the stroke and the letters so they never drift apart.
function SignalName() {
  const name = profile.name;
  const [play] = useState(() => !reduceMotion() && !playedSignal());
  const wave = useRef<SVGPathElement>(null);
  const table = useRef<number[]>([]);
  const draw = useMotionValue(play ? 0 : 1);
  const settle = useMotionValue(play ? 0 : 1);
  // Map drawn length (0–1) to the x of the line's tip (0–1), from the real path.
  const head = useTransform(draw, (v) => {
    const t = table.current;
    return t.length ? t[Math.round(v * (t.length - 1))] : v;
  });
  const flatten = useTransform(settle, (v) => 1 - v);
  useEffect(() => {
    try {
      sessionStorage.setItem(SIGNAL_KEY, "1");
    } catch {
      /* storage blocked: the signal may replay, which is harmless */
    }
    const path = wave.current;
    if (!play || !path) return;
    const length = path.getTotalLength();
    table.current = Array.from({ length: 101 }, (_, i) => path.getPointAtLength((i / 100) * length).x / 280);
    let rest: ReturnType<typeof animate> | undefined;
    const run = animate(draw, 1, { delay: 0.2, duration: 1.2, ease: easeOutCubic });
    run.then(() => {
      rest = animate(settle, 1, { duration: 0.4, ease: easeOutCubic });
    });
    return () => {
      run.stop();
      rest?.stop();
    };
  }, [play, draw, settle]);
  return (
    <p className="signal-name">
      <span className="contact-sr-only">{name}</span>
      <span className="signal-letters" aria-hidden="true">
        {[...name].map((char, i, all) => (
          <Letter key={i} char={char} x={(i + 0.5) / all.length} head={head} />
        ))}
      </span>
      {/* Keeps its own aspect ratio (no stretching), so it stays sharp at any width. */}
      <svg className="signal-line" viewBox="0 0 280 20" aria-hidden="true">
        {play && (
          <motion.g style={{ scaleY: flatten, opacity: flatten }}>
            <motion.path ref={wave} d={WAVE} style={{ pathLength: draw }} />
          </motion.g>
        )}
        {/* The wave settles into this flat underline, which stays. */}
        <motion.path className="signal-underline" d="M1 10 H279" style={{ opacity: settle }} />
      </svg>
    </p>
  );
}

export function Hero() {
  const { lang, t } = useI18n();
  const { home } = t;
  const [first, second] = t.ui.hero.headline;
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
        aria-label={t.ui.hero.steps}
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
