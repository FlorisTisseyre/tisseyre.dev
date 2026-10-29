/* Ported from tanpi (src/components/exercises/Feedback.tsx), read-only copy for the showroom demo. */
import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import { useState, type ReactNode } from "react";
import { Button } from "@/app/demos/tanpi/_tanpi/components/ui/Button";
import { Inline, RichText } from "@/app/demos/tanpi/_tanpi/components/ui/RichText";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "@/app/demos/tanpi/_tanpi/components/ui/icons";
import type { Verdict } from "@/app/demos/tanpi/_tanpi/lib/exercises/types";

export type FeedbackProps = {
  verdict: Verdict;
  explanation?: string;
  alsoUsedFor?: string;
  /** Réussi avec indice ou tuteur : ne compte pas pour le palier. */
  assisted: boolean;
  /** Graine stable pour le titre tiré au sort (l'index de l'exercice dans la session). */
  seed?: number;
  /** Croix devant le titre d'un verdict faux : coupée sur les figures, où le dessin montre déjà la bonne réponse. */
  cross?: boolean;
  /**
   * Verdict "pending" dont la correction IA est encore en vol côté serveur : bloque « Suivant » et
   * montre une attente, plutôt que le message « envoyé à la correction » figé. Passé `false` une fois
   * la réponse revenue, ou après le délai max (voir `CORRECTION_TIMEOUT_MS` dans SessionPlayer) : le
   * message devient honnête et « Suivant » se débloque.
   */
  waitingForCorrection?: boolean;
  onNext?: () => void;
  /** Cran "almost" : la question complémentaire à répondre avant de pouvoir trancher le morceau. */
  followUpQuestion?: string | null;
  /** Réponse envoyée à `answerFollowUp` (serveur) ; tranche le verdict en `correct` ou `incorrect`. */
  onAnswerFollowUp?: (answer: string) => void;
  /** Ce que l'élève a répondu à la question complémentaire, `null` s'il a renoncé : reste à l'écran une fois le cran tranché. */
  followUpAnswer?: string | null;
  /** Renoncer à la question complémentaire : ferme le cran en `incorrect`, sans appeler le correcteur. */
  onGiveUp?: () => void;
  /** Réponse (ou renoncement) partie au serveur, pas encore revenue : bloque la saisie. */
  followUpSubmitting?: boolean;
  /** Demo: sample answers to the follow-up question, each one with a recorded grading. */
  followUpSamples?: { id: string; text: string }[];
  /** Demo: why an answer typed by the visitor could not be graded here. */
  followUpNotice?: ReactNode;
  /** Demo: where the explanation comes from (recorded grader output). */
  provenance?: ReactNode;
};

/** Le contenu généré commence parfois par « Et aussi… » alors que le libellé l'affiche déjà. */
export function stripAlsoPrefix(text: string): string {
  const rest = text.replace(/^\s*et aussi\s*[…:.,-]*\s*/i, "");
  return rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : text;
}

/** Titres tirés au sort, jamais « faux » ni « raté » : le fond pédagogique reste bienveillant. */
export const correctTitles = () => [t("Bien joué", "Well done"), t("Exact", "Correct"), t("Nickel", "Spot on"), t("C'est ça", "That's it"), t("Bien vu", "Well spotted"), t("Oui !", "Yes!"), t("Parfait", "Perfect")];
export const assistedTitles = () => [t("Réussi, avec un coup de pouce", "Got it, with a little push"), t("Ça y est, avec l'indice", "There you go, with the hint"), t("Trouvé, avec un peu d'aide", "Found, with a bit of help")];
/** Cran "correct_with_gap" : le point est acquis, mais il manque un détail de rédaction — un titre qui le dit sans le présenter comme un sans-faute. */
export const gapTitles = () => [t("Le point est là, presque complet", "The point is yours, almost complete"), t("C'est acquis, un détail en moins", "Earned, one detail short"), t("Validé, à un détail près", "Validated, but for one detail")];
export const incorrectTitles = () => [t("Pas encore", "Not yet"), t("Pas tout à fait", "Not quite"), t("Presque", "Nearly"), t("Pas cette fois", "Not this time"), t("On y est presque", "Almost there"), t("Regarde encore", "Look again")];

/** Tirage stable : même graine (l'exercice) → même titre pendant tout l'affichage du verdict. */
function pickTitle(pool: string[], seed: number): string {
  return pool[((seed % pool.length) + pool.length) % pool.length];
}

const followUpInputClass = "control h-12 w-full bg-white px-4 text-base font-semibold outline-none focus:bg-[#e9e4ff] disabled:opacity-70";

export function Feedback({
  verdict,
  explanation,
  alsoUsedFor,
  assisted,
  seed = 0,
  cross = true,
  waitingForCorrection = false,
  onNext,
  followUpQuestion,
  onAnswerFollowUp,
  followUpAnswer,
  onGiveUp,
  followUpSubmitting = false,
  followUpSamples = [],
  followUpNotice,
  provenance,
}: FeedbackProps) {
  const [draft, setDraft] = useState("");
  const pending = verdict.status === "pending";
  const waiting = pending && waitingForCorrection;
  // "almost" n'est pas un verdict tranché : c'est une relance, la question complémentaire décide seule du morceau.
  const almost = verdict.status === "almost";
  const gap = verdict.status === "correct_with_gap";
  const ok = verdict.status === "correct" || gap;
  const tone = pending || almost ? "bg-[#e9e4ff]" : ok ? "bg-[#6ee7b7]" : "bg-white";
  const title = pending
    ? waiting
      ? t("Je relis ta réponse…", "Reading your answer…")
      : t("Toujours pas de retour", "Still no feedback")
    : almost
      ? t("Encore une précision", "One more detail")
      : gap
        ? pickTitle(gapTitles(), seed)
        : ok
          ? pickTitle(assisted ? assistedTitles() : correctTitles(), seed)
          : pickTitle(incorrectTitles(), seed);
  return (
    <div className={`card flex flex-col gap-3 p-5 ${tone}`} role="status" aria-live="polite">
      <div className="flex items-center gap-2 font-display text-xl">
        {pending || almost ? null : ok ? <CheckIcon size={22} /> : cross ? <CloseIcon size={22} /> : null}
        {title}
      </div>
      {pending ? (
        <p className="text-sm font-bold text-[#5c5a66]">
          {waiting ? t("Ta réponse est lue par le correcteur. Tu auras un retour détaillé dans quelques secondes.", "The grader is reading your answer. You'll get detailed feedback in a few seconds.") : t("La correction n'arrive pas, tu peux continuer.", "The feedback isn't coming, you can carry on.")}
        </p>
      ) : null}
      {/* Le cran tranché, la question et la réponse restent sous les yeux : le retour final ne se comprend pas sans elles. */}
      {!pending && !almost && followUpQuestion ? (
        <div className="rounded-[14px] border-2 border-[#1a1a1f] bg-white p-3 text-sm font-bold">
          <p className="text-[#5c5a66] text-xs font-extrabold">{t("Question complémentaire", "Follow-up question")}</p>
          <p>
            <Inline text={followUpQuestion} />
          </p>
          <p className="text-[#5c5a66]">{followUpAnswer ? `${t("Ta réponse :", "Your answer:")} ${followUpAnswer}` : t("Tu es passé sans répondre.", "You moved on without answering.")}</p>
        </div>
      ) : null}
      {explanation ? <RichText text={explanation} className="text-base leading-relaxed font-bold" /> : null}
      {explanation && provenance ? provenance : null}
      {ok && assisted ? (
        <p className="text-sm font-bold text-[#5c5a66]">{t("Cette réussite compte pour ta série, pas encore pour ton palier : il faut réussir sans indice.", "This counts for your streak, not yet for your level: you need to get it without help.")}</p>
      ) : null}
      {almost && followUpQuestion ? (
        <form
          className="flex flex-col gap-2 border-t-2 border-[#1a1a1f] pt-3"
          onSubmit={(e) => {
            e.preventDefault();
            const text = draft.trim();
            if (text && !followUpSubmitting) onAnswerFollowUp?.(text);
          }}
        >
          <p className="text-sm font-bold">
            <Inline text={followUpQuestion} />
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={followUpSubmitting}
              placeholder={t("Ta réponse", "Your answer")}
              aria-label={t("Ta réponse à la question complémentaire", "Your answer to the follow-up question")}
              className={`${followUpInputClass} sm:flex-1`}
            />
            <Button type="submit" variant="primary" disabled={!draft.trim() || followUpSubmitting}>
              {t("Répondre", "Answer")}
            </Button>
          </div>
          {followUpSamples.length ? (
            <div className="flex flex-wrap items-center gap-2" data-tour="followup-samples">
              <span className="text-[#5c5a66] text-xs font-extrabold">{t("Réponses d'exemple :", "Sample answers:")}</span>
              {followUpSamples.map((s) => (
                <button key={s.id} type="button" disabled={followUpSubmitting} onClick={() => setDraft(s.text)} className="rounded-full border-2 border-dashed border-[#1a1a1f] bg-white px-3 py-1 text-left text-xs font-bold pressable">
                  {s.text.length > 60 ? `${s.text.slice(0, 58)}…` : s.text}
                </button>
              ))}
            </div>
          ) : null}
          {followUpNotice}
          <button
            type="button"
            onClick={() => onGiveUp?.()}
            disabled={followUpSubmitting}
            className="text-[#5c5a66] self-start text-xs font-bold underline disabled:no-underline"
          >
            {t("Je ne sais pas", "I don't know")}
          </button>
        </form>
      ) : null}
      {alsoUsedFor ? (
        <p className="border-t-2 border-[#1a1a1f] pt-3 text-sm font-bold">
          <span className="font-extrabold">{t("Et aussi…", "Also…")}</span> <Inline text={stripAlsoPrefix(alsoUsedFor)} />
        </p>
      ) : null}
      {onNext && !almost ? (
        <Button variant="primary" onClick={onNext} className="self-end" icon={<ArrowRightIcon size={18} />} disabled={waiting}>
          {t("Suivant", "Next")}
        </Button>
      ) : null}
    </div>
  );
}
