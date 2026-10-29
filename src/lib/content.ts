// Shared shape of the MDX collections (case studies, articles).
// Each MDX file exports `metadata`; `draft: true` shows in dev only.

/**
 * What must be agreed before a draft can go public:
 * - "employer-contract": built at or alongside the day job (Jarvis's code, the proof-review
 *   case, anything from work), waiting for the employment-contract check;
 * - "user-consent": tanpi, the writing studio, anything about the people they were built for.
 */
export type Clearance = "employer-contract" | "user-consent";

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
  /** Agreements that block publication; a piece with any stays `draft: true`. */
  clearance?: Clearance[];
};

export type EntryModule<M extends EntryMeta = EntryMeta> = {
  default: React.ComponentType;
  metadata: M;
};

const showDrafts = process.env.NODE_ENV !== "production";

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
