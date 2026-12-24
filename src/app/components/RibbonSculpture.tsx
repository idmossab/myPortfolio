import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useI18n } from "../i18n";

export function RibbonSculpture() {
  const reduced = useReducedMotion();
  const { ribbon } = useI18n().t.ui;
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
            src="/media/ribbon-sculpture.webp"
            // Keep in step with the preload in index.html.
            srcSet="/media/ribbon-sculpture-800.webp 800w, /media/ribbon-sculpture.webp 1404w"
            sizes="(max-width: 700px) 340px, (max-width: 800px) 67vw, 47vw"
            width="1404"
            height="1120"
            alt={ribbon.alt}
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="ribbon-label label-people">
        {ribbon.labels[0]}
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <path d="M5 8h30q20 0 30 22l20 40" />
          <circle cx="5" cy="8" r="2.5" />
          <circle cx="85" cy="70" r="2.5" />
        </svg>
      </div>
      <div className="ribbon-label label-purpose">
        {ribbon.labels[1]}
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <path d="M112 8H90q-20 0-32 22L20 70" />
          <circle cx="112" cy="8" r="2.5" />
          <circle cx="20" cy="70" r="2.5" />
        </svg>
      </div>
      <div className="ribbon-label label-product">
        {ribbon.labels[2]}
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
            ? ribbon.reduced
            : paused
              ? ribbon.resume
              : ribbon.pause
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
