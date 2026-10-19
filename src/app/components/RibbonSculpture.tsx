import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";

export function RibbonSculpture() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(!document.hidden);
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<number>(0);
  const running = !paused && !reduced && visible && tabVisible;
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );
    if (root.current) observer.observe(root.current);
    const change = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", change);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  useEffect(() => {
    if (!running) root.current?.style.setProperty("--pointer-tilt", "0deg");
  }, [running]);
  return (
    <div
      ref={root}
      className={`ribbon-scene ${running ? "is-running" : "is-paused"}`}
      onPointerMove={(event) => {
        if (!running || event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const tilt = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() =>
          root.current?.style.setProperty("--pointer-tilt", `${tilt}deg`),
        );
      }}
      onPointerLeave={() =>
        root.current?.style.setProperty("--pointer-tilt", "0deg")
      }
    >
      <div className="ribbon-pointer">
        <div className="ribbon-float">
          <img
            className="ribbon-image"
            src="/media/ribbon-sculpture.png"
            width="1404"
            height="1120"
            alt="Broad orange and ivory ribbons interwoven around a central opening, representing people, purpose, and product coming together"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="ribbon-label label-people">
        People
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <path d="M5 8h30q20 0 30 22l20 40" />
          <circle cx="5" cy="8" r="2.5" />
          <circle cx="85" cy="70" r="2.5" />
        </svg>
      </div>
      <div className="ribbon-label label-purpose">
        Purpose
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <path d="M112 8H90q-20 0-32 22L20 70" />
          <circle cx="112" cy="8" r="2.5" />
          <circle cx="20" cy="70" r="2.5" />
        </svg>
      </div>
      <div className="ribbon-label label-product">
        Product
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <path d="M112 70H90q-20 0-32-22L20 8" />
          <circle cx="112" cy="70" r="2.5" />
          <circle cx="20" cy="8" r="2.5" />
        </svg>
      </div>
      <button
        className="motion-control"
        onClick={() => setPaused(!paused)}
        aria-pressed={paused || !!reduced}
        aria-label={
          reduced
            ? "Motion disabled by reduced-motion preference"
            : paused
              ? "Resume sculpture animation"
              : "Pause sculpture animation"
        }
        disabled={!!reduced}
      >
        {paused || reduced ? (
          <Play size={17} aria-hidden="true" />
        ) : (
          <Pause size={17} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
