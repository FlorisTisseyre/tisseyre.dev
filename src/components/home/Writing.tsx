import Link from "next/link";
import { EntryList } from "@/components/EntryList";
import { SectionHead } from "@/components/SectionHead";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import type { EntryMeta } from "@/lib/content";

export function Writing({ lang, n, articles }: { lang: Lang; n: string; articles: (EntryMeta & { slug: string })[] }) {
  if (articles.length === 0) return null;
  const t = dict(lang).home.writing;
  return (
    <section id="writing" className="wrap scroll-mt-20 pt-28">
      <SectionHead n={n} label={t.label} title={rich(t.title)} aside={t.aside} />
      <div className="mt-12">
        <EntryList entries={articles.slice(0, 3)} base="/writing" lang={lang} />
      </div>
      <p className="mt-8">
        <Link href={localize(lang, "/writing")} className="label link !text-[12.5px] !text-ink">
          {t.all}
        </Link>
      </p>
    </section>
  );
}
