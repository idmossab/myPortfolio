import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import type { Project } from "../../../../content/portfolio";
import { useI18n } from "../../../i18n";

const SLIDE_MS = 3500; // time each screenshot stays before the next one slides in

// A phone with the app's screenshots in a swipeable carousel that plays by itself.
// Autoplay pauses on hover, on keyboard focus, off screen, when stopped, and with reduced motion.
export function PhoneFrame({ project }: { project: Project }) {
  const v = useI18n().t.ui.visuals;
  const shots = project.entries[0].shots;
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(track, { amount: 0.5 });
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);

  // Scroll to a slide; past the last one wraps around to the first (and back).
  const go = (next: number) => {
    const el = track.current;
    if (!el) return;
    const wrapped = (next + shots.length) % shots.length;
    el.scrollTo({ left: wrapped * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const autoplay = !reduce && !hovered && !stopped && inView;
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="phone-carousel"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        // Focus moving to another control inside the carousel still counts as "hovered".
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false);
      }}
    >
      <div className="phone">
        <div
          ref={track}
          className="phone-track"
          role="region"
          aria-roledescription="carousel"
          aria-label={v.screenshots(project.title)}
          tabIndex={0}
          onScroll={(event) => {
            const el = event.currentTarget;
            setIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
        >
          {shots.map((shot, i) => (
            <div
              className="phone-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={v.slide(i + 1, shots.length)}
              key={shot.src}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button className="carousel-arrow" onClick={() => go(index - 1)} aria-label={v.previous}>
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <div className="carousel-dots">
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              aria-label={v.show(i + 1)}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button className="carousel-arrow" onClick={() => go(index + 1)} aria-label={v.next}>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        {!reduce && (
          <button
            className="carousel-arrow carousel-pause"
            onClick={() => setStopped((value) => !value)}
            aria-label={stopped ? v.play : v.pause}
          >
            {stopped ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}
