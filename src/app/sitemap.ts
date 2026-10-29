import type { MetadataRoute } from "next";
import { publishedArticles, publishedCases, publishedDemos } from "@/lib/published";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cases, articles] = await Promise.all([publishedCases(), publishedArticles()]);
  const demos = publishedDemos();
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...demos.map((d) => ({ url: `${site.url}${d.href}`, priority: 0.9 })),
    ...(cases.length || demos.length ? [{ url: `${site.url}/work`, priority: 0.8 }] : []),
    ...cases.map((c) => ({ url: `${site.url}/work/${c.slug}`, lastModified: c.date, priority: 0.8 })),
    ...(articles.length ? [{ url: `${site.url}/writing`, priority: 0.6 }] : []),
    ...articles.map((a) => ({ url: `${site.url}/writing/${a.slug}`, lastModified: a.date, priority: 0.6 })),
    { url: `${site.url}/cv`, priority: 0.7 },
  ];
}
