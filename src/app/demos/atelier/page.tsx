import type { Metadata } from "next";
import { Literata } from "next/font/google";
import { notFound } from "next/navigation";
import { demoCleared } from "@/lib/clearance";
import { readBook } from "./lib/content";
import { Atelier } from "./ui/Atelier";
import "./atelier.css";

const book = Literata({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-book", display: "swap" });

export const metadata: Metadata = {
  title: "Atelier — a writing studio built for one novelist",
  description:
    "A walkable clone of the writing studio Floris Tisseyre built for a novelist who writes by talking to an agent: every change visible, reviewable and revertible. Here it holds his own story of working with AI.",
  openGraph: { images: ["/demos/atelier/media/poster.png"] },
};

/** The atelier, static: the book is read at build time from src/content/book (see its README). */
export default function AtelierPage() {
  if (!demoCleared("atelier")) notFound();
  const data = readBook();
  return (
    <div className={book.variable}>
      <Atelier data={data} />
    </div>
  );
}
