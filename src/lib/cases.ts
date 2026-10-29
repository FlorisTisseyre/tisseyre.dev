export type CaseMeta = {
  title: string;
  summary: string;
  date: string;
  draft?: boolean;
};

type CaseModule = { default: React.ComponentType; metadata: CaseMeta };

// One entry per file in src/content/cases/<slug>.mdx.
const slugs = ["template"];

const showDrafts = process.env.NODE_ENV !== "production";

export async function loadCase(slug: string): Promise<CaseModule> {
  return import(`@/content/cases/${slug}.mdx`);
}

export async function listCases() {
  const all = await Promise.all(
    slugs.map(async (slug) => ({ slug, ...(await loadCase(slug)).metadata })),
  );
  return all
    .filter((c) => showDrafts || !c.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}
