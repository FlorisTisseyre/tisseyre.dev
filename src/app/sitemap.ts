import type { MetadataRoute } from "next";
import { listCases } from "@/lib/cases";

const base = "https://tisseyre.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cases = await listCases();
  return [
    { url: base },
    ...cases.map((c) => ({ url: `${base}/cases/${c.slug}`, lastModified: c.date })),
  ];
}
