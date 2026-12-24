import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { profile, zone01, type Zone01Id } from "../../../content/portfolio";
import { cardStep } from "../../carousel";
import { useI18n } from "../../i18n";
import { CaseStudyDetails } from "../CaseStudy";
import { EngineeringDetails } from "../Engineering";
import { SidePanel } from "../SidePanel";
import { CardContent } from "./CardContent";
import { useDragScroll } from "./useDragScroll";

const cardCount = zone01.length;
const clampIndex = (i: number) => Math.max(0, Math.min(cardCount - 1, i));

// Zone01 school projects: a horizontal card carousel (arrows, dots, keys, swipe, mouse drag).
// Each card opens its details in a side panel.
export function Zone01({ number }: { number: string }) {
  const { t } = useI18n();
  const ui = t.zone01;
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [openId, setOpenId] = useState<Zone01Id | null>(null);
  const open = zone01.find((p) => p.id === openId) ?? null;

  // Cards enter (staggered) once the carousel scrolls into view.
  useEffect(() => {
    const el = track.current;
    if (!el || !("IntersectionObserver" in window)) return setInView(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The card closest to the current scroll position.
  const nearest = () => Math.round((track.current?.scrollLeft ?? 0) / cardStep(track.current));

  // Scroll to a card (stops at the first and last card).
  const go = (target: number) => {
    const el = track.current;
    if (!el) return;
    const i = clampIndex(target);
    setIndex(i);
    el.scrollTo({ left: i * cardStep(el), behavior: reduce ? "auto" : "smooth" });
  };

  const drag = useDragScroll(() => go(nearest()));

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    // The last card may not reach the left edge, so "scrolled to the end" also means the last card.
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setIndex(atEnd ? cardCount - 1 : nearest());
  };

  // ←/→ move one card, Home/End jump to the first/last; focus follows.
  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const card = (event.target as HTMLElement).closest("li");
    const current = card ? [...event.currentTarget.children].indexOf(card) : index;
    const targets: Record<string, number> = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: cardCount - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = clampIndex(targets[event.key]);
    track.current?.children[next]?.querySelector<HTMLButtonElement>(".z-open")?.focus({ preventScroll: true });
    go(next);
  };

  // Cards lean slightly towards the mouse (mouse only, not while dragging, not with reduced motion).
  const tilt = (event: PointerEvent<HTMLLIElement>) => {
    if (reduce || drag.isDragging() || event.pointerType !== "mouse") return;
    const r = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    event.currentTarget.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
  };
  const untilt = (event: PointerEvent<HTMLLIElement>) => {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  };

  return (
    <div className="zone01">
      <div className="z-head">
        <span className="section-number">{number}</span>
        <h3 id="zone01-title">{ui.title}</h3>
        <span className="z-ruler" aria-hidden="true" />
        <span className="z-reading">{ui.reading}</span>
      </div>
      <div className="z-carousel" role="region" aria-roledescription="carousel" aria-labelledby="zone01-title">
        <div className="z-stage">
          {/* Side arrows over the track edges; the gradient behind them softens the cut-off cards. */}
          <div className="z-side is-prev">
            <button aria-label={ui.prev} aria-controls="zone01-track" disabled={index === 0} onClick={() => go(nearest() - 1)}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="z-side is-next">
            <button aria-label={ui.next} aria-controls="zone01-track" disabled={index === cardCount - 1} onClick={() => go(nearest() + 1)}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
          <ul
            ref={track}
            id="zone01-track"
            className={inView ? "z-track is-entered" : "z-track"}
            onScroll={onScroll}
            onKeyDown={onKeyDown}
            {...drag.handlers}
          >
            {zone01.map((project, i) => (
              <li
                key={project.id}
                className="z-card"
                style={{ "--i": i } as CSSProperties}
                onPointerMove={tilt}
                onPointerLeave={untilt}
              >
                <CardContent project={project} index={i} onOpen={() => setOpenId(project.id)} />
              </li>
            ))}
          </ul>
        </div>
        <div className="z-bottom">
          <div className="z-dots" role="group" aria-label={ui.dots}>
            {zone01.map((project, i) => (
              <button
                key={project.id}
                aria-label={ui.dot(i + 1, cardCount, project.title)}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <a className="z-more" href={profile.github} target="_blank" rel="noopener noreferrer">
            {ui.more}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
      <SidePanel
        open={!!open}
        onClose={() => setOpenId(null)}
        className="side-panel zone01-panel"
        labelledBy="zone01-panel-title"
        kicker={open ? ui.cards[open.id].category : ""}
        closeLabel={open?.id === "seamstress" ? t.caseStudy.close : t.engineering.close}
      >
        {open &&
          (open.id === "seamstress" ? (
            <CaseStudyDetails titleId="zone01-panel-title" />
          ) : (
            <EngineeringDetails project={open} titleId="zone01-panel-title" />
          ))}
      </SidePanel>
    </div>
  );
}
