import Link from "next/link";
import { strengthNote, type Strength } from "@/lib/proof-format";
import { publishedArticles, publishedCases, publishedDemos } from "@/lib/published";
import { site } from "@/lib/site";

const strengths: Strength[] = ["measured", "artifact", "declared"];

export async function SiteFooter() {
  const [cases, articles] = await Promise.all([publishedCases(), publishedArticles()]);
  const demos = publishedDemos().length > 0;
  return (
    <footer className="no-print border-t border-ink">
      <div className="wrap grid gap-14 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <p className="font-serif text-[26px] leading-[1.15] tracking-[-0.02em] text-balance md:text-[30px]">
            Every claim on this site carries a receipt. If one doesn&apos;t hold,{" "}
            <a className="link" href={`mailto:${site.email}`}>
              tell me
            </a>
            .
          </p>
          <ul className="mt-8 grid gap-2.5">
            {strengths.map((s) => (
              <li key={s} className="flex items-center gap-3 text-[15px] text-muted">
                <span className="stamp stamp-paper w-[92px] text-center !text-[10px]" data-strength={s}>
                  {s}
                </span>
                {strengthNote[s]}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-6 md:grid-cols-3">
          <div>
            <p className="label">Site</p>
            <ul className="mt-3 grid gap-1.5 text-[16px]">
              {demos && <li><Link className="link" href="/#demos">Demos</Link></li>}
              {(demos || cases.length > 0) && <li><Link className="link" href="/work">Work</Link></li>}
              {articles.length > 0 && <li><Link className="link" href="/writing">Writing</Link></li>}
              <li><Link className="link" href="/cv">CV</Link></li>
            </ul>
          </div>
          <div>
            <p className="label">Elsewhere</p>
            <ul className="mt-3 grid gap-1.5 text-[16px]">
              <li><a className="link" href={`mailto:${site.email}`}>Email</a></li>
              <li><a className="link" href={site.github}>GitHub</a></li>
              {site.linkedin && (
                <li><a className="link" href={site.linkedin}>LinkedIn</a></li>
              )}
              <li><a className="link" href={site.cvPdf}>CV (PDF)</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="label">Colophon</p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              Set in Newsreader and IBM Plex Mono. Built with Next.js by me and a team of Claude
              Code agents.
            </p>
          </div>
        </nav>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-2 border-t border-rule py-5">
          <span className="label">© 2026 {site.name}</span>
          <span className="label">Receipts last checked 29 Oct 2026</span>
        </div>
      </div>
    </footer>
  );
}
