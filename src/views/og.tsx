import { dict } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { loadEntry, type Kind } from "@/lib/content";
import { declaredLines, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

// Social cards, one per language (src/app/(en)/**/opengraph-image.tsx and their /fr twins).

export function homeOg(lang: Lang) {
  const t = dict(lang).og.home;
  return renderOg({ lang, kicker: t.kicker, title: t.title, italic: t.italic });
}

export function cvOg(lang: Lang) {
  const t = dict(lang).og.cv;
  return renderOg({ lang, kicker: t.kicker, title: site.name, italic: t.italic, lines: declaredLines(lang) });
}

export async function entryOg(kind: Kind, lang: Lang, slug: string) {
  const { metadata } = await loadEntry(kind, slug, lang);
  return renderOg({ lang, kicker: metadata.kicker ?? dict(lang).entry.kicker[kind], title: metadata.title });
}

export { ogContentType, ogSize } from "@/lib/og";
