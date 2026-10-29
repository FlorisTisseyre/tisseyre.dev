import { listEntries, type EntryMeta, type EntryModule } from "./content";

export type ArticleMeta = EntryMeta;

// One entry per file in src/content/articles/<slug>.mdx.
const slugs = ["why-receipts"] as const;

export async function loadArticle(slug: string): Promise<EntryModule<ArticleMeta>> {
  return import(`@/content/articles/${slug}.mdx`);
}

export function listArticles() {
  return listEntries(slugs, loadArticle);
}
