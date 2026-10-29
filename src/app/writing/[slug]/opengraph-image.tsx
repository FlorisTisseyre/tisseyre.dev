import { loadArticle } from "@/lib/articles";
import { publishedArticles } from "@/lib/published";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Writing by Floris Tisseyre";
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return (await publishedArticles()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { metadata } = await loadArticle(slug);
  return renderOg({ kicker: metadata.kicker ?? "Writing", title: metadata.title });
}
