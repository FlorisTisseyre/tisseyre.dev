import { listEntries, type EntryMeta, type EntryModule } from "./content";

export type ArticleMeta = EntryMeta;

// One entry per file in src/content/articles/<slug>.mdx.
const slugs = [
  "prove-it",
  "deterministic-first",
  "show-dont-write",
  "combine-the-best",
  "learning-is-the-cost",
  "temporary-interfaces",
  "why-receipts",
] as const;

export async function loadArticle(slug: string): Promise<EntryModule<ArticleMeta>> {
  return import(`@/content/articles/${slug}.mdx`);
}

export function listArticles() {
  return listEntries(slugs, loadArticle);
}
