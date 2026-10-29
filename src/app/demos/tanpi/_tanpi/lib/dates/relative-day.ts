/* Ported from tanpi (src/lib/dates/relative-day.ts), read-only copy for the showroom demo. */
import { isoDay } from "@/app/demos/tanpi/_tanpi/lib/badges/rules";

/** Un moment dit au jour près : « hier » à lire, « 21/09/2026 » au survol. */
export type RelativeDay = { label: string; full: string };

const DAY = 86_400_000;

/* Un jour AAAA-MM-JJ est déjà un jour calendaire ; une date se ramène au jour local. */
const dayOf = (at: Date | string) => (typeof at === "string" ? at : isoDay(at));

function utcOf(day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

/** « aujourd'hui », « hier », « il y a 3 jours » ; un jour à venir (horloges décalées) compte pour aujourd'hui. */
export function relativeDay(at: Date | string, now: Date): RelativeDay {
  const day = dayOf(at);
  const days = Math.round((utcOf(isoDay(now)) - utcOf(day)) / DAY);
  const label = days <= 0 ? "aujourd'hui" : days === 1 ? "hier" : `il y a ${days} jours`;
  const [y, m, d] = day.split("-");
  return { label, full: `${d}/${m}/${y}` };
}
