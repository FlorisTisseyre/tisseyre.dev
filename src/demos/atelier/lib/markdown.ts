import type { Piece } from "./diff";

/**
 * The small Markdown the book uses (README.md): paragraphs separated by a blank line, `*italic*`, `**bold**`,
 * `` `code` ``, `> quote`, `— dialogue`, `* * *` scene break, `### subheading`, `![alt](/image.png)`, and invisible
 * scene markers `<!-- scene: Title | date | place -->`.
 */
export type Kind = "p" | "dialog" | "sep" | "quote" | "scene" | "image" | "heading" | "comment";

const SCENE = /^<!--\s*scene:\s*([\s\S]*?)\s*-->$/i;
const IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

export function kindOf(text: string): Kind {
  const t = text.trim();
  if (SCENE.test(t)) return "scene";
  if (/^<!--[\s\S]*-->$/.test(t)) return "comment";
  if (/^(\*\s*){3,}$|^(-\s*){3,}$|^⁂$/.test(t)) return "sep";
  if (IMAGE.test(t)) return "image";
  if (/^>/.test(t)) return "quote";
  if (/^#{1,4}\s/.test(t)) return "heading";
  if (/^[—–]\s/.test(t)) return "dialog";
  return "p";
}

export type Scene = { title: string; date?: string; place?: string };
export function sceneOf(text: string): Scene | null {
  const m = SCENE.exec(text.trim());
  if (!m) return null;
  const [title, date, place] = m[1].split("|").map((s) => s.trim());
  return { title, date: date || undefined, place: place || undefined };
}
export function imageOf(text: string): { alt: string; src: string } | null {
  const m = IMAGE.exec(text.trim());
  return m ? { alt: m[1], src: m[2] } : null;
}

/** Scenes of a chapter body, in order. */
export function scenesOf(body: string): Scene[] {
  return body
    .split(/\n\s*\n/)
    .map(sceneOf)
    .filter((s): s is Scene => s !== null);
}

/** Plain text, Markdown marks and comments removed (search, word counts, mentions). */
export function plain(text: string): string {
  return text
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/^#{1,4}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\*\*|\*|`/g, "")
    .replace(/^(\*\s*){3,}$/gm, "");
}

export const wordCount = (text: string) => (plain(text).match(/\S+/g) ?? []).length;

/** A paragraph of pieces: what is shown, with its Markdown kind read from the text it ends with. */
export type Para = { pieces: Piece[]; kind: Kind; after: string; before: string; changed: boolean };

export function splitParas(pieces: Piece[]): Para[] {
  const out: Para[] = [];
  let current: Piece[] = [];
  const flush = () => {
    const after = current.filter((p) => p.kind !== "del").map((p) => p.text).join("");
    const before = current.filter((p) => p.kind !== "add").map((p) => p.text).join("");
    if (after.trim() || before.trim()) {
      out.push({ pieces: current, kind: kindOf(after.trim() ? after : before), after, before, changed: current.some((p) => p.kind !== "same") });
    }
    current = [];
  };
  for (const p of pieces) {
    const parts = p.text.split(/\n{2,}/);
    parts.forEach((t, i) => {
      if (i) flush();
      if (t) current.push({ ...p, text: t });
    });
  }
  flush();
  return out;
}

/** Inline fragments with their style, the Markdown marks consumed (each side of a change keeps its own styles). */
export type Fragment = { text: string; kind: Piece["kind"]; change?: number; em: boolean; strong: boolean; code: boolean };
type Style = { em: boolean; strong: boolean; code: boolean };

export function inline(pieces: Piece[], { strip }: { strip?: RegExp } = {}): Fragment[] {
  const before: Style = { em: false, strong: false, code: false };
  const after: Style = { em: false, strong: false, code: false };
  const out: Fragment[] = [];
  let started = false;
  for (const p of pieces) {
    let text = p.text;
    if (strip) {
      text = text.replace(new RegExp(`\\n${strip.source}`, "g"), "\n");
      if (!started) text = text.replace(new RegExp(`^${strip.source}`), "");
    }
    if (text) started = true;
    const states = p.kind === "same" ? [before, after] : p.kind === "del" ? [before] : [after];
    const shown = p.kind === "del" ? before : after;
    for (const tok of text.split(/(\*\*|\*|`)/)) {
      if (!tok) continue;
      const mark = tok === "`" ? "code" : shown.code ? null : tok === "**" ? "strong" : tok === "*" ? "em" : null;
      if (mark) {
        for (const s of states) s[mark] = !s[mark];
        continue;
      }
      out.push({ text: tok, kind: p.kind, change: p.kind === "same" ? undefined : p.change, ...shown });
    }
  }
  return out;
}
