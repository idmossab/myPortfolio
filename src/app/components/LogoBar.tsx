import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useI18n } from "../i18n";
import { barTools } from "./projects/aiTools";
import { ToolLogo } from "./ToolLogo";
import { logos, type Logo } from "./zone01/logos";

type Tool = { name: string; logo?: Logo };
const codingTools: Tool[] = Object.entries(logos).map(([name, logo]) => ({ name, logo }));
const COPIES = 5; // enough to fill a 4K screen while one copy scrolls out
const SPEED = 30; // pixels per second, the same for both rows

// Two thin rows of tool logos, at the very bottom of the page (logo-bar.css).
// They move only on screen and stop on hover and with the button; with reduced motion they are plain scrollable rows.
export function LogoBar() {
  const ui = useI18n().t.logoBar;
  const bar = useRef<HTMLElement>(null);
  const inView = useInView(bar);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <footer ref={bar} className={inView && !paused ? "logo-bar is-moving" : "logo-bar"}>
      <div className="logo-bar-rows">
        <LogoRow label={ui.aiTools} tools={barTools} loop={!reduce} />
        <LogoRow label={ui.codingTools} tools={codingTools} loop={!reduce} />
      </div>
      {!reduce && (
        <button aria-label={paused ? ui.play : ui.pause} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={12} fill="currentColor" aria-hidden="true" /> : <Pause size={12} fill="currentColor" aria-hidden="true" />}
        </button>
      )}
    </footer>
  );
}

// One row. A tool without a logo shows its name only.
function LogoRow({ label, tools, loop }: { label: string; tools: Tool[]; loop: boolean }) {
  const row = useRef<HTMLDivElement>(null);

  // One loop is as long as the list, so its duration follows the list's width.
  useEffect(() => {
    const list = row.current?.firstElementChild;
    if (!list) return;
    const observer = new ResizeObserver(() =>
      row.current?.style.setProperty("--loop", `${list.getBoundingClientRect().width / SPEED}s`),
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  // Only the first copy is read by screen readers.
  const list = (copy: number) => (
    <ul key={copy} aria-label={copy ? undefined : label} aria-hidden={copy > 0 || undefined}>
      {tools.map(({ name, logo }) => (
        <li key={name}>
          {logo && <ToolLogo logo={logo} height={logo.wordmark ? 10 : 16} color="currentColor" label={logo.wordmark && name} />}
          {!logo?.wordmark && name}
        </li>
      ))}
    </ul>
  );
  return (
    <div ref={row} className="logo-bar-row">
      {Array.from({ length: loop ? COPIES : 1 }, (_, copy) => list(copy))}
    </div>
  );
}
