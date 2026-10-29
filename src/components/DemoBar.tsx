"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { demoBySlug } from "@/lib/site";

/** The 44px frame over every demo: back to the site, demo name, case study. */
export function DemoBar({ caseSlugs }: { caseSlugs: string[] }) {
  const segment = useSelectedLayoutSegment();
  const demo = demoBySlug(segment);
  const hasCase = demo ? caseSlugs.includes(demo.slug) : false;
  return (
    <div className="demo-bar" role="banner">
      <Link href="/#demos" className="shrink-0 whitespace-nowrap opacity-80 transition-opacity hover:opacity-100">
        ← tisseyre.dev
      </Link>
      <span aria-hidden="true" className="h-4 w-px shrink-0 bg-white/20" />
      <span className="min-w-0 truncate font-semibold tracking-[0.02em]">{demo?.name ?? "Demo"}</span>
      <span className="hidden shrink-0 items-center gap-2 rounded-full border border-white/15 px-2.5 py-1 text-[10.5px] tracking-[0.1em] uppercase opacity-80 sm:inline-flex">
        <span className="size-1.5 rounded-full bg-[#f0693f]" aria-hidden="true" />
        {demo?.bar.long ?? "Live extract"}
      </span>
      <span className="flex-1" />
      {demo && hasCase && (
        <Link
          href={`/work/${demo.slug}`}
          className="shrink-0 whitespace-nowrap opacity-80 transition-opacity hover:opacity-100"
        >
          <span className="hidden sm:inline">Read the case study</span>
          <span className="sm:hidden">Case study</span> →
        </Link>
      )}
      {!hasCase && demo && (
        <span className="shrink-0 text-[10.5px] tracking-[0.1em] uppercase opacity-60 sm:hidden">{demo.bar.short}</span>
      )}
    </div>
  );
}
