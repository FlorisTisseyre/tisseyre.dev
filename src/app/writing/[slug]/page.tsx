import type { Metadata } from "next";
import { EntryPage } from "@/components/EntryPage";
import { Shell } from "@/components/Shell";
import { loadArticle } from "@/lib/articles";
import { heldBy, publishedArticles } from "@/lib/published";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await publishedArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { metadata } = await loadArticle(slug);
  return {
    title: metadata.title,
    description: metadata.summary,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: { type: "article", title: metadata.title, description: metadata.summary, publishedTime: metadata.date },
    robots: metadata.draft ? { index: false } : undefined,
  };
}

export default async function ArticlePage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const { default: Content, metadata } = await loadArticle(slug);
  return (
    <Shell>
      <EntryPage meta={metadata} heldBy={heldBy("articles", { ...metadata, slug })} back={{ href: "/writing", label: "All writing" }}>
        <Content />
      </EntryPage>
    </Shell>
  );
}
