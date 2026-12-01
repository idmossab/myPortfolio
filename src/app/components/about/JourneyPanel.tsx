import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap, Languages, X } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../../../content/portfolio";
import { useI18n } from "../../i18n";
import { onTabListKeyDown } from "../../keyboard";
import { easeOut } from "../../motion";
import { EntryRows } from "./EntryRows";

const journeyTabs = [
  { id: "experience", Icon: Briefcase },
  { id: "education", Icon: GraduationCap },
  { id: "languages", Icon: Languages },
] as const;

// Side panel with three tabs: experience, education and languages.
export function JourneyPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const about = t.about;
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(0);

  // Open as a modal and stop the page behind it from scrolling.
  useEffect(() => {
    if (!open) return dialog.current?.close();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = oldOverflow;
    };
  }, [open]);

  const current = journeyTabs[tab].id;
  return (
    <dialog
      ref={dialog}
      className="project-dialog journey-panel"
      aria-labelledby="journey-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop (the dialog itself, not its content) closes it.
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      {open && (
        <div className="project-dialog-inner">
          <div className="dialog-header">
            <span>{profile.fullName}</span>
            <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label={t.ui.about.closeJourney} autoFocus>
              <X size={24} />
            </button>
          </div>
          <h2 id="journey-title">{t.ui.about.journeyTitle}</h2>
          <div
            className="journey-tabs"
            role="tablist"
            aria-label={t.ui.about.journeyTabs}
            onKeyDown={(event) => onTabListKeyDown(event, journeyTabs.length, tab, setTab)}
          >
            {journeyTabs.map(({ id, Icon }, i) => (
              <button
                key={id}
                id={`journey-tab-${id}`}
                role="tab"
                aria-selected={i === tab}
                aria-controls="journey-tabpanel"
                tabIndex={i === tab ? 0 : -1}
                onClick={() => setTab(i)}
              >
                {i === tab && (
                  <motion.span className="journey-indicator" layoutId="journey-indicator" transition={{ duration: 0.3, ease: easeOut }} />
                )}
                <Icon size={17} aria-hidden="true" />
                {t.ui.about.tabs[i]}
              </button>
            ))}
          </div>
          <div id="journey-tabpanel" role="tabpanel" aria-labelledby={`journey-tab-${current}`} className="journey-tabpanel">
            {current === "languages" ? (
              <ul className="journey-languages">
                {about.languages.map((language) => (
                  <li key={language.name}>
                    <span className="journey-title">{language.name}</span>
                    <span className="journey-place">{language.level}</span>
                    <span className="journey-bar" aria-hidden="true">
                      <span style={{ transform: `scaleX(${language.bar})` }} />
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              // key: each tab starts with all rows closed.
              <EntryRows key={current} entries={about[current]} id={current} />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
