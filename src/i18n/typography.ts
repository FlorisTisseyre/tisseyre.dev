// French typography from plain typing. The French is written with ordinary spaces (as anyone types it); when it is
// rendered, the spaces French typography wants unbreakable become so. Only a typed space changes: code and paths
// (`{1..10}; do`, `logic.ts: GAP_MS`) are left as they are. Applied to the UI strings (src/i18n/index.ts) and the
// receipts (src/lib/proofs.ts) in French.

const NBSP = " ";
const NNBSP = " ";

/** "Source : x ; « y » ? 2 143 à 16 M€ le 29 oct." with the right no-break spaces. */
export function frenchTypography(text: string): string {
  return text
    .replace(/ :/g, `${NBSP}:`)
    .replace(/ ([;?!»])/g, `${NNBSP}$1`)
    .replace(/« /g, `«${NNBSP}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NNBSP}`)
    .replace(/(\d) (?=(?:%|[kM]?€|\$|ms|s|min|h|k|Ko|Go)(?![\p{L}\d]))/gu, `$1${NBSP}`)
    .replace(/(\d) (?=(?:janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc))/gu, `$1${NBSP}`);
}

/** Every string of a value (dictionary, receipt texts) through frenchTypography. */
export function typeset<T>(value: T): T {
  if (typeof value === "string") return frenchTypography(value) as T;
  if (Array.isArray(value)) return value.map(typeset) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typeset(v)])) as T;
  }
  return value;
}
