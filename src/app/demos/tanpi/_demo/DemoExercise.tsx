"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ExerciseBar, type ExerciseMark } from "@/app/demos/tanpi/_tanpi/components/exercises/ExerciseBar";
import { Feedback } from "@/app/demos/tanpi/_tanpi/components/exercises/Feedback";
import { FindErrorForm, NumericForm, OpenForm, QcmForm, TrueFalseForm } from "@/app/demos/tanpi/_tanpi/components/exercises/forms";
import { Button } from "@/app/demos/tanpi/_tanpi/components/ui/Button";
import { Chip } from "@/app/demos/tanpi/_tanpi/components/ui/Chip";
import { BulbIcon, ChatIcon, CloseIcon } from "@/app/demos/tanpi/_tanpi/components/ui/icons";
import { RichText } from "@/app/demos/tanpi/_tanpi/components/ui/RichText";
import { getLang, t, tr } from "@/app/demos/tanpi/_tanpi/i18n";
import { palierFromLevel, palierLabel } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import { blocker } from "@/app/demos/tanpi/_tanpi/lib/exercises/answered";
import { check } from "@/app/demos/tanpi/_tanpi/lib/exercises/check";
import type { Answer, Exercise, Verdict, VerdictStatus } from "@/app/demos/tanpi/_tanpi/lib/exercises/types";
import type { GraderOutput } from "./data";
import { listen } from "./bus";
import { Provenance } from "./Provenance";
import { revealInScrollArea } from "./scroll";

/** tanpi's "Valider" nudges (`src/lib/exercises/answered.ts`), in English. */
const BLOCKER_EN: Record<string, string> = {
  "Choisis une réponse avant de valider.": "Pick an answer before checking.",
  "Écris ta réponse avant de valider.": "Write your answer before checking.",
  "Choisis Vrai ou Faux avant de valider.": "Pick True or False before checking.",
  "Justifie ta réponse avant de valider : ici, c'est elle qui compte.": "Justify your answer before checking: here, that's what counts.",
  "Touche la ligne qui contient l'erreur avant de valider.": "Tap the line with the mistake before checking.",
  "Explique ce qui cloche avant de valider : ici, c'est ton explication qui compte.": "Explain what's wrong before checking: here, your explanation is what counts.",
  "Rédige ta réponse avant de valider.": "Write your answer before checking.",
};

export function initialAnswer(exercise: Exercise): Answer {
  switch (exercise.kind) {
    case "qcm":
      return { kind: "qcm", choiceId: "" };
    case "true-false":
      return { kind: "true-false", value: null, justification: "" };
    case "find-error":
      return { kind: "find-error", lineId: null, why: "" };
    case "open":
      return { kind: "open", text: "" };
    default:
      return { kind: "numeric", value: null };
  }
}

const textOf = (a: Answer) => (a.kind === "true-false" ? a.justification : a.kind === "find-error" ? a.why : a.kind === "open" ? a.text : "");
const norm = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();

/** The recorded grading for this answer, if the visitor sent one of the calibration copies. */
function recordedFor(outputs: GraderOutput[], a: Answer): GraderOutput | null {
  const text = norm(textOf(a));
  const choice = a.kind === "true-false" ? a.value : a.kind === "find-error" ? a.lineId : null;
  return outputs.find((g) => (norm(g.copy.fr) === text || norm(g.copy.en) === text) && (g.choice === null || g.choice === choice)) ?? null;
}

export type GraderStage = { output: GraderOutput; stage: "pending" | "verdict" | "followup"; followUpCorrect?: boolean };

type Resolved = { verdict: Verdict; feedback?: string; original?: string; question?: string | null; followUpAnswer?: string | null; at?: string; kind?: "grader" | "followup" };

export type DemoExerciseProps = {
  exercise: Exercise;
  index: number;
  total: number;
  results: ExerciseMark[];
  revisionSlots: number;
  grader: GraderOutput[];
  tutorAsked: boolean;
  /** A final verdict: correct, gap, incorrect (never pending or almost). */
  onSettled: (status: VerdictStatus, assisted: boolean) => void;
  /** A verdict that is not final yet, for the session bar. */
  onMark: (mark: ExerciseMark) => void;
  onGrader: (stage: GraderStage | null) => void;
  onNext: () => void;
  onTutor: () => void;
  onClose: () => void;
  header?: ReactNode;
};

/** tanpi's exercise frame (`src/components/exercises/ExerciseFrame.tsx`), with the grader replayed from recordings. */
export function DemoExercise({ exercise, index, total, results, revisionSlots, grader, tutorAsked, onSettled, onMark, onGrader, onNext, onTutor, onClose, header }: DemoExerciseProps) {
  const [answer, setAnswer] = useState<Answer>(() => initialAnswer(exercise));
  const [confidence, setConfidence] = useState<"yes" | "meh" | null>(null);
  const [hintShown, setHintShown] = useState(false);
  const [local, setLocal] = useState<Verdict | null>(null);
  const [resolved, setResolved] = useState<Resolved | null>(null);
  const [waiting, setWaiting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [nudged, setNudged] = useState(false);
  const [ownAnswer, setOwnAnswer] = useState(false);
  const [ownFollowUp, setOwnFollowUp] = useState(false);
  const [flag, setFlag] = useState(false);
  const [output, setOutput] = useState<GraderOutput | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const verdict = resolved?.verdict ?? local;
  const revealed = verdict !== null;
  const assisted = hintShown || tutorAsked;
  const blocked = blocker(exercise, answer);
  const english = getLang() === "en";
  const graded = grader.length > 0;

  const validate = (a: Answer = answer) => {
    const blocked = blocker(exercise, a);
    if (blocked) {
      setNudged(true);
      const field = blocked.field === "justification" ? root.current?.querySelector<HTMLElement>("[data-justification]") : null;
      if (field) {
        revealInScrollArea(field);
        field.focus({ preventScroll: true });
        field.classList.remove("field-nudge");
        void field.offsetWidth;
        field.classList.add("field-nudge");
      }
      return;
    }
    const v = check(exercise, a);
    if (v.status !== "pending") {
      setLocal(v);
      onSettled(v.status, assisted);
      return;
    }
    // A written answer goes to the grader: replayed only for the calibration copies it was recorded on.
    const out = recordedFor(grader, a);
    if (!out) {
      setOwnAnswer(true);
      return;
    }
    setOwnAnswer(false);
    setOutput(out);
    setLocal({ status: "pending" });
    setWaiting(true);
    onMark("pending");
    onGrader({ output: out, stage: "pending" });
    later(() => {
      setWaiting(false);
      setResolved({ verdict: { status: out.verdict }, feedback: tr(out.feedback), original: out.feedback.fr, question: out.question ? tr(out.question) : null, at: out.recordedAt, kind: "grader" });
      onGrader({ output: out, stage: out.verdict === "almost" ? "followup" : "verdict" });
      if (out.verdict === "almost") onMark("pending");
      else onSettled(out.verdict, assisted);
    }, 1700);
  };

  const current = output;

  const answerFollowUp = (text: string) => {
    const out = current;
    const fu = out?.followUps.find((f) => norm(f.answer.fr) === norm(text) || norm(f.answer.en) === norm(text));
    if (!out || !fu) {
      setOwnFollowUp(true);
      return;
    }
    setOwnFollowUp(false);
    setSubmitting(true);
    later(() => {
      setSubmitting(false);
      const status: VerdictStatus = fu.correct ? "correct" : "incorrect";
      setResolved((prev) => (prev ? { ...prev, verdict: { status }, feedback: tr(fu.feedback), original: fu.feedback.fr, followUpAnswer: text, at: fu.recordedAt, kind: "followup" } : prev));
      onGrader({ output: out, stage: "verdict", followUpCorrect: fu.correct });
      onSettled(status, assisted);
    }, 1300);
  };

  const giveUp = () => {
    setResolved((prev) => (prev ? { ...prev, verdict: { status: "incorrect" }, followUpAnswer: null } : prev));
    onSettled("incorrect", assisted);
  };

  const shown = resolved?.feedback ? { ...exercise, explanation: resolved.feedback } : exercise;
  const common = { revealed, details: verdict?.details };
  const form =
    shown.kind === "qcm" && answer.kind === "qcm" ? (
      <QcmForm exercise={shown} value={answer} onChange={setAnswer} {...common} />
    ) : shown.kind === "numeric" && answer.kind === "numeric" ? (
      <NumericForm exercise={shown} value={answer} onChange={setAnswer} {...common} />
    ) : shown.kind === "true-false" && answer.kind === "true-false" ? (
      <TrueFalseForm exercise={shown} value={answer} onChange={setAnswer} {...common} />
    ) : shown.kind === "find-error" && answer.kind === "find-error" ? (
      <FindErrorForm exercise={shown} value={answer} onChange={setAnswer} {...common} />
    ) : shown.kind === "open" && answer.kind === "open" ? (
      <OpenForm exercise={shown} value={answer} onChange={setAnswer} {...common} />
    ) : null;

  const sampleAnswer = (g: GraderOutput): Answer => {
    const text = tr(g.copy);
    if (answer.kind === "true-false") return { ...answer, value: g.choice as boolean, justification: text };
    if (answer.kind === "find-error") return { ...answer, lineId: g.choice as string, why: text };
    return { kind: "open", text };
  };
  const pickSample = (g: GraderOutput) => {
    setOwnAnswer(false);
    setNudged(false);
    setAnswer(sampleAnswer(g));
  };

  // The guided tour sends a sample answer on the visitor's behalf.
  const submitRef = useRef<(id: string) => void>(() => {});
  useEffect(() => {
    submitRef.current = (id: string) => {
      const g = grader.find((x) => x.id === id);
      if (!g || revealed) return;
      const a = sampleAnswer(g);
      setAnswer(a);
      validate(a);
    };
  });
  useEffect(() => listen((c) => (c.type === "grader:submit" ? submitRef.current(c.id) : undefined)), []);

  return (
    <div ref={root} className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 pt-4 pb-10 sm:px-5">
      {header}
      <div className="flex items-center gap-3">
        <button type="button" aria-label={t("Quitter", "Quit")} onClick={onClose} className="flex size-11 shrink-0 items-center justify-center rounded-full pressable">
          <CloseIcon size={22} />
        </button>
        <ExerciseBar index={index} total={total} results={results} revisionSlots={revisionSlots} />
        <span className="text-sm font-extrabold text-[#5c5a66]">
          {index + 1}/{total}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Chip tone="sun" wrap className="max-w-full">
          {exercise.competence} · {palierLabel(palierFromLevel(exercise.level))}
        </Chip>
        {exercise.context ? (
          <Chip tone="muted" wrap className="max-w-full">
            {exercise.context}
          </Chip>
        ) : null}
      </div>

      <div data-tour="exercise">{form}</div>

      {graded && !revealed ? (
        <div className="flex flex-col gap-2 rounded-[14px] border-2 border-dashed border-[#1a1a1f] bg-white/60 p-3" data-tour="samples">
          <p className="text-xs font-extrabold text-[#5c5a66]">
            {t(
              "Ou envoie une copie d'exemple : le correcteur a été enregistré sur chacune (copies écrites pour son étalonnage).",
              "Or send a sample answer: the grader was recorded on each one (answers written to calibrate it).",
            )}
          </p>
          <div className="flex flex-col gap-1.5">
            {grader.map((g, i) => {
              const text = tr(g.copy);
              const on = norm(textOf(answer)) === norm(text);
              return (
                <button key={g.id} type="button" onClick={() => pickSample(g)} aria-pressed={on} className={`flex items-start gap-2 rounded-[12px] border-2 border-[#1a1a1f] px-3 py-2 text-left text-sm font-bold pressable ${on ? "bg-[#e9e4ff] shadow-[2px_2px_0_#1a1a1f]" : "bg-white"}`}>
                  <span className="font-display shrink-0 text-[#5c5a66]">{String.fromCharCode(65 + i)}</span>
                  <span className="min-w-0">
                    {exercise.kind === "true-false" ? <span className="font-extrabold">{g.choice ? t("Vrai", "True") : t("Faux", "False")} · </span> : exercise.kind === "find-error" ? <span className="font-extrabold">{t("Ligne", "Line")} {String(g.choice).replace("l", "")} · </span> : null}
                    {text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {ownAnswer && !revealed ? (
        <p role="status" className="tp-rise rounded-[14px] border-2 border-[#1a1a1f] bg-[#e9e4ff] p-3 text-sm font-bold">
          {t(
            "Dans tanpi, ta réponse partirait maintenant au correcteur. Cette démo statique ne fait que rejouer des sorties enregistrées : choisis une des copies d'exemple ci-dessus.",
            "In tanpi, your answer would now go to the grader. This static demo only replays recorded outputs: pick one of the sample answers above.",
          )}
        </p>
      ) : null}

      {!revealed ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border-2 border-[#1a1a1f] bg-[#f3efe6] p-3.5">
          <span className="text-sm font-extrabold">{t("Tu penses réussir ?", "Think you'll get it?")}</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setConfidence("yes")} className="pressable">
              <Chip tap tone={confidence === "yes" ? "mint" : "neutral"} selected={confidence === "yes"}>
                {t("Oui", "Yes")}
              </Chip>
            </button>
            <button type="button" onClick={() => setConfidence("meh")} className="pressable">
              <Chip tap tone={confidence === "meh" ? "sun" : "neutral"} selected={confidence === "meh"}>
                {t("Bof", "Not sure")}
              </Chip>
            </button>
          </div>
        </div>
      ) : null}

      {hintShown && exercise.hint ? (
        <div className="flex items-start gap-3 rounded-[14px] border-2 border-[#1a1a1f] bg-[#ffd166] p-4 text-sm font-bold">
          <BulbIcon size={20} className="mt-0.5 shrink-0" />
          <RichText text={exercise.hint} />
        </div>
      ) : null}

      {!revealed ? (
        <div className="flex gap-3">
          {exercise.hint ? (
            <Button variant="secondary" className="flex-1" icon={<BulbIcon size={18} />} onClick={() => setHintShown(true)} disabled={hintShown}>
              {t("Un indice", "A hint")}
            </Button>
          ) : null}
          <Button variant="primary" className="flex-1" onClick={() => validate()} aria-disabled={blocked !== null} data-tour="validate">
            {t("Valider", "Check")}
          </Button>
        </div>
      ) : (
        <div data-tour="feedback">
          <Feedback
            verdict={verdict}
            explanation={shown.explanation}
            alsoUsedFor={exercise.alsoUsedFor}
            assisted={assisted}
            seed={index}
            cross
            waitingForCorrection={waiting}
            onNext={onNext}
            followUpQuestion={resolved?.question}
            onAnswerFollowUp={answerFollowUp}
            followUpAnswer={resolved?.followUpAnswer}
            onGiveUp={giveUp}
            followUpSubmitting={submitting}
            followUpSamples={current?.followUps.map((f, i) => ({ id: String(i), text: tr(f.answer) })) ?? []}
            followUpNotice={
              ownFollowUp ? (
                <p role="status" className="text-xs font-bold text-[#5c5a66]">
                  {t("Cette démo ne rejoue que les réponses d'exemple : la tienne irait au correcteur dans tanpi.", "This demo only replays the sample answers: yours would go to the grader in tanpi.")}
                </p>
              ) : null
            }
            provenance={resolved?.original && resolved.at ? <Provenance kind={resolved.kind === "followup" ? "followup" : "grader"} at={resolved.at} original={resolved.original} /> : null}
          />
        </div>
      )}

      {!revealed ? (
        <p role="status" className="text-sm font-extrabold empty:hidden">
          {nudged && blocked ? (english ? (BLOCKER_EN[blocked.message] ?? blocked.message) : blocked.message) : null}
        </p>
      ) : null}

      {!revealed ? (
        <button type="button" onClick={onTutor} className="flex items-center gap-3 rounded-[14px] border-2 border-[#1a1a1f] bg-[#e9e4ff] p-3.5 text-left pressable" data-tour="stuck">
          <ChatIcon size={22} className="shrink-0" />
          <span className="flex flex-col">
            <span className="text-sm font-extrabold">{t("Je bloque", "I'm stuck")}</span>
            <span className="text-xs font-bold text-[#5c5a66]">{t("Le tuteur te pose des questions, il ne donne pas la réponse.", "The tutor asks you questions, it doesn't give you the answer.")}</span>
          </span>
        </button>
      ) : null}

      <button type="button" onClick={() => setFlag((f) => !f)} className="min-h-11 self-center text-xs font-bold text-[#5c5a66] underline">
        {t("Un problème avec cet exercice ? Le signaler", "Something wrong with this exercise? Report it")}
      </button>
      {flag ? (
        <p className="tp-rise -mt-3 self-center text-center text-xs font-bold text-[#5c5a66]">
          {t("Dans tanpi, trois signalements d'élèves retirent un exercice de la rotation.", "In tanpi, three student reports pull an exercise out of rotation.")}
        </p>
      ) : null}
    </div>
  );
}
