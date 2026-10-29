// French route; its twin src/app/(en)/writing/[slug]/opengraph-image.tsx is the same file in English (next.config.ts checks the two trees match).
import { dict } from "@/i18n";
import { entryParams } from "@/views/entry";
import { entryOg, ogContentType, ogSize } from "@/views/og";

export const alt = dict("fr").og.articles.alt;
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return entryParams("articles");
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return entryOg("articles", "fr", (await params).slug);
}
