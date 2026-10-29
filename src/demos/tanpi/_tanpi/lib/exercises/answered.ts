/* Ported from tanpi (src/lib/exercises/answered.ts), read-only copy for the showroom demo. */
import type { Answer, Exercise } from "./types";

/** Ce qui retient « Valider » éteint : le champ à montrer à l'élève et la phrase qui le lui dit. */
export type Blocker = { field: "answer" | "justification"; message: string };

const justify = (message: string): Blocker => ({ field: "justification", message });
const answer = (message: string): Blocker => ({ field: "answer", message });

/**
 * La justification vide était la première cause de « faux » : l'élève cochait la bonne case,
 * n'écrivait rien, et le correcteur ne pouvait que sanctionner. On ne laisse plus valider.
 * Mais un bouton grisé ne dit pas pourquoi : des élèves l'ont signalé comme cassé. D'où la phrase.
 */
export function blocker(exercise: Exercise, a: Answer): Blocker | null {
  switch (a.kind) {
    case "qcm":
      return a.choiceId !== "" ? null : answer("Choisis une réponse avant de valider.");
    case "numeric":
      return a.value !== null ? null : answer("Écris ta réponse avant de valider.");
    case "true-false":
      if (a.value === null) return answer("Choisis Vrai ou Faux avant de valider.");
      if (exercise.kind === "true-false" && exercise.askJustification && a.justification.trim() === "") {
        return justify("Justifie ta réponse avant de valider : ici, c'est elle qui compte.");
      }
      return null;
    case "match":
      return Object.keys(a.pairs).length > 0 ? null : answer("Fais au moins une association avant de valider.");
    case "order":
      return null;
    case "fill-blanks":
      return Object.keys(a.values).length > 0 ? null : answer("Remplis au moins un trou avant de valider.");
    case "find-error":
      if (a.lineId === null) return answer("Touche la ligne qui contient l'erreur avant de valider.");
      if (exercise.kind === "find-error" && exercise.askWhy && a.why.trim() === "") {
        return justify("Explique ce qui cloche avant de valider : ici, c'est ton explication qui compte.");
      }
      return null;
    case "open":
      return a.text.trim().length > 0 ? null : answer("Rédige ta réponse avant de valider.");
    case "figure":
      return a.targetId !== null ? null : answer("Choisis ta réponse sur la figure avant de valider.");
    // Le chrono décide seul de la fin : un item sauté compte faux, il n'enferme pas l'élève.
    case "mental":
      return a.done ? null : answer("Va au bout de la série avant de valider.");
    case "scratch":
      return a.value !== null ? null : answer("Place un bloc dans la fente avant de valider.");
  }
}

/** Ce que le bouton « Valider » attend avant de s'allumer. */
export function isAnswered(exercise: Exercise, a: Answer): boolean {
  return blocker(exercise, a) === null;
}
