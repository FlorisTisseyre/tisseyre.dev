import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { ReceiptLabelsProvider, type ReceiptLabels } from "@/components/ReceiptTrigger";
import { themeScript } from "@/components/theme-script";
import { dict } from "@/i18n";
import { locales, otherLang, type Lang } from "@/i18n/config";
import { site } from "@/lib/site";
import "@/app/globals.css";

// The root layout of each language (src/app/(en)/layout.tsx, src/app/(fr)/fr/layout.tsx): two root layouts,
// so that <html lang> is right in the static HTML.

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const fontClasses = `${newsreader.variable} ${plexMono.variable}`;

export function rootMetadata(lang: Lang): Metadata {
  const t = dict(lang).site;
  return {
    metadataBase: new URL(site.url),
    title: { default: t.titleDefault, template: `%s · ${site.name}` },
    description: t.description,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: locales[lang].og,
      alternateLocale: locales[otherLang(lang)].og,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
};

export function receiptLabels(lang: Lang): ReceiptLabels {
  const t = dict(lang).receipt;
  return {
    number: t.number,
    title: t.title,
    source: t.source,
    method: t.method,
    ref: t.ref,
    checked: t.checked,
    evidence: t.evidence,
    open: t.open,
    close: t.close,
    chipLabel: t.chipLabel,
    openHint: t.openHint,
    dialog: t.dialog,
    fallback: locales[lang].receiptFallback,
    strength: t.strength,
    strengthNote: t.strengthNote,
  };
}

export function RootLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={locales[lang].html} suppressHydrationWarning className={`${fontClasses} h-full antialiased`}>
      {/* A root layout: the rule only knows the layout files of src/app. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ReceiptLabelsProvider labels={receiptLabels(lang)}>{children}</ReceiptLabelsProvider>
      </body>
    </html>
  );
}
