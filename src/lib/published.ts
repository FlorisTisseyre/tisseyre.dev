// What this build shows: the demos, case studies and articles cleared by src/lib/clearance.ts.
// Server only (reads the MDX sources to find the receipts an entry cites). An entry is gated as one unit, whatever
// the language: its agreements and receipts are those of both its files.

import { existsSync, readFileSync } from "node:fs";
import type { Lang } from "@/i18n/config";
import { closedFlags, demoCleared, demoGates, entryGates, isCleared, receiptCleared, receiptGates, type DemoSlug } from "./clearance";
import { entryPath, listEntries, type EntryMeta, type Kind } from "./content";
import type { ProofId } from "./proofs";
import { demos } from "./site";

export type { Flag } from "./clearance";

type Entry = EntryMeta & { slug: string };

export const publishedDemos = () => demos.filter((d) => demoCleared(d.slug));

/** Receipt ids an MDX entry cites, in either language: <Receipt id="…">. */
function citedReceipts(kind: Kind, slug: string) {
  const ids = new Set<string>();
  for (const lang of ["fr", "en"] as const) {
    const file = entryPath(kind, slug, lang);
    if (!existsSync(file)) continue;
    for (const m of readFileSync(file, "utf8").matchAll(/<Receipt\b[^>]*?\bid=["']([^"']+)["']/g)) ids.add(m[1]);
  }
  return [...ids];
}

/** Every gate an entry depends on: its own, its `clearance` metadata, its demo's, its receipts'. */
function entryGatesOf(kind: Kind, entry: Entry) {
  const demo = entry.demo?.match(/^\/demos\/([^/]+)/)?.[1];
  return [
    entryGates[`${kind}/${entry.slug}`],
    ...(entry.clearance ?? []),
    demo ? demoGates[demo as DemoSlug] : null,
    ...citedReceipts(kind, entry.slug).map((id) => receiptGates[id as ProofId]),
  ];
}

/** An entry shows when every gate it depends on is cleared; it also needs to cite known receipts. */
export function entryCleared(kind: Kind, entry: Entry) {
  return entryGatesOf(kind, entry).every((g) => isCleared(g)) && citedReceipts(kind, entry.slug).every(receiptCleared);
}

/** Entries as this build lists them, each with the agreements it still waits for (shown in review builds only). */
export async function published(kind: Kind, lang: Lang) {
  return (await listEntries(kind, lang))
    .filter((e) => entryCleared(kind, e))
    .map((e) => ({ ...e, heldBy: closedFlags(entryGatesOf(kind, e)) }));
}

export const publishedCases = (lang: Lang) => published("cases", lang);
export const publishedArticles = (lang: Lang) => published("articles", lang);

/** The gates one entry still waits for, for its own page. */
export function heldBy(kind: Kind, entry: Entry) {
  return closedFlags(entryGatesOf(kind, entry));
}
