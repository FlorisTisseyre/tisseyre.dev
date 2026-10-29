// The book's translation units, read by scripts/i18n.mjs (status, lock, commit) like cases and articles: French in
// fr/ is the source, English in en/ is translated from it, one whole file per unit. history.json is not a unit: each
// language's is generated from git (build-history.mjs).
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const DIR = "src/content/book";
const FILES = ["book", "characters", "plot", "proposals", "dialogue"];
const CHAPTER = /^\d{2}-[a-z0-9-]+\.md$/;

const chapters = (root, lang) => {
  const dir = join(root, DIR, lang, "chapters");
  return existsSync(dir) ? readdirSync(dir).filter((f) => CHAPTER.test(f)) : [];
};

/**
 * `book/<name>` (book.json, characters.json…) and `book/chapters/<id>`, each with its French and English path (relative
 * to the repo root). Chapters are listed from both languages, so an English chapter left without its French shows.
 */
export function bookUnits(root) {
  const files = [
    ...FILES.map((name) => ({ id: `book/${name}`, file: `${name}.json` })),
    ...[...new Set([...chapters(root, "fr"), ...chapters(root, "en")])].sort().map((f) => ({ id: `book/chapters/${f.slice(0, -3)}`, file: `chapters/${f}` })),
  ];
  return files.map(({ id, file }) => ({ id, frPath: `${DIR}/fr/${file}`, enPath: `${DIR}/en/${file}` }));
}

/** The book's English files, and both generated histories: what a translation commit may carry besides the site's. */
export const bookEnglish = /^src\/content\/book\/(en\/(chapters\/\d{2}-[a-z0-9-]+\.md|(book|characters|plot|proposals|dialogue)\.json)|(en|fr)\/history\.json)$/;

/** Only the generated histories: such a commit is `chore(book): history`, not a translation. */
export const bookHistory = /^src\/content\/book\/(en|fr)\/history\.json$/;
