// The UI strings of a language. English is complete; French falls back to English key by key until it is written.
// Status of each key (translated, stale, missing): `yarn i18n:status`.

import type { Lang } from "./config";
import { en } from "./en";
import { fr } from "./fr";

export type Dict = typeof en;

function merge<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base) || typeof base !== "object" || base === null) return over as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = merge(out[k], v);
  return out as T;
}

const french = merge(en, fr);

export function dict(lang: Lang): Dict {
  return lang === "fr" ? french : en;
}

export { fmt } from "./fmt";
export { localize, otherLang, type Lang } from "./config";
