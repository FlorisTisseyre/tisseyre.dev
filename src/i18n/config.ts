// The site's two languages. French is the source (Floris writes it), English is derived by the translator agent
// (.claude/skills/translate). URLs: English at the root, French under /fr.

import { frenchTypography } from "./typography";

export const langs = ["en", "fr"] as const;
export type Lang = (typeof langs)[number];

/** Language every text is written in first; the other one is translated from it. */
export const sourceLang: Lang = "fr";

/**
 * Per-language words that are not translations of each other, so they stay out of the dictionaries: the
 * language's own name, and the notes a page shows when its text exists only in the other language.
 */
export const locales = {
  en: {
    html: "en",
    og: "en_GB",
    date: "en-GB",
    short: "EN",
    readIn: "Read in English",
    entryFallback: "Not translated into English yet: this is the French original.",
    receiptFallback: "French original, not translated yet.",
  },
  fr: {
    html: "fr",
    og: "fr_FR",
    date: "fr-FR",
    short: "FR",
    readIn: "Lire en français",
    entryFallback: frenchTypography("Pas encore traduit en français : voici l’original anglais."),
    receiptFallback: "Original anglais, pas encore traduit.",
  },
} satisfies Record<Lang, Record<string, string>>;

export const otherLang = (lang: Lang): Lang => (lang === "en" ? "fr" : "en");

export const isLang = (value: unknown): value is Lang => langs.includes(value as Lang);

/**
 * A site path in the given language: "/work" → "/fr/work", "/" → "/fr", "/#demos" → "/fr#demos".
 * Files ("/cv.pdf", "/demos/jarvis/media/poster.png"), external links and anchors are left as they are.
 */
export function localize(lang: Lang, href: string): string {
  if (lang === "en" || !href.startsWith("/") || href.startsWith("//")) return href;
  const [path, hash = ""] = href.split("#", 2);
  if (path === "/fr" || path.startsWith("/fr/")) return href;
  const last = path.split("/").pop() ?? "";
  if (last.includes(".")) return href;
  const base = path === "/" ? "/fr" : `/fr${path}`;
  return hash ? `${base}#${hash}` : base;
}

/** The language-neutral path of a localized one: "/fr/work" → "/work", "/fr" → "/". */
export function unlocalize(href: string): string {
  if (href === "/fr") return "/";
  return href.startsWith("/fr/") ? href.slice(3) : href;
}

/** Metadata alternates of a page: canonical in its language, hreflang for both, English as x-default. */
export function alternates(lang: Lang, path: string) {
  return {
    canonical: localize(lang, path),
    languages: { en: path, fr: localize("fr", path), "x-default": path },
  };
}

export function formatDate(iso: string, lang: Lang) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(locales[lang].date, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** A short date: ISO day "2026-10-29" → "29 Oct 2026" / "29 oct. 2026"; a month "2026-10" → "Oct 2026". */
export function formatShortDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
  return date.toLocaleDateString(locales[lang].date, {
    ...(d ? { day: "numeric" } : {}),
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
