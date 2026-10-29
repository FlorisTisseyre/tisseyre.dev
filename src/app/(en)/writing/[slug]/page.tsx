// English route; its twin src/app/(fr)/fr/writing/[slug]/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { EntryRoute, entryMetadata, entryParams } from "@/views/entry";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return entryParams("articles");
}

export async function generateMetadata({ params }: Props) {
  return entryMetadata("articles", "en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <EntryRoute kind="articles" lang="en" slug={(await params).slug} />;
}
