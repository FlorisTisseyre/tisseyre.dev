import type { Metadata } from "next";
import Link from "next/link";
import { EntryList } from "@/components/EntryList";
import { SectionHead } from "@/components/SectionHead";
import { Shell } from "@/components/Shell";
import { ArrowRight } from "@/components/icons";
import { publishedCases, publishedDemos } from "@/lib/published";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies: the need, the approach, the result, and a receipt for every claim.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const cases = await publishedCases();
  const demos = publishedDemos();
  return (
    <Shell>
      <section className="wrap pt-14 pb-32 md:pt-24">
        <SectionHead
          as="h1"
          label="Work"
          title={
            <>
              Case studies, <em>with receipts.</em>
            </>
          }
          aside="Each one follows the same shape: the need, the approach, the result, and the proof. Nothing claimed without one."
        />
        <div className="mt-14">
          {cases.length > 0 ? (
            <EntryList entries={cases} base="/work" />
          ) : demos.length > 0 ? (
            <div className="border-t border-ink pt-8">
              <p className="max-w-[52ch] text-[19px] leading-relaxed text-ink-2">
                The case studies are being written. Meanwhile, the interfaces themselves are open:
              </p>
              <ul className="mt-6 grid gap-3">
                {demos.map((d) => (
                  <li key={d.slug}>
                    <Link href={d.href} className="group inline-flex items-baseline gap-3">
                      <span className="font-serif text-[28px] tracking-[-0.02em] group-hover:text-accent">
                        {d.name}
                      </span>
                      <span className="text-muted">{d.kicker}</span>
                      <ArrowRight className="text-faint group-hover:text-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="border-t border-ink pt-8 text-[19px] text-ink-2">
              The case studies are being written.
            </p>
          )}
        </div>
      </section>
    </Shell>
  );
}
