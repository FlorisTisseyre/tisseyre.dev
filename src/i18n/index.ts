// The UI strings of a language. French (fr.ts) is the source and complete: it gives the shape. English (en.ts) is
// translated from it and may lag behind: a key English lacks shows in French on the English site, never a build
// failure. Status of each key (ok, stale, missing): `yarn i18n:status`; strict check: `yarn i18n:check`.

import type { Lang } from "./config";
import { en } from "./en";
import { fr } from "./fr";
import { typeset } from "./typography";

export type Dict = typeof fr;

/**
 * `over` laid on `base` leaf by leaf, in the shape of `base`: a leaf `over` lacks, or holds with another type, stays
 * the one of `base`; arrays go by index, as long as `base`'s; keys `base` does not have are dropped.
 */
function overlay<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) return (Array.isArray(over) ? base.map((b, i) => overlay(b, over[i])) : base) as T;
  if (base !== null && typeof base === "object") {
    if (typeof over !== "object" || Array.isArray(over)) return base;
    const o = over as Record<string, unknown>;
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, overlay(v, o[k])])) as T;
  }
  return (typeof over === typeof base ? over : base) as T;
}

const french: Dict = typeset(fr);
const english: Dict = overlay(french, en);

export function dict(lang: Lang): Dict {
  return lang === "fr" ? french : english;
}

export { fmt } from "./fmt";
export { localize, otherLang, type Lang } from "./config";
