import { locales, localize, otherLang, type Lang } from "@/i18n/config";

/**
 * The same page in the other language. A plain link: the two languages have separate root layouts, so the switch
 * reloads the page (and keeps the theme, stored in localStorage).
 */
export function LangSwitch({ lang, path, className = "" }: { lang: Lang; path: string; className?: string }) {
  const to = otherLang(lang);
  return (
    <a
      href={localize(to, path)}
      hrefLang={locales[to].html}
      lang={locales[to].html}
      title={locales[to].readIn}
      aria-label={locales[to].readIn}
      className={className}
    >
      {locales[to].short}
    </a>
  );
}
