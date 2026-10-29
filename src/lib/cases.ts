import { listEntries, type EntryMeta, type EntryModule } from "./content";

export type CaseMeta = EntryMeta;

// One entry per file in src/content/cases/<slug>.mdx.
// Demo case studies use the demo's slug: jarvis, tanpi, atelier.
const slugs = ["jarvis", "proof-review", "tanpi", "atelier", "method"] as const;

export async function loadCase(slug: string): Promise<EntryModule<CaseMeta>> {
  return import(`@/content/cases/${slug}.mdx`);
}

export function listCases() {
  return listEntries(slugs, loadCase);
}
