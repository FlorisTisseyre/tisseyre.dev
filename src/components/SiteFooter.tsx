import Link from "next/link";
import { dict, fmt } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import type { Strength } from "@/lib/proof-format";
import { publishedArticles, publishedCases, publishedDemos } from "@/lib/published";
import { site } from "@/lib/site";

const strengths: Strength[] = ["measured", "artifact", "declared"];

export async function SiteFooter({ lang }: { lang: Lang }) {
  const t = dict(lang);
  const f = t.footer;
  const [cases, articles] = await Promise.all([publishedCases(lang), publishedArticles(lang)]);
  const demos = publishedDemos().length > 0;
  const to = (path: string) => localize(lang, path);
  return (
    <footer className="no-print border-t border-ink">
      <div className="wrap grid gap-14 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <p className="font-serif text-[26px] leading-[1.15] tracking-[-0.02em] text-balance md:text-[30px]">
            {rich(fmt(f.claim, { email: site.email }), { lang })}
          </p>
          <ul className="mt-8 grid gap-2.5">
            {strengths.map((s) => (
              <li key={s} className="flex items-center gap-3 text-[15px] text-muted">
                <span className="stamp stamp-paper w-[92px] text-center !text-[10px]" data-strength={s}>
                  {t.receipt.strength[s]}
                </span>
                {t.receipt.strengthNote[s]}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label={f.navLabel} className="grid grid-cols-2 gap-8 md:col-span-6 md:grid-cols-3">
          <div>
            <p className="label">{f.site}</p>
            <ul className="mt-3 grid gap-1.5 text-[16px]">
              {demos && <li><Link className="link" href={to("/#demos")}>{f.links.demos}</Link></li>}
              {(demos || cases.length > 0) && <li><Link className="link" href={to("/work")}>{f.links.work}</Link></li>}
              {articles.length > 0 && <li><Link className="link" href={to("/writing")}>{f.links.writing}</Link></li>}
              <li><Link className="link" href={to("/cv")}>{f.links.cv}</Link></li>
            </ul>
          </div>
          <div>
            <p className="label">{f.elsewhere}</p>
            <ul className="mt-3 grid gap-1.5 text-[16px]">
              <li><a className="link" href={`mailto:${site.email}`}>{f.links.email}</a></li>
              <li><a className="link" href={site.github}>{f.links.github}</a></li>
              {site.linkedin && (
                <li><a className="link" href={site.linkedin}>{f.links.linkedin}</a></li>
              )}
              <li><a className="link" href={site.cvPdf}>{f.links.cvPdf}</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="label">{f.colophon}</p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">{f.colophonText}</p>
          </div>
        </nav>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-2 border-t border-rule py-5">
          <span className="label">{fmt(f.copyright, { name: site.name })}</span>
          <span className="label">{f.checked}</span>
        </div>
      </div>
    </footer>
  );
}
