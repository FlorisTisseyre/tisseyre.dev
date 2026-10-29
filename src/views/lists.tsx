import type { Metadata } from "next";
import Link from "next/link";
import { EntryList } from "@/components/EntryList";
import { SectionHead } from "@/components/SectionHead";
import { Shell } from "@/components/Shell";
import { ArrowRight } from "@/components/icons";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import { publishedArticles, publishedCases, publishedDemos } from "@/lib/published";
import { pageMetadata } from "./meta";

export const workMetadata = (lang: Lang): Metadata => pageMetadata(lang, "/work", dict(lang).work.meta);

export async function WorkPage({ lang }: { lang: Lang }) {
  const all = dict(lang);
  const t = all.work;
  const cases = await publishedCases(lang);
  const demos = publishedDemos();
  return (
    <Shell lang={lang} path="/work">
      <section className="wrap pt-14 pb-32 md:pt-24">
        <SectionHead as="h1" label={t.label} title={rich(t.title)} aside={t.aside} />
        <div className="mt-14">
          {cases.length > 0 ? (
            <EntryList entries={cases} base="/work" lang={lang} />
          ) : demos.length > 0 ? (
            <div className="border-t border-ink pt-8">
              <p className="max-w-[52ch] text-[19px] leading-relaxed text-ink-2">{t.pending}</p>
              <ul className="mt-6 grid gap-3">
                {demos.map((d) => (
                  <li key={d.slug}>
                    <Link href={localize(lang, d.href)} className="group inline-flex items-baseline gap-3">
                      <span className="font-serif text-[28px] tracking-[-0.02em] group-hover:text-accent">{d.name}</span>
                      <span className="text-muted">{all.demos[d.slug].kicker}</span>
                      <ArrowRight className="text-faint group-hover:text-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="border-t border-ink pt-8 text-[19px] text-ink-2">{t.empty}</p>
          )}
        </div>
      </section>
    </Shell>
  );
}

export const writingMetadata = (lang: Lang): Metadata => pageMetadata(lang, "/writing", dict(lang).writing.meta);

export async function WritingPage({ lang }: { lang: Lang }) {
  const t = dict(lang).writing;
  const articles = await publishedArticles(lang);
  return (
    <Shell lang={lang} path="/writing">
      <section className="wrap pt-14 pb-32 md:pt-24">
        <SectionHead as="h1" label={t.label} title={rich(t.title)} aside={t.aside} />
        <div className="mt-14">
          {articles.length > 0 ? (
            <EntryList entries={articles} base="/writing" lang={lang} />
          ) : (
            <p className="border-t border-ink pt-8 text-[19px] text-ink-2">{t.empty}</p>
          )}
        </div>
      </section>
    </Shell>
  );
}
