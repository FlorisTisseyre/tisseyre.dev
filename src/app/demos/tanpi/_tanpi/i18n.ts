/*
 * The demo's only translation device: tanpi is French, the showroom defaults to English. `t(fr, en)` reads
 * the current language; the demo shell remounts its tree (`key={lang}`) whenever the language changes.
 */
export type Lang = "en" | "fr";

let current: Lang = "en";

export function setLang(lang: Lang): void {
  current = lang;
}

export function getLang(): Lang {
  return current;
}

export function t(fr: string, en: string): string {
  return current === "fr" ? fr : en;
}

/** A bilingual string as stored in the demo's data files. */
export type Bi = { fr: string; en: string };

export function tr(text: Bi): string {
  return current === "fr" ? text.fr : text.en;
}
