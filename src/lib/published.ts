// What this build shows: the demos, case studies and articles cleared by src/lib/clearance.ts.
// Server only (reads the MDX sources to find the receipts an entry cites).

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { listArticles } from "./articles";
import { listCases } from "./cases";
import { closedFlags, demoCleared, demoGates, entryGates, isCleared, receiptCleared, receiptGates, type DemoSlug } from "./clearance";
import type { ProofId } from "./proofs";
import type { EntryMeta } from "./content";
import { demos } from "./site";

export type { Flag } from "./clearance";

type Entry = EntryMeta & { slug: string };
type Kind = "cases" | "articles";

export const publishedDemos = () => demos.filter((d) => demoCleared(d.slug));

/** Receipt ids an MDX entry cites: <Receipt id="…">. */
function citedReceipts(kind: Kind, slug: string) {
  const source = readFileSync(join(process.cwd(), "src/content", kind, `${slug}.mdx`), "utf8");
  return [...source.matchAll(/<Receipt\b[^>]*?\bid=["']([^"']+)["']/g)].map((m) => m[1]);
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
async function published<M extends Entry>(kind: Kind, entries: M[]) {
  return entries
    .filter((e) => entryCleared(kind, e))
    .map((e) => ({ ...e, heldBy: closedFlags(entryGatesOf(kind, e)) }));
}

export async function publishedCases() {
  return published("cases", await listCases());
}

export async function publishedArticles() {
  return published("articles", await listArticles());
}

/** The gates one entry still waits for, for its own page. */
export function heldBy(kind: Kind, entry: Entry) {
  return closedFlags(entryGatesOf(kind, entry));
}
