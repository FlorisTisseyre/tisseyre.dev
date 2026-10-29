import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { dict } from "@/i18n";
import { formatDate, locales, localize, type Lang } from "@/i18n/config";
import type { EntryMeta } from "@/lib/content";
import { HeldBy } from "./EntryList";
import { ArrowLeft, ArrowRight } from "./icons";
import { receiptIn } from "./Receipt";

/**
 * What an MDX body gets, on top of src/mdx-components.tsx: <Receipt> in the language of the text, and internal links
 * in the language of the page ("/work/jarvis" → "/fr/work/jarvis"), so both files of an entry write the same plain
 * paths.
 */
export function mdxComponentsIn(lang: Lang, textLang: Lang = lang): MDXComponents {
  return {
    Receipt: receiptIn(textLang),
    a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) =>
      href.startsWith("/") ? <Link href={localize(lang, href)} {...props} /> : <a href={href} {...props} />,
  };
}

/** Layout of one case study or article: header, then the MDX body as prose. */
export function EntryPage({
  lang,
  meta,
  back,
  heldBy,
  textLang,
  children,
}: {
  /** Language of the page. */
  lang: Lang;
  meta: EntryMeta;
  heldBy?: string[];
  back: { href: string; label: string };
  /** Language of the text, when it is not the page's (not translated yet). */
  textLang?: Lang;
  children: ReactNode;
}) {
  const t = dict(lang).entry;
  const fallback = textLang && textLang !== lang;
  return (
    <article className="pb-32" lang={fallback ? locales[textLang].html : undefined}>
      <header className="wrap pt-12 md:pt-20">
        <Link href={localize(lang, back.href)} className="label link inline-flex items-center gap-2 !no-underline hover:!text-ink" lang={locales[lang].html}>
          <ArrowLeft /> {back.label}
        </Link>
        <div className="mt-10 grid gap-8 border-t border-ink pt-6 md:grid-cols-12 md:gap-10">
          <div className="label md:col-span-3" lang={locales[lang].html}>
            <time dateTime={meta.date}>{formatDate(meta.date, lang)}</time>
            {meta.length && <span> · {meta.length}</span>}
            {meta.draft && <span className="text-accent"> · {t.draft}</span>}
            {heldBy?.length ? <HeldBy flags={heldBy} lang={lang} /> : null}
            {meta.kicker && <div className="mt-1">{meta.kicker}</div>}
            {fallback && <p className="mt-3 max-w-[28ch] !normal-case !tracking-normal text-accent">{locales[lang].entryFallback}</p>}
          </div>
          <div className="md:col-span-9">
            <h1 className="display rise text-[clamp(40px,6vw,84px)]">{meta.title}</h1>
            <p className="lede rise mt-6 max-w-[52ch]" style={{ "--i": 1 } as React.CSSProperties}>
              {meta.summary}
            </p>
            {meta.demo && (
              <p className="rise mt-8" style={{ "--i": 2 } as React.CSSProperties} lang={locales[lang].html}>
                <Link href={localize(lang, meta.demo)} className="btn btn-solid">
                  {t.walkDemo} <ArrowRight className="arrow" />
                </Link>
              </p>
            )}
          </div>
        </div>
      </header>
      <div className="wrap mt-14 md:mt-20">
        <div className="grid md:grid-cols-12 md:gap-10">
          <div className="prose md:col-span-9 md:col-start-4">{children}</div>
        </div>
      </div>
    </article>
  );
}
