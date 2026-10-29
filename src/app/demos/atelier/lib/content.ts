import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { splitFrontmatter } from "./frontmatter";
import { normalize } from "./diff";
import type { BookData, BookMeta, Chapter, Character, Plot, Proposal, Turn } from "./types";

const DIR = join(process.cwd(), "src/content/book");

function json<T>(name: string): T {
  try {
    return JSON.parse(readFileSync(join(DIR, name), "utf8")) as T;
  } catch (e) {
    throw new Error(`atelier: src/content/book/${name} is missing or not valid JSON (${(e as Error).message})`);
  }
}

/** The book, read at build time. A broken contract fails the build with a message that says what to fix. */
export function readBook(): BookData {
  const book = json<BookMeta>("book.json");
  const files = readdirSync(join(DIR, "chapters"))
    .filter((f) => /^\d{2}-[a-z0-9-]+\.md$/.test(f))
    .sort();
  const chapters: Chapter[] = files.map((file) => {
    const { data, body } = splitFrontmatter(readFileSync(join(DIR, "chapters", file), "utf8"));
    const id = file.replace(/\.md$/, "");
    if (!data.title) throw new Error(`atelier: chapters/${file} has no "title" in its front matter`);
    return { id, num: Number(file.slice(0, 2)), title: data.title, period: data.period ?? "", summary: data.summary ?? "", body: normalize(body) };
  });
  if (!chapters.length) throw new Error("atelier: src/content/book/chapters/ has no NN-slug.md chapter");
  const ids = new Set(chapters.map((c) => c.id));
  const known = (where: string, id: string | undefined) => {
    if (id !== undefined && !ids.has(id)) throw new Error(`atelier: ${where} points to chapter "${id}", which is not in chapters/ (known: ${[...ids].join(", ")})`);
  };

  const characters = json<Character[]>("characters.json");
  const slugs = new Set(characters.map((c) => c.slug));
  for (const c of characters) {
    if (!c.slug || !c.name || !c.role) throw new Error(`atelier: characters.json needs slug, name and role for every character (${JSON.stringify(c).slice(0, 80)})`);
    c.arc?.forEach((a) => known(`characters.json "${c.slug}" arc`, a.chapter));
    c.links?.forEach((l) => {
      if (!slugs.has(l.slug)) throw new Error(`atelier: characters.json "${c.slug}" links to unknown character "${l.slug}"`);
    });
  }
  const plot = json<Plot>("plot.json");
  plot.events.forEach((e, i) => known(`plot.json event ${i + 1}`, e.chapter));
  const proposals = json<Proposal[]>("proposals.json");
  proposals.forEach((p) => {
    if (!p.id || !p.before || p.after === undefined) throw new Error(`atelier: proposals.json needs id, before and after (${JSON.stringify(p).slice(0, 80)})`);
    known(`proposals.json "${p.id}"`, p.chapter);
  });
  const dialogue = json<Turn[]>("dialogue.json");
  dialogue.forEach((t) => {
    if (t.who !== "author" && t.who !== "agent") throw new Error(`atelier: dialogue.json turn "${t.id}": "who" must be "author" or "agent"`);
    t.proposals?.forEach((p) => {
      if (!proposals.some((x) => x.id === p)) throw new Error(`atelier: dialogue.json turn "${t.id}" refers to unknown proposal "${p}"`);
    });
  });
  return { book, chapters, characters, plot, proposals, dialogue };
}
