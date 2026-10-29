import { loadCase } from "@/lib/cases";
import { publishedCases } from "@/lib/published";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Case study by Floris Tisseyre";
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return (await publishedCases()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { metadata } = await loadCase(slug);
  return renderOg({ kicker: metadata.kicker ?? "Case study", title: metadata.title });
}
