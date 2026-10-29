/* Ported from tanpi (src/lib/exercises/richtext.ts), read-only copy for the showroom demo. */
/**
 * Mini-markdown des textes d'exercice (énoncé, indice, correction, template) :
 * - une ligne = un paragraphe ; les lignes vides sont ignorées ;
 * - une ligne commençant par « - » est une puce, les puces consécutives forment une liste ;
 * - **texte** met en gras ;
 * - $formule$ est une formule LaTeX (rendue par KaTeX) : $2^{n} - 1$, $\frac{3}{8}$. Comme en Markdown,
 *   le $ ouvrant est collé au début de la formule et le $ fermant à sa fin, donc « 1,08 $ » reste du texte.
 * Rien d'autre n'est interprété.
 */
export type Block = { type: "p"; text: string } | { type: "ul"; items: string[] };

export function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const item = line.match(/^[-•]\s+(.*)$/);
    if (item) {
      const last = blocks[blocks.length - 1];
      if (last?.type === "ul") last.items.push(item[1]);
      else blocks.push({ type: "ul", items: [item[1]] });
    } else blocks.push({ type: "p", text: line });
  }
  return blocks;
}

export const MATH = /\$(?=\S)((?:[^$\n\\]|\\.)*?\S)\$(?!\d)/g;

export type Segment = { bold: boolean; math: boolean; text: string };

/** Découpe une ligne en segments texte / gras / formule. */
export function parseInline(text: string): Segment[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .flatMap((s) => {
      const bold = s.startsWith("**") && s.endsWith("**");
      const inner = bold ? s.slice(2, -2) : s;
      const out: Segment[] = [];
      let last = 0;
      for (const m of inner.matchAll(MATH)) {
        if (m.index > last) out.push({ bold, math: false, text: inner.slice(last, m.index) });
        out.push({ bold, math: true, text: m[1] });
        last = m.index + m[0].length;
      }
      if (last < inner.length) out.push({ bold, math: false, text: inner.slice(last) });
      return out;
    });
}

/** Texte sans balisage, pour les aperçus et les prompts. */
export function plainText(text: string): string {
  return text
    .split("\n")
    .map((l) => l.trim().replace(/^[-•]\s+/, ""))
    .filter(Boolean)
    .join(" ")
    .replace(/\*\*/g, "")
    .replace(MATH, "$1");
}
