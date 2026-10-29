/* Ported from tanpi (src/lib/figures/label.ts), read-only copy for the showroom demo. */
/**
 * Texte d'une étiquette de figure. Le SVG ne sait pas rendre du KaTeX : une étiquette écrite
 * « $x$ » ou « 4.5 cm » dans l'énoncé doit arriver lisible sur le dessin, pas avec ses dollars.
 */
const replacements: [RegExp, string][] = [
  [/\\times/g, "×"],
  [/\\div/g, "÷"],
  [/\\pi/g, "π"],
  [/\\circ/g, "°"],
  [/\^2\b|\^\{2\}/g, "²"],
  [/\^3\b|\^\{3\}/g, "³"],
  [/\\sqrt\{([^}]*)\}/g, "√$1"],
  [/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2"],
];

export function plainLabel(text: string): string {
  let out = text.replace(/\$/g, "").replace(/\*\*/g, "");
  for (const [re, to] of replacements) out = out.replace(re, to);
  return out
    .replace(/(\d),(?=\d)/g, "$1,")
    .replace(/(\d)\.(?=\d)/g, "$1,")
    .replace(/(?<=^|[\s(])-(?=\d)/g, "−")
    .replace(/\s+/g, " ")
    .trim();
}
