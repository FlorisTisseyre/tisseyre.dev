/* Ported from tanpi (src/components/exercises/figures/index.tsx), read-only copy for the showroom demo. */
/**
 * Point d'entrée du rendu d'une figure. Un exercice décrit ce qu'il montre (`figure`), neuf types
 * de dessins couvrent le collège, et chaque forme d'exercice passe simplement sa figure ici.
 */
import { figureDescription } from "@/app/demos/tanpi/_tanpi/lib/figures/description";
import type { FigureSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Barres } from "./Barres";
import { Droite } from "./Droite";
import { Polygone } from "./Polygone";
import { Quadrillage } from "./Quadrillage";
import { Repere } from "./Repere";
import { Scratch } from "./Scratch";
import { Secteurs } from "./Secteurs";
import { Solide } from "./Solide";
import { Tableau } from "./Tableau";

export function Figure({ spec }: { spec?: FigureSpec | null }) {
  if (!spec) return null;
  const label = figureDescription(spec);
  return (
    <div className="flex justify-center">
      {spec.type === "droite" ? <Droite spec={spec} label={label} /> : null}
      {spec.type === "repere" ? <Repere spec={spec} label={label} /> : null}
      {spec.type === "polygone" ? <Polygone spec={spec} label={label} /> : null}
      {spec.type === "barres" ? <Barres spec={spec} label={label} /> : null}
      {spec.type === "tableau" ? <Tableau spec={spec} /> : null}
      {spec.type === "solide" ? <Solide spec={spec} label={label} /> : null}
      {spec.type === "secteurs" ? <Secteurs spec={spec} label={label} /> : null}
      {spec.type === "scratch" ? <Scratch spec={spec} /> : null}
      {spec.type === "quadrillage" ? <Quadrillage spec={spec} label={label} /> : null}
    </div>
  );
}

export { TriangleFigure } from "./Triangle";
