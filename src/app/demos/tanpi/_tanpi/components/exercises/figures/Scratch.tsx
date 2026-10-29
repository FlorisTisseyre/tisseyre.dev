/* Ported from tanpi (src/components/exercises/figures/Scratch.tsx), read-only copy for the showroom demo. */
import { Fragment } from "react";
import { figureDescription } from "@/app/demos/tanpi/_tanpi/lib/figures/description";
import type { ScratchSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";

/** Couleurs de Scratch par famille de bloc : l'élève les retrouve telles quelles sur son ordinateur. */
export const blockColor = (text: string) => {
  if (/^définir/i.test(text)) return "bg-[#ff6680] border-[#ff3355] text-white";
  if (/^(quand|répéter|repeter|pour toujours|si|sinon|fin|attendre)/i.test(text)) return "bg-[#ffab19] border-[#cf8b17]";
  if (/^(dire|penser|montrer|cacher)/i.test(text)) return "bg-[#9966ff] border-[#774dcb] text-white";
  if (/^(mettre|ajouter|retirer|enlever|variable)/i.test(text)) return "bg-[#ff8c1a] border-[#db6e00]";
  if (/^(avancer|reculer|tourner|aller|glisser|s'orienter|orienter)/i.test(text)) return "bg-[#4c97ff] border-[#3373cc] text-white";
  return "bg-[#59c059] border-[#389438] text-white";
};

type Bloc = ScratchSpec["blocs"][number];
const CONTROLE = "bg-[#ffab19] border-[#cf8b17]";
const enveloppe = (t: string) => /^(répéter|repeter|pour toujours|si\b)/i.test(t);

/** Un bloc simple : une pièce arrondie, ou l'emplacement en pointillés d'un bloc à trouver. */
function Piece({ bloc }: { bloc: Bloc }) {
  const base = "w-fit rounded-md border-2 px-3 py-1.5 text-sm font-extrabold leading-tight";
  if (bloc.vide) return <div className={`${base} min-w-32 border-dashed border-[#1a1a1f] bg-white text-[#5c5a66]`}>?</div>;
  // « définir » coiffe la pile, comme en Scratch : un chapeau arrondi au-dessus.
  const chapeau = /^définir/i.test(bloc.texte) ? "rounded-t-2xl pt-2.5" : "";
  return <div className={`${base} ${chapeau} ${blockColor(bloc.texte)}`}>{bloc.texte}</div>;
}

/** Les blocs d'un même niveau, une boucle ou un « si » enveloppant ceux qui la suivent plus bas. */
function Pile({ blocs }: { blocs: Bloc[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocs.length; i++) {
    const b = blocs[i];
    const niveau = b.niveau ?? 0;
    if (!enveloppe(b.texte)) {
      out.push(<Piece key={i} bloc={b} />);
      continue;
    }
    const corps = (debut: number) => {
      let fin = debut;
      while (fin < blocs.length && (blocs[fin].niveau ?? 0) > niveau) fin++;
      return fin;
    };
    const fin = corps(i + 1);
    const sinon = blocs[fin]?.texte === "sinon" && (blocs[fin].niveau ?? 0) === niveau;
    const finSinon = sinon ? corps(fin + 1) : fin;
    const bras = (debut: number, stop: number) => (
      <div className="flex">
        <div className={`w-4 border-x-2 ${CONTROLE}`} />
        <div className="flex flex-col gap-1 py-1 pl-1">
          <Pile blocs={blocs.slice(debut, stop)} />
        </div>
      </div>
    );
    out.push(
      <div key={i} className="w-fit">
        <div className={`rounded-t-md rounded-br-md border-2 px-3 py-1.5 text-sm font-extrabold leading-tight ${CONTROLE}`}>{b.texte}</div>
        {bras(i + 1, fin)}
        {sinon ? (
          <Fragment>
            <div className={`w-fit rounded-r-md border-2 px-3 py-1 text-sm font-extrabold ${CONTROLE}`}>sinon</div>
            {bras(fin + 1, finSinon)}
          </Fragment>
        ) : null}
        <div className={`h-4 w-20 rounded-b-md rounded-tr-md border-2 ${CONTROLE}`} />
      </div>,
    );
    i = finSinon - 1;
  }
  return <>{out}</>;
}

/** Programme Scratch : les instructions de l'énoncé en blocs, la boucle autour de ce qu'elle répète. */
export function Scratch({ spec }: { spec: ScratchSpec }) {
  return (
    <div role="img" aria-label={figureDescription(spec)} className="flex w-full flex-col gap-1 rounded-xl border-2 border-[#1a1a1f] bg-[#f0f4ff] p-3">
      <Pile blocs={spec.blocs} />
    </div>
  );
}
