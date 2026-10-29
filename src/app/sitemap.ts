import type { MetadataRoute } from "next";
import { langs, localize } from "@/i18n/config";
import { hasLang } from "@/lib/content";
import { publishedArticles, publishedCases, publishedDemos } from "@/lib/published";
import { site } from "@/lib/site";

type Page = { path: string; priority: number; lastModified?: string; changeFrequency?: "weekly"; only?: (typeof langs)[number][] };

/** Every page in both languages, each with its hreflang twin; an entry only in the languages it is written in. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cases, articles] = await Promise.all([publishedCases("en"), publishedArticles("en")]);
  const demos = publishedDemos();
  const written = (kind: "cases" | "articles", slug: string) => langs.filter((l) => hasLang(kind, slug, l));
  const pages: Page[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    ...demos.map((d) => ({ path: d.href, priority: 0.9 })),
    ...(cases.length || demos.length ? [{ path: "/work", priority: 0.8 }] : []),
    ...cases.map((c) => ({ path: `/work/${c.slug}`, lastModified: c.date, priority: 0.8, only: written("cases", c.slug) })),
    ...(articles.length ? [{ path: "/writing", priority: 0.6 }] : []),
    ...articles.map((a) => ({ path: `/writing/${a.slug}`, lastModified: a.date, priority: 0.6, only: written("articles", a.slug) })),
    { path: "/cv", priority: 0.7 },
  ];
  const url = (lang: (typeof langs)[number], path: string) => `${site.url}${localize(lang, path) === "/" ? "" : localize(lang, path)}`;
  return pages.flatMap(({ path, only, ...rest }) => {
    const shown = only ?? [...langs];
    const languages = Object.fromEntries(shown.map((l) => [l, url(l, path)]));
    return shown.map((lang) => ({ url: url(lang, path), ...rest, alternates: { languages } }));
  });
}
