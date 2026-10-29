import { Literata } from "next/font/google";
import { notFound } from "next/navigation";
import type { Lang } from "@/i18n/config";
import { demoCleared } from "@/lib/clearance";
import { readBook } from "./lib/content";
import { Atelier } from "./ui/Atelier";
import "./atelier.css";

const book = Literata({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-book", display: "swap" });

/**
 * The atelier, static: the book is read at build time from src/content/book/<lang> (see its README).
 * `lang` is the page's language: the studio's own words (ui/strings.ts) and the book are in it.
 */
export function AtelierDemoPage({ lang }: { lang: Lang }) {
  if (!demoCleared("atelier")) notFound();
  const data = readBook(lang);
  return (
    <div className={book.variable}>
      <Atelier data={data} lang={lang} />
    </div>
  );
}
