import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { Career } from "@/components/home/Career";
import { Contact } from "@/components/home/Contact";
import { Convictions } from "@/components/home/Convictions";
import { Hero } from "@/components/home/Hero";
import { Ledger, ledgerEntries } from "@/components/home/Ledger";
import { Method, methodSteps } from "@/components/home/Method";
import { WalkIn } from "@/components/home/WalkIn";
import { Writing } from "@/components/home/Writing";
import { publishedArticles, publishedCases, publishedDemos } from "@/lib/published";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [cases, articles] = await Promise.all([publishedCases(), publishedArticles()]);
  const demos = publishedDemos();
  const steps = methodSteps();
  const entries = ledgerEntries();

  // Sections number themselves, so a section held back by the clearance gate leaves no gap.
  const sections = [
    demos.length > 0 && "demos",
    steps.length > 0 && "method",
    entries.length > 0 && "proof",
    "convictions",
    articles.length > 0 && "writing",
    "career",
    "contact",
  ].filter(Boolean) as string[];
  const n = (id: string) => String(sections.indexOf(id) + 1).padStart(2, "0");
  const caseHref = (slug: string) => (cases.some((c) => c.slug === slug) ? `/work/${slug}` : undefined);

  return (
    <Shell>
      <Hero demos={demos.length > 0} />
      {demos.length > 0 && <WalkIn n={n("demos")} demos={demos} caseSlugs={cases.map((c) => c.slug)} />}
      {steps.length > 0 && <Method n={n("method")} steps={steps} caseHref={caseHref("method")} />}
      {entries.length > 0 && <Ledger n={n("proof")} entries={entries} caseHref={caseHref("proof-review")} />}
      <Convictions n={n("convictions")} />
      {articles.length > 0 && <Writing n={n("writing")} articles={articles} />}
      <Career n={n("career")} />
      <Contact n={n("contact")} />
    </Shell>
  );
}
