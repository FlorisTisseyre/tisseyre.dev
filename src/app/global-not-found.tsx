import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { themeScript } from "@/components/theme-script";
import { langs } from "@/i18n/config";
import { site } from "@/lib/site";
import { fontClasses } from "@/views/root";
import { NotFoundBody } from "@/views/not-found";
import "./globals.css";

// A URL no route matches (the two languages have separate root layouts, so no layout can frame it). One static page
// for both languages: the script picks French under /fr before paint, globals.css hides the other one.

export const metadata: Metadata = { title: `404 · ${site.name}`, robots: { index: false } };

const langScript = `if(/^\\/fr(\\/|$)/.test(location.pathname))document.documentElement.lang="fr"`;

export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning className={`${fontClasses} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${langScript}` }} />
      </head>
      <body className="flex min-h-full flex-col">
        {langs.map((lang) => (
          <div key={lang} data-only={lang} className="flex flex-1 flex-col">
            <SiteHeader lang={lang} path="/" />
            <main className="flex-1">
              <NotFoundBody lang={lang} />
            </main>
          </div>
        ))}
      </body>
    </html>
  );
}
