/** `Oct 29, 2026 · 5:24 AM`, `29 oct. 2026 · 05:24`. Fixed locale and time zone, so server and browser render the same text. */
export function formatDate(iso: string, locale: string): string {
  const d = new Date(iso);
  const day = d.toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric", timeZone: "Europe/Paris" });
  const time = d.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", timeZone: "Europe/Paris" });
  return `${day} · ${time}`;
}

/** The date without its year (lists of this year's versions): `Oct 29 · 5:24 AM`, `29 oct. · 05:24`. */
export const withoutYear = (formatted: string) => formatted.replace(/,? \d{4}/, "");

/** `49 s`, `1 min 12 s`. */
export function formatDuration(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r ? `${m} min ${r} s` : `${m} min`;
}

export const minutes = (words: number) => Math.max(1, Math.round(words / 230));

export const initials = (name: string) =>
  name
    .replace(/^(the|le|la|les)\s+|^l[’']/i, "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("") || "·";
