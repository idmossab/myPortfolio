import { useEffect, useRef, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "../../../../content/portfolio";
import { useI18n } from "../../../i18n";
import { easeOut } from "../../../motion";

// A browser window with one tab per extension; the screenshots crossfade when the tab changes.
export function BrowserFrame({
  project,
  active,
  onSelect,
}: {
  project: Project;
  active: number;
  onSelect: (index: number) => void;
}) {
  const v = useI18n().t.ui.visuals;
  const tabs = project.entries;
  const shot = tabs[active].shots[0];
  const tabId = (i: number) => `${project.id}-tab-${i}`;
  const list = useRef<HTMLDivElement>(null);

  // Keep the active tab visible when the tab bar scrolls (narrow screens).
  useEffect(() => {
    const bar = list.current;
    const tab = bar?.children[active] as HTMLElement | undefined;
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - bar.offsetLeft - 8 });
  }, [active]);

  // Left/right arrows only (the tabs are a horizontal row); the ends wrap around.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    onSelect(next);
    document.getElementById(tabId(next))?.focus();
  };

  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div ref={list} className="browser-tabs" role="tablist" aria-label={project.title} onKeyDown={onKeyDown}>
          {tabs.map((tab, i) => (
            <button
              key={tab.name}
              id={tabId(i)}
              role="tab"
              aria-selected={i === active}
              aria-controls={`${project.id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => onSelect(i)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>
      <div className="browser-view" id={`${project.id}-panel`} role="tabpanel" aria-labelledby={tabId(active)}>
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="browser-shot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: easeOut }}
          >
            {shot ? (
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
            ) : (
              <div className="browser-empty">
                <strong>{tabs[active].name}</strong>
                <span>{v.comingSoon}</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
