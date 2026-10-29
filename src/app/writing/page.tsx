import type { Metadata } from "next";
import { EntryList } from "@/components/EntryList";
import { SectionHead } from "@/components/SectionHead";
import { Shell } from "@/components/Shell";
import { publishedArticles } from "@/lib/published";

export const metadata: Metadata = {
  title: "Writing",
  description: "Short essays on working with AI agents: what held, what broke, and the numbers behind both.",
  alternates: { canonical: "/writing" },
};

export default async function WritingPage() {
  const articles = await publishedArticles();
  return (
    <Shell>
      <section className="wrap pt-14 pb-32 md:pt-24">
        <SectionHead
          as="h1"
          label="Writing"
          title={
            <>
              Notes <em>from the work.</em>
            </>
          }
          aside="Short essays on working with agents: what held, what broke, and the numbers behind both."
        />
        <div className="mt-14">
          {articles.length > 0 ? (
            <EntryList entries={articles} base="/writing" />
          ) : (
            <p className="border-t border-ink pt-8 text-[19px] text-ink-2">
              The first essays are on their way.
            </p>
          )}
        </div>
      </section>
    </Shell>
  );
}
