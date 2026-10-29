import { Bricolage_Grotesque, Nunito } from "next/font/google";
import { notFound } from "next/navigation";
import type { Lang } from "@/i18n/config";
import { demoCleared } from "@/lib/clearance";
import { TanpiDemo } from "./_demo/Demo";
import "./_vendor/katex/katex.min.css";
import "./tanpi.css";

/* tanpi's two typefaces, scoped to the demo. */
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["600", "800"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], weight: ["500", "600", "700", "800"] });

/** tanpi starts in the page's language; its own switch still toggles it (src/demos/tanpi/_tanpi/i18n.ts). */
export function TanpiDemoPage({ lang }: { lang: Lang }) {
  if (!demoCleared("tanpi")) notFound();
  return (
    <div className={`${bricolage.variable} ${nunito.variable}`}>
      <TanpiDemo lang={lang} />
    </div>
  );
}
