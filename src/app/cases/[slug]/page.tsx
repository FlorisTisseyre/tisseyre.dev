import type { Metadata } from "next";
import Link from "next/link";
import { listCases, loadCase } from "@/lib/cases";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listCases()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/cases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { metadata } = await loadCase(slug);
  return { title: metadata.title, description: metadata.summary };
}

export default async function CasePage({ params }: PageProps<"/cases/[slug]">) {
  const { slug } = await params;
  const { default: Content, metadata } = await loadCase(slug);
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-16">
      <Link href="/" className="text-sm text-accent hover:underline">
        ← Floris Tisseyre
      </Link>
      <p className="mt-8 text-sm text-muted">
        {metadata.date}
        {metadata.draft && " · draft"}
      </p>
      <article className="prose prose-neutral mt-2 dark:prose-invert">
        <Content />
      </article>
    </main>
  );
}
