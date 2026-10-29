// French route; its twin src/app/(en)/work/[slug]/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { EntryRoute, entryMetadata, entryParams } from "@/views/entry";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return entryParams("cases");
}

export async function generateMetadata({ params }: Props) {
  return entryMetadata("cases", "fr", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <EntryRoute kind="cases" lang="fr" slug={(await params).slug} />;
}
