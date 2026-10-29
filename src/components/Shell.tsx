import type { ReactNode } from "react";
import type { Lang } from "@/i18n/config";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/**
 * Header and footer of the site pages. Demos use their own frame (src/views/demos.tsx).
 * `path` is the page's language-neutral path ("/work/jarvis"): the language switch links to it in the other language.
 */
export function Shell({ lang, path, children }: { lang: Lang; path: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader lang={lang} path={path} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
