import { Literata } from "next/font/google";
import { notFound } from "next/navigation";
import type { Lang } from "@/i18n/config";
import { demoCleared } from "@/lib/clearance";
import { readBook } from "./lib/content";
import { Atelier } from "./ui/Atelier";
import "./atelier.css";

const book = Literata({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-book", display: "swap" });

/**
 * The atelier, static: the book is read at build time from src/content/book (see its README).
 * `lang` is the page's language, passed down; the studio's own UI and the book are in English for now.
 */
export function AtelierDemoPage({ lang }: { lang: Lang }) {
  if (!demoCleared("atelier")) notFound();
  const data = readBook();
  return (
    <div className={book.variable}>
      <Atelier data={data} lang={lang} />
    </div>
  );
}
