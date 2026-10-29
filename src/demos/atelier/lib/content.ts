import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { otherLang, sourceLang, type Lang } from "@/i18n/config";
import { splitFrontmatter } from "./frontmatter";
import { normalize } from "./diff";
import type { BookData, BookMeta, Chapter, Character, Plot, Proposal, Turn } from "./types";

const ROOT = join(process.cwd(), "src/content/book");

/**
 * The book in one language, read at build time from src/content/book/<lang>/ (French is the source, English its
 * translation). A language whose folder has no book.json yet shows the other one, and says so (`lang` in the result).
 * A broken contract fails the build with a message that says what to fix.
 */
export function readBook(wanted: Lang): BookData {
  const lang = existsSync(join(ROOT, wanted, "book.json")) ? wanted : existsSync(join(ROOT, otherLang(wanted), "book.json")) ? otherLang(wanted) : sourceLang;
  const dir = join(ROOT, lang);
  const folder = `src/content/book/${lang}`;
  const json = <T>(name: string): T => {
    try {
      return JSON.parse(readFileSync(join(dir, name), "utf8")) as T;
    } catch (e) {
      throw new Error(`atelier: ${folder}/${name} is missing or not valid JSON (${(e as Error).message})`);
    }
  };
  const book = json<BookMeta>("book.json");
  const files = readdirSync(join(dir, "chapters"))
    .filter((f) => /^\d{2}-[a-z0-9-]+\.md$/.test(f))
    .sort();
  const chapters: Chapter[] = files.map((file) => {
    const { data, body } = splitFrontmatter(readFileSync(join(dir, "chapters", file), "utf8"));
    const id = file.replace(/\.md$/, "");
    if (!data.title) throw new Error(`atelier: ${folder}/chapters/${file} has no "title" in its front matter`);
    return { id, num: Number(file.slice(0, 2)), title: data.title, period: data.period ?? "", summary: data.summary ?? "", body: normalize(body) };
  });
  if (!chapters.length) throw new Error(`atelier: ${folder}/chapters/ has no NN-slug.md chapter`);
  const ids = new Set(chapters.map((c) => c.id));
  const known = (where: string, id: string | undefined) => {
    if (id !== undefined && !ids.has(id)) throw new Error(`atelier: ${folder}/${where} points to chapter "${id}", which is not in ${folder}/chapters/ (known: ${[...ids].join(", ")})`);
  };

  const characters = json<Character[]>("characters.json");
  const slugs = new Set(characters.map((c) => c.slug));
  for (const c of characters) {
    if (!c.slug || !c.name || !c.role) throw new Error(`atelier: ${folder}/characters.json needs slug, name and role for every character (${JSON.stringify(c).slice(0, 80)})`);
    c.arc?.forEach((a) => known(`characters.json "${c.slug}" arc`, a.chapter));
    c.links?.forEach((l) => {
      if (!slugs.has(l.slug)) throw new Error(`atelier: ${folder}/characters.json "${c.slug}" links to unknown character "${l.slug}"`);
    });
  }
  const plot = json<Plot>("plot.json");
  plot.events.forEach((e, i) => known(`plot.json event ${i + 1}`, e.chapter));
  const proposals = json<Proposal[]>("proposals.json");
  proposals.forEach((p) => {
    if (!p.id || !p.before || p.after === undefined) throw new Error(`atelier: ${folder}/proposals.json needs id, before and after (${JSON.stringify(p).slice(0, 80)})`);
    known(`proposals.json "${p.id}"`, p.chapter);
  });
  const dialogue = json<Turn[]>("dialogue.json");
  dialogue.forEach((t) => {
    if (t.who !== "author" && t.who !== "agent") throw new Error(`atelier: ${folder}/dialogue.json turn "${t.id}": "who" must be "author" or "agent"`);
    t.proposals?.forEach((p) => {
      if (!proposals.some((x) => x.id === p)) throw new Error(`atelier: ${folder}/dialogue.json turn "${t.id}" refers to unknown proposal "${p}"`);
    });
  });
  return { lang, book, chapters, characters, plot, proposals, dialogue };
}
