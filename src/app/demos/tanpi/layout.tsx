import { Bricolage_Grotesque, Nunito } from "next/font/google";
import "./_vendor/katex/katex.min.css";
import "./tanpi.css";

/* tanpi's two typefaces (src/app/layout.tsx), scoped to the demo. */
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["600", "800"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], weight: ["500", "600", "700", "800"] });

export default function TanpiLayout({ children }: LayoutProps<"/demos/tanpi">) {
  return <div className={`${bricolage.variable} ${nunito.variable}`}>{children}</div>;
}
