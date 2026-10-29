import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DemoBar } from "@/components/DemoBar";
import { dict } from "@/i18n";
import { locales, otherLang, type Lang } from "@/i18n/config";
import { publishedCases } from "@/lib/published";
import { demos, type DemoSlug } from "@/lib/site";
import { pageMetadata } from "./meta";

// The frame of the demos, in both languages: the 44px bar and the metadata. Each demo is src/demos/<name>/Page.tsx,
// which gets the page's language as `lang` and handles its own UI language.

/** Every demo sits under a 44px bar and fills calc(100dvh - 44px) below it. */
export async function DemosLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  const cases = await publishedCases(lang);
  const t = dict(lang).demos;
  const to = otherLang(lang);
  return (
    <>
      <DemoBar
        lang={lang}
        caseSlugs={cases.map((c) => c.slug)}
        t={{
          ...t.bar,
          demos: Object.fromEntries(demos.map((d) => [d.slug, t[d.slug].bar])),
          switchTo: { lang: to, short: locales[to].short, title: locales[to].readIn },
        }}
      />
      <div className="demo-stage">{children}</div>
    </>
  );
}

const path = (slug: DemoSlug) => `/demos/${slug}`;

export function demoMetadata(slug: DemoSlug, lang: Lang): Metadata {
  const t = dict(lang).demos;
  const m = t[slug].meta;
  const poster = `/demos/${slug}/media/poster.png`;
  return pageMetadata(lang, path(slug), {
    title: m.title,
    description: m.description,
    openGraph: slug === "jarvis" ? { title: t.jarvis.meta.ogTitle, images: [{ url: poster, width: 1600, height: 1000 }] } : { images: [poster] },
  });
}
