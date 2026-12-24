import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dictionaries, type Dictionary, type Lang } from "../content/i18n";

const STORAGE_KEY = "portfolio-lang";
const isLang = (value: unknown): value is Lang => value === "en" || value === "de";

// Order: ?lang= in the URL, the German page (/de/), then the saved choice, then the browser language.
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  if (window.location.pathname.startsWith("/de/")) return "de";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage blocked: fall back to the browser language */
  }
  return navigator.language?.toLowerCase().startsWith("de") ? "de" : "en";
}

type I18n = { lang: Lang; t: Dictionary; setLang: (lang: Lang) => void };
const I18nContext = createContext<I18n>({ lang: "en", t: dictionaries.en, setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = dictionaries[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);
  const setLang = (next: Lang) => {
    if (next === lang) return;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage blocked: the choice lasts for this visit only */
    }
    // The address follows the choice; otherwise /de/ or ?lang= would win over it on the next reload.
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    url.pathname = next === "de" ? "/de/" : "/";
    window.history.replaceState(null, "", url);
    // Brief crossfade of the page text (CSS; skipped with reduced motion).
    const root = document.documentElement;
    root.classList.remove("lang-switching");
    void root.offsetWidth; // restart the animation
    root.classList.add("lang-switching");
    window.setTimeout(() => root.classList.remove("lang-switching"), 200);
    setLangState(next);
  };
  return <I18nContext.Provider value={{ lang, t, setLang }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
