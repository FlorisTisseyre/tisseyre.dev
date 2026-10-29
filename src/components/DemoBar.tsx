"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { localize, type Lang } from "@/i18n/config";
import { demoBySlug } from "@/lib/site";

export type DemoBarLabels = {
  back: string;
  demo: string;
  live: string;
  readCase: string;
  caseShort: string;
  /** What the visitor is looking at, per demo, long and short (phone). */
  demos: Record<string, { long: string; short: string }>;
  /** The other language: its short name and its "read in" line. */
  switchTo: { lang: Lang; short: string; title: string };
};

/** The 44px frame over every demo: back to the site, demo name, the other language, case study. */
export function DemoBar({ lang, caseSlugs, t }: { lang: Lang; caseSlugs: string[]; t: DemoBarLabels }) {
  const segment = useSelectedLayoutSegment();
  const demo = demoBySlug(segment);
  const hasCase = demo ? caseSlugs.includes(demo.slug) : false;
  const bar = demo ? t.demos[demo.slug] : null;
  const other = localize(t.switchTo.lang, demo ? demo.href : "/");
  return (
    <div className="demo-bar" role="banner">
      <Link href={localize(lang, "/#demos")} className="shrink-0 whitespace-nowrap opacity-80 transition-opacity hover:opacity-100">
        {t.back}
      </Link>
      <span aria-hidden="true" className="h-4 w-px shrink-0 bg-white/20" />
      <span className="min-w-0 truncate font-semibold tracking-[0.02em]">{demo?.name ?? t.demo}</span>
      <span className="hidden shrink-0 items-center gap-2 rounded-full border border-white/15 px-2.5 py-1 text-[10.5px] tracking-[0.1em] uppercase opacity-80 sm:inline-flex">
        <span className="size-1.5 rounded-full bg-[#f0693f]" aria-hidden="true" />
        {bar?.long ?? t.live}
      </span>
      <span className="flex-1" />
      <a
        href={other}
        hrefLang={t.switchTo.lang}
        lang={t.switchTo.lang}
        title={t.switchTo.title}
        aria-label={t.switchTo.title}
        className="shrink-0 text-[11px] tracking-[0.1em] opacity-70 transition-opacity hover:opacity-100"
      >
        {t.switchTo.short}
      </a>
      {demo && hasCase && (
        <Link href={localize(lang, `/work/${demo.slug}`)} className="shrink-0 whitespace-nowrap opacity-80 transition-opacity hover:opacity-100">
          <span className="hidden sm:inline">{t.readCase}</span>
          <span className="sm:hidden">{t.caseShort}</span> →
        </Link>
      )}
      {!hasCase && bar && (
        <span className="shrink-0 text-[10.5px] tracking-[0.1em] uppercase opacity-60 sm:hidden">{bar.short}</span>
      )}
    </div>
  );
}
