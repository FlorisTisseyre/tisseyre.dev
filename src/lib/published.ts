// What this build shows: the demos, case studies and articles cleared by src/lib/clearance.ts.
// Server only (reads the MDX sources to find the receipts an entry cites).

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { listArticles } from "./articles";
import { listCases } from "./cases";
import { demoCleared, entryGates, isCleared, receiptCleared } from "./clearance";
import type { EntryMeta } from "./content";
import { demos } from "./site";

type Entry = EntryMeta & { slug: string };
type Kind = "cases" | "articles";

export const publishedDemos = () => demos.filter((d) => demoCleared(d.slug));

/** Receipt ids an MDX entry cites: <Receipt id="…">. */
function citedReceipts(kind: Kind, slug: string) {
  const source = readFileSync(join(process.cwd(), "src/content", kind, `${slug}.mdx`), "utf8");
  return [...source.matchAll(/<Receipt\b[^>]*?\bid=["']([^"']+)["']/g)].map((m) => m[1]);
}

/** An entry shows when its own gate, its demo and every receipt it cites are cleared. */
export function entryCleared(kind: Kind, entry: Entry) {
  const demo = entry.demo?.match(/^\/demos\/([^/]+)/)?.[1];
  return (
    isCleared(entryGates[`${kind}/${entry.slug}`]) &&
    (!demo || demoCleared(demo)) &&
    citedReceipts(kind, entry.slug).every(receiptCleared)
  );
}

export async function publishedCases() {
  return (await listCases()).filter((c) => entryCleared("cases", c));
}

export async function publishedArticles() {
  return (await listArticles()).filter((a) => entryCleared("articles", a));
}
