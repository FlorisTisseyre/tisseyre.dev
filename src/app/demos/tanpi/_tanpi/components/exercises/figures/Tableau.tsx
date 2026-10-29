/* Ported from tanpi (src/components/exercises/figures/Tableau.tsx), read-only copy for the showroom demo. */
import { Inline } from "@/app/demos/tanpi/_tanpi/components/ui/RichText";
import { figureDescription } from "@/app/demos/tanpi/_tanpi/lib/figures/description";
import { plainLabel } from "@/app/demos/tanpi/_tanpi/lib/figures/label";
import type { TableauSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";

/**
 * Un vrai tableau : un énoncé qui dit « complète le tableau » doit en montrer un.
 * Les en-têtes sont écrits en clair plutôt qu'en KaTeX : une cellule dont tout le texte est rendu
 * en MathML passe pour vide auprès des lecteurs d'écran.
 */
export function Tableau({ spec }: { spec: TableauSpec }) {
  const cell = "border-2 border-[#1a1a1f] px-3 py-2 text-center text-sm font-bold";
  const head = `${cell} bg-[#f3efe6] font-extrabold`;
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse bg-white" aria-label={figureDescription(spec)}>
        {spec.entetes ? (
          <thead>
            <tr>
              {spec.entetes.map((h, i) => (
                <th key={i} scope="col" className={head}>
                  {plainLabel(h)}
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {spec.lignes.map((ligne, i) => (
            <tr key={i}>
              {ligne.map((c, j) =>
                spec.colonneEntete && j === 0 ? (
                  <th key={j} scope="row" className={head}>
                    {plainLabel(c)}
                  </th>
                ) : (
                  <td key={j} className={cell}>
                    <Inline text={c} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
