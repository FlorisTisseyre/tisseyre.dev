import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { ArrowRight } from "@/components/icons";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";

export const notFoundMetadata = (lang: Lang): Metadata => ({ title: dict(lang).notFound.meta, robots: { index: false } });

/** The 404 body, in a language: inside the site's shell (not-found.tsx) or on its own (global-not-found.tsx). */
export function NotFoundBody({ lang }: { lang: Lang }) {
  const t = dict(lang).notFound;
  return (
    <section className="wrap pt-16 pb-32 md:pt-28">
      <p className="label">{t.code}</p>
      <h1 className="display mt-5 text-[clamp(48px,7vw,96px)]">{rich(t.title, { em: "text-ink-2" })}</h1>
      <p className="lede mt-8 max-w-[40ch]">{t.text}</p>
      <p className="mt-9 flex flex-wrap gap-3">
        <Link href={localize(lang, "/")} className="btn btn-solid">
          {t.back} <ArrowRight className="arrow" />
        </Link>
        <Link href={localize(lang, "/cv")} className="btn">
          {t.cv}
        </Link>
      </p>
    </section>
  );
}

/** notFound() inside a language's pages (an entry or a demo held back, an unknown slug). */
export function NotFoundPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} path="/">
      <NotFoundBody lang={lang} />
    </Shell>
  );
}
