import Link from "next/link";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { publishedArticles, publishedCases, publishedDemos } from "@/lib/published";
import { LangSwitch } from "./LangSwitch";
import { ThemeToggle } from "./ThemeToggle";

/** The nav links to a page only when this build has something on it (src/lib/clearance.ts). */
async function navItems(lang: Lang) {
  const t = dict(lang).header.nav;
  const [cases, articles] = await Promise.all([publishedCases(lang), publishedArticles(lang)]);
  return [
    (cases.length > 0 || publishedDemos().length > 0) && { href: "/work", label: t.work },
    articles.length > 0 && { href: "/writing", label: t.writing },
    { href: "/cv", label: t.cv },
    { href: "/#contact", label: t.contact, wide: true },
  ].filter(Boolean) as { href: string; label: string; wide?: boolean }[];
}

const navLink = "label rounded-full px-2 py-2 !text-[11.5px] text-ink-2 transition-colors hover:text-ink sm:px-3";

export async function SiteHeader({ lang, path }: { lang: Lang; path: string }) {
  const t = dict(lang);
  const nav = await navItems(lang);
  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        {t.header.skip}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href={localize(lang, "/")} className="group flex items-baseline gap-3 whitespace-nowrap">
          <span className="font-serif text-[21px] leading-none tracking-[-0.02em] text-ink">
            Floris Tisseyre
          </span>
          <span className="label hidden transition-colors group-hover:text-ink md:inline">{t.site.role}</span>
        </Link>
        <nav aria-label={t.header.navLabel} className="flex items-center gap-0.5 sm:gap-2">
          {nav.map((item) => (
            <Link key={item.href} href={localize(lang, item.href)} className={`${navLink} ${item.wide ? "hidden sm:inline" : ""}`}>
              {item.label}
            </Link>
          ))}
          <LangSwitch lang={lang} path={path} className={navLink} />
          <ThemeToggle label={t.theme.label} title={t.theme.title} />
        </nav>
      </div>
    </header>
  );
}
