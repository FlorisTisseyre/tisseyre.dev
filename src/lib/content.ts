import { showUncleared, type Flag } from "./clearance";

// Shared shape of the MDX collections (case studies, articles).
// Each MDX file exports `metadata`. `draft: true` = unfinished writing, shown in dev and review builds;
// `clearance` = the agreements it waits for (src/lib/clearance.ts): it publishes once they are all true.

/** An agreement an entry waits for before it can go public (src/lib/clearance.ts). */
export type Clearance = Flag;

export type EntryMeta = {
  title: string;
  summary: string;
  /** ISO date, used for sorting and the sitemap. */
  date: string;
  draft?: boolean;
  /** Small line above the title, e.g. "Case study · AI tutor". */
  kicker?: string;
  /** Demo route this entry belongs to, e.g. "/demos/jarvis". */
  demo?: string;
  /** Reading time or length, free text. */
  length?: string;
  /** Agreements that block publication until their flag is true in src/lib/clearance.ts. */
  clearance?: Clearance[];
};

export type EntryModule<M extends EntryMeta = EntryMeta> = {
  default: React.ComponentType;
  metadata: M;
};

// Drafts show where uncleared work shows: in dev and in SHOW_UNCLEARED=1 review builds.
const showDrafts = showUncleared();

export async function listEntries<M extends EntryMeta>(
  slugs: readonly string[],
  load: (slug: string) => Promise<EntryModule<M>>,
) {
  const all = await Promise.all(
    slugs.map(async (slug) => ({ slug, ...(await load(slug)).metadata })),
  );
  return all
    .filter((e) => showDrafts || !e.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
