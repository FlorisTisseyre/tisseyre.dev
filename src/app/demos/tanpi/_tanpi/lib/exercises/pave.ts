/* Ported from tanpi (src/lib/exercises/pave.ts), read-only copy for the showroom demo. */
/**
 * Pavé de saisie : logique pure, testable sans DOM.
 *
 * Les élèves travaillent sur iPad et sur téléphone, jamais sur ordinateur. Le clavier décimal d'iOS
 * n'a pas de touche « moins » : sans pavé maison, aucune réponse négative n'est saisissable.
 */

/** Une touche : un chiffre, la virgule, le signe, l'effacement, ou un symbole d'algèbre (`extraKeys`). */
export type PaveKey = string;

/** Au-delà, la saisie déborde du champ et ne correspond plus à aucune réponse attendue. */
const MAX = 12;

/** Applique une touche à la saisie courante. Le résultat reste toujours lisible par `parseNumber`. */
export function applyKey(raw: string, key: PaveKey): string {
  if (key === "back") return raw.slice(0, -1);
  // Le signe bascule au lieu de s'ajouter : pas de curseur à déplacer, et « −− » est impossible.
  if (key === "-") return raw.startsWith("-") ? raw.slice(1) : `-${raw}`;
  if (raw.length >= MAX) return raw;
  if (key === ",") {
    if (raw.includes(",")) return raw;
    return raw === "" || raw === "-" ? `${raw}0,` : `${raw},`;
  }
  if (/^[0-9]$/.test(key)) {
    if (raw === "0") return key;
    if (raw === "-0") return `-${key}`;
  }
  return raw + key;
}

/** Traduit une touche du clavier physique (Storybook, ordinateur) en touche du pavé. */
export function keyFromKeyboard(key: string): PaveKey | null {
  if (/^[0-9]$/.test(key)) return key;
  if (key === "," || key === ".") return ",";
  if (key === "-") return "-";
  if (key === "Backspace") return "back";
  return null;
}
