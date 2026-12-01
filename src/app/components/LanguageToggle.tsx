import { motion } from "motion/react";
import type { Lang } from "../../content/i18n";
import { useI18n } from "../i18n";

const options: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
];

// "EN | DE" switch with a sliding underline under the current language.
// `id` keeps the underline animation separate when the toggle appears twice (header and phone menu).
export function LanguageToggle({ id }: { id: string }) {
  const { lang, t, setLang } = useI18n();
  return (
    <div className="lang-toggle" role="group" aria-label={t.ui.nav.language}>
      {options.map((option, i) => (
        <span key={option.code} className="lang-option">
          {i > 0 && (
            <span className="lang-divider" aria-hidden="true">
              |
            </span>
          )}
          <button
            lang={option.code}
            aria-label={option.name}
            aria-pressed={lang === option.code}
            onClick={() => setLang(option.code)}
          >
            {option.label}
            {lang === option.code && (
              <motion.span
                className="lang-underline"
                layoutId={`lang-underline-${id}`}
                transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              />
            )}
          </button>
        </span>
      ))}
    </div>
  );
}
