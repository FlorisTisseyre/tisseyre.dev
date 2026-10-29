// The MDX collections: case studies (src/content/cases/) and articles (src/content/articles/).
// One folder per entry, named by its slug: fr.mdx (the source) and en.mdx (its translation), each exporting
// `metadata`. A folder starting with "_" is not listed (_template). A missing language shows the other one, marked.
// Server only.

import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { MDXComponents } from "mdx/types";
import { otherLang, type Lang } from "@/i18n/config";
import { showUncleared, type Flag } from "./clearance";

export type Kind = "cases" | "articles";

/** An agreement an entry waits for before it can go public (src/lib/clearance.ts). */
export type Clearance = Flag;

export type EntryMeta = {
  title: string;
  summary: string;
  /** ISO date, used for sorting and the sitemap. */
  date: string;
  /** Unfinished writing: shown in dev and review builds only. */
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

type EntryModule = {
  default: React.ComponentType<{ components?: MDXComponents }>;
  metadata: EntryMeta;
};

export type LoadedEntry = {
  Content: EntryModule["default"];
  metadata: EntryMeta;
  /** Language of the text shown. */
  lang: Lang;
  /** True when the page's language has no text yet and the other one shows. */
  fallback: boolean;
};

/** An entry's file in a language (absolute; scoped to src/content so the build traces only that folder). */
export const entryPath = (kind: Kind, slug: string, lang: Lang) => join(process.cwd(), "src/content", kind, slug, `${lang}.mdx`);

export const hasLang = (kind: Kind, slug: string, lang: Lang) => existsSync(entryPath(kind, slug, lang));

/** Every entry folder of a collection (not the "_" ones). */
export function entrySlugs(kind: Kind): string[] {
  return readdirSync(join(process.cwd(), "src/content", kind), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !/^[_.]/.test(d.name) && (hasLang(kind, d.name, "fr") || hasLang(kind, d.name, "en")))
    .map((d) => d.name)
    .sort();
}

const load = (kind: Kind, slug: string, lang: Lang): Promise<EntryModule> => import(`@/content/${kind}/${slug}/${lang}.mdx`);

/**
 * An entry in a language. The facts that must hold for both languages come from the source file (French when it
 * exists): date, draft, demo; the agreements it waits for are those of both files.
 */
export async function loadEntry(kind: Kind, slug: string, lang: Lang): Promise<LoadedEntry> {
  const own = hasLang(kind, slug, lang);
  const shown = own ? lang : otherLang(lang);
  const mod = await load(kind, slug, shown);
  const otherExists = hasLang(kind, slug, otherLang(shown));
  const other = otherExists ? (await load(kind, slug, otherLang(shown))).metadata : null;
  const source = shown === "fr" || !other ? mod.metadata : other;
  const clearance = [...new Set([...(mod.metadata.clearance ?? []), ...(other?.clearance ?? [])])];
  return {
    Content: mod.default,
    metadata: {
      ...mod.metadata,
      date: source.date,
      draft: source.draft,
      demo: source.demo,
      clearance: clearance.length ? clearance : undefined,
    },
    lang: shown,
    fallback: !own,
  };
}

// Drafts show where uncleared work shows: in dev and in SHOW_UNCLEARED=1 review builds.
const showDrafts = showUncleared();

/** A collection in a language, newest first, drafts only where they show. */
export async function listEntries(kind: Kind, lang: Lang) {
  const all = await Promise.all(
    entrySlugs(kind).map(async (slug) => {
      const e = await loadEntry(kind, slug, lang);
      return { slug, ...e.metadata, fallback: e.fallback };
    }),
  );
  return all.filter((e) => showDrafts || !e.draft).sort((a, b) => b.date.localeCompare(a.date));
}
