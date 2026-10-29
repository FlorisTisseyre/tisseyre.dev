/* Ported from tanpi (src/components/exercises/ExerciseBar.tsx), read-only copy for the showroom demo. */
import { t } from "@/app/demos/tanpi/_tanpi/i18n";
/** La barre des crans d'une session : chaque exercice déjà joué porte son résultat, l'exercice en cours son contour épais. */

/** Ce qu'un exercice joué a donné : juste, faux, ou parti à la correction et pas encore tranché. */
export type ExerciseMark = "ok" | "ko" | "pending";

export type ExerciseBarProps = {
  /** Position en cours ; absent (fin de session, plus rien « en cours ») = aucun cran en contour épais. */
  index?: number;
  total: number;
  /** Un élément par exercice déjà joué : juste, faux ou en attente. Manquant = pas encore joué. */
  results?: ExerciseMark[];
  /**
   * Nombre d'exercices de fin qui sont des révisions (2 dans une session de chapitre, 0 en découverte
   * ou quand il n'y a rien à réviser). Ces crans-là sont mis à part dès le départ, pour que l'élève
   * sache tout de suite que la fin de la session ne porte plus sur le chapitre du jour.
   */
  revisionSlots?: number;
  className?: string;
};

export function ExerciseBar({ index = -1, total, results = [], revisionSlots = 0, className = "" }: ExerciseBarProps) {
  // Jamais plus de révisions que de crans : un total tronqué (palier gagné en session) garde ses révisions de fin.
  const revisions = Math.max(0, Math.min(Math.trunc(revisionSlots), total));
  const chapterSlots = total - revisions;

  return (
    <div className={`flex flex-1 flex-col gap-1 ${className}`}>
      <div className="flex items-center gap-1">
        {Array.from({ length: chapterSlots }).map((_, i) => (
          <Cran key={i} result={results[i]} current={i === index} />
        ))}
        {revisions ? (
          <>
            {/* L'écart sépare les révisions du groupe du chapitre : c'est lui qui se voit en premier. */}
            <span className="w-3 shrink-0" aria-hidden="true" />
            {Array.from({ length: revisions }).map((_, i) => (
              <Cran key={chapterSlots + i} result={results[chapterSlots + i]} current={chapterSlots + i === index} revision />
            ))}
          </>
        ) : null}
      </div>
      {revisions ? <span className="text-[#5c5a66] self-end text-[10px] leading-none font-extrabold tracking-wide uppercase">{t("Révisions", "Revision")}</span> : null}
    </div>
  );
}

/**
 * Un cran : juste (menthe), faux (encre pleine, croix pâle), en attente (lilas pointillé), pas encore
 * joué (blanc). Le faux est rempli d'encre — pas de rouge d'alerte — pour trancher d'un coup d'œil
 * avec le blanc vide du pas-encore-joué ; seul le remplissage et le poids du trait le distinguent.
 * Les révisions sont carrées.
 */
function Cran({ result, current, revision = false }: { result?: ExerciseMark; current: boolean; revision?: boolean }) {
  const shape = revision ? "rounded-[3px]" : "rounded-full";
  const base = `h-2.5 flex-1 overflow-hidden border-[#1a1a1f] ${shape}`;

  if (result === "ok") return <div className={`${base} border-2 bg-[#6ee7b7]`} />;
  if (result === "ko")
    return (
      <div className={`${base} border-2 bg-[#1a1a1f]`}>
        <svg viewBox="0 0 10 10" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <line x1="1" y1="1" x2="9" y2="9" stroke="#faf6ee" strokeWidth="3" strokeLinecap="round" />
          <line x1="9" y1="1" x2="1" y2="9" stroke="#faf6ee" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  // En attente de correction : lilas comme le verdict « Envoyé à la correction », avec les trois points de l'attente.
  if (result === "pending")
    return (
      <div className={`${base} border-2 bg-[#e9e4ff]`} title={t("En attente de correction", "Waiting for the grader")}>
        <svg viewBox="0 0 12 6" className="h-full w-full" aria-hidden="true">
          <circle cx="3" cy="3" r="1" fill="#1a1a1f" />
          <circle cx="6" cy="3" r="1" fill="#1a1a1f" />
          <circle cx="9" cy="3" r="1" fill="#1a1a1f" />
        </svg>
      </div>
    );
  return <div className={`${base} bg-white ${current ? "border-[3px]" : "border-2"}`} />;
}
