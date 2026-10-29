import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { Career } from "@/components/home/Career";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { Ledger } from "@/components/home/Ledger";
import { Method } from "@/components/home/Method";
import { WalkIn } from "@/components/home/WalkIn";
import { Writing } from "@/components/home/Writing";
import { listArticles } from "@/lib/articles";
import { listCases } from "@/lib/cases";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [cases, articles] = await Promise.all([listCases(), listArticles()]);
  return (
    <Shell>
      <Hero />
      <WalkIn caseSlugs={cases.map((c) => c.slug)} />
      <Method />
      <Ledger />
      <Writing articles={articles} />
      <Career />
      <Contact />
    </Shell>
  );
}
