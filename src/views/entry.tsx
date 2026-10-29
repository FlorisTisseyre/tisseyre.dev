import type { Metadata } from "next";
import { EntryPage, mdxComponentsIn } from "@/components/EntryPage";
import { Shell } from "@/components/Shell";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { loadEntry, type Kind } from "@/lib/content";
import { heldBy, published } from "@/lib/published";
import { pageMetadata } from "./meta";

// One case study (/work/<slug>) or article (/writing/<slug>), in a language.

const base = { cases: "/work", articles: "/writing" } as const;

/** Both languages list the same entries: one not written in a language shows the other, marked. */
export async function entryParams(kind: Kind) {
  return (await published(kind, "en")).map(({ slug }) => ({ slug }));
}

export async function entryMetadata(kind: Kind, lang: Lang, slug: string): Promise<Metadata> {
  const { metadata, fallback, lang: textLang } = await loadEntry(kind, slug, lang);
  const path = `${base[kind]}/${slug}`;
  return pageMetadata(lang, path, {
    title: metadata.title,
    description: metadata.summary,
    openGraph: { type: "article", title: metadata.title, description: metadata.summary, publishedTime: metadata.date },
    // Not written in this language yet: the page is a stand-in, the original is the one to index.
    robots: metadata.draft || fallback ? { index: false } : undefined,
    ...(fallback ? { alternates: { canonical: localize(textLang, path), languages: { [textLang]: localize(textLang, path) } } } : {}),
  });
}

export async function EntryRoute({ kind, lang, slug }: { kind: Kind; lang: Lang; slug: string }) {
  const { Content, metadata, lang: textLang } = await loadEntry(kind, slug, lang);
  const t = dict(lang).entry.back;
  return (
    <Shell lang={lang} path={`${base[kind]}/${slug}`}>
      <EntryPage
        lang={lang}
        textLang={textLang}
        meta={metadata}
        heldBy={heldBy(kind, { ...metadata, slug })}
        back={{ href: base[kind], label: kind === "cases" ? t.work : t.writing }}
      >
        <Content components={mdxComponentsIn(lang, textLang)} />
      </EntryPage>
    </Shell>
  );
}
