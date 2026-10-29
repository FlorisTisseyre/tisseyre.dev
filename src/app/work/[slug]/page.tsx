import type { Metadata } from "next";
import { EntryPage } from "@/components/EntryPage";
import { Shell } from "@/components/Shell";
import { loadCase } from "@/lib/cases";
import { heldBy, publishedCases } from "@/lib/published";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await publishedCases()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { metadata } = await loadCase(slug);
  return {
    title: metadata.title,
    description: metadata.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", title: metadata.title, description: metadata.summary, publishedTime: metadata.date },
    robots: metadata.draft ? { index: false } : undefined,
  };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const { default: Content, metadata } = await loadCase(slug);
  return (
    <Shell>
      <EntryPage meta={metadata} heldBy={heldBy("cases", { ...metadata, slug })} back={{ href: "/work", label: "All work" }}>
        <Content />
      </EntryPage>
    </Shell>
  );
}
