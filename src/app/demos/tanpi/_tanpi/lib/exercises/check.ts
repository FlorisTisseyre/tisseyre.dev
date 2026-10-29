/* Ported from tanpi (src/lib/exercises/check.ts), read-only copy for the showroom demo. */
import type { Answer, Exercise, Verdict } from "./types";

/**
 * Corrige une réponse côté code. Les formes ouvertes renvoient "pending" :
 * la correction passe par l'IA.
 */
export function check(exercise: Exercise, answer: Answer): Verdict {
  if (exercise.kind !== answer.kind) {
    throw new Error(`Réponse ${answer.kind} pour un exercice ${exercise.kind}`);
  }
  switch (exercise.kind) {
    case "qcm":
      return verdict(answer.kind === "qcm" && answer.choiceId === exercise.answerId);
    case "numeric": {
      if (answer.kind !== "numeric" || answer.value === null) return verdict(false);
      const tolerance = exercise.tolerance ?? 0;
      return verdict(Math.abs(answer.value - exercise.answer) <= tolerance + 1e-9);
    }
    case "true-false": {
      if (answer.kind !== "true-false") return verdict(false);
      const ok = answer.value === exercise.answer;
      if (!ok) return verdict(false);
      return exercise.askJustification ? { status: "pending" } : verdict(true);
    }
    case "match": {
      if (answer.kind !== "match") return verdict(false);
      // On compare les libellés de droite, pas les ids : deux étiquettes avec
      // le même texte (« 6 élèves » deux fois) doivent être interchangeables.
      const rightLabel = new Map(exercise.right.map((r) => [r.id, normalize(r.label)]));
      const details: Record<string, boolean> = {};
      for (const left of exercise.left) {
        const given = rightLabel.get(answer.pairs[left.id]);
        const expected = rightLabel.get(exercise.pairs[left.id]);
        details[left.id] = given !== undefined && given === expected;
      }
      return { status: Object.values(details).every(Boolean) ? "correct" : "incorrect", details };
    }
    case "order": {
      if (answer.kind !== "order") return verdict(false);
      const details: Record<string, boolean> = {};
      exercise.correctOrder.forEach((id, i) => {
        details[id] = answer.order[i] === id;
      });
      return { status: Object.values(details).every(Boolean) ? "correct" : "incorrect", details };
    }
    case "fill-blanks": {
      if (answer.kind !== "fill-blanks") return verdict(false);
      const details: Record<string, boolean> = {};
      for (const blank of exercise.blanks) {
        details[blank.id] = normalizeScientific(answer.values[blank.id] ?? "") === normalizeScientific(blank.answer);
      }
      return { status: Object.values(details).every(Boolean) ? "correct" : "incorrect", details };
    }
    case "find-error": {
      if (answer.kind !== "find-error") return verdict(false);
      const ok = answer.lineId === exercise.wrongLineId;
      if (!ok) return verdict(false);
      return exercise.askWhy ? { status: "pending" } : verdict(true);
    }
    case "open":
      return { status: "pending" };
    case "figure":
      return verdict(answer.kind === "figure" && answer.targetId === exercise.answerId);
    case "mental": {
      if (answer.kind !== "mental") return verdict(false);
      const details: Record<string, boolean> = {};
      exercise.items.forEach((item, i) => {
        details[String(i)] = answer.values[i] === item.answer;
      });
      return { status: Object.values(details).every(Boolean) ? "correct" : "incorrect", details };
    }
    case "scratch":
      return verdict(answer.kind === "scratch" && answer.value === exercise.answer);
  }
}

function verdict(ok: boolean): Verdict {
  return { status: ok ? "correct" : "incorrect" };
}

export function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ").replace(",", ".");
}

/** Coefficient, signe de multiplication (×, x, *, \times), « 10^ », exposant avec ou sans accolades. */
const SCIENTIFIC = /(-?\d+(?:\.\d+)?)\s*(?:\\times|[x*×])\s*10\s*\^\s*\{?\s*(-?\d+)\s*\}?/g;

/**
 * `normalize()` et, en plus, harmonise l'écriture scientifique : un coefficient 1 explicite
 * (« 1 × 10^8 », « 1*10^8 », « 1 x 10^8 », « 1\times10^{8} ») vaut la même chose que « 10^8 » ou
 * « 10^{8} ». Un coefficient différent de 1 reste tel quel : « 2×10^8 » n'est jamais confondu avec
 * « 10^8 ». Exposants négatifs pris en charge (`-5`, accolades ou non, signe moins unicode).
 */
export function normalizeScientific(value: string): string {
  return normalize(value)
    .replace(/\$/g, "")
    .replace(/−/g, "-")
    .replace(SCIENTIFIC, (_match, coef: string, exp: string) => (coef === "1" ? `10^${exp}` : `${coef}×10^${exp}`))
    .replace(/10\^\{(-?\d+)\}/g, "10^$1");
}

/** Parse une saisie numérique française ("4,72") ou anglaise ("4.72"). */
export function parseNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s/g, "").replace(",", ".");
  if (cleaned === "" || cleaned === "-" || cleaned === ".") return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}
