// All visible text, per language. The texts themselves live in ./locales/en.ts and ./locales/de.ts.
import { de } from "./locales/de";
import { en, type Dictionary } from "./locales/en";

export type Lang = "en" | "de";
export type { Dictionary };

export const dictionaries: Record<Lang, Dictionary> = { en, de };
