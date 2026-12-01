import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Download } from "lucide-react";
import { profile } from "../../../content/portfolio";
import { useI18n } from "../../i18n";

// "Download CV" button with a small menu: one PDF per language.
export function CvMenu() {
  const { lang, t } = useI18n();
  // In German, the German CV comes first.
  const cvs = lang === "de" ? [...profile.cv].reverse() : profile.cv;
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);

  // When the menu opens: focus its first item and close it on a click outside.
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
    const closeOnOutsideClick = (event: MouseEvent) => {
      const clickedInside = menu.current?.contains(event.target as Node) || event.target === button.current;
      if (!clickedInside) setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [open]);

  const onMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      button.current?.focus();
      return;
    }
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const items = [...(menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])];
      const current = items.indexOf(document.activeElement as HTMLElement);
      const step = event.key === "ArrowDown" ? 1 : -1;
      items[(current + step + items.length) % items.length]?.focus();
    }
  };

  return (
    <div className="cv-menu">
      <button
        ref={button}
        className="cv-menu-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="cv-menu-list"
        onClick={() => setOpen((v) => !v)}
      >
        <Download size={17} aria-hidden="true" />
        {t.ui.about.cv}
        <ChevronDown size={16} aria-hidden="true" className="cv-chevron" />
      </button>
      {open && (
        <ul ref={menu} id="cv-menu-list" className="cv-menu-list" role="menu" aria-label={t.ui.about.cvMenu} onKeyDown={onMenuKeyDown}>
          {cvs.map((cv) => (
            <li key={cv.href} role="none">
              <a role="menuitem" href={cv.href} hrefLang={cv.lang} download onClick={() => setOpen(false)}>
                {cv.lang === "de" ? "Deutsch" : "English"}
                <span>PDF</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
