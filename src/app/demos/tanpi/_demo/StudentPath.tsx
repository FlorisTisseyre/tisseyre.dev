"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/app/demos/tanpi/_tanpi/components/brand/Badge";
import { PalierMascot } from "@/app/demos/tanpi/_tanpi/components/brand/TanPi";
import type { ExerciseMark } from "@/app/demos/tanpi/_tanpi/components/exercises/ExerciseBar";
import { towardLine } from "@/app/demos/tanpi/_tanpi/components/student/badgeBits";
import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import { nextPalier, palierLabel, type Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import { applyAttempt, newBadge } from "@/app/demos/tanpi/_tanpi/lib/badges/rules";
import type { ChapterBadge } from "@/app/demos/tanpi/_tanpi/lib/badges/types";
import { isEarned, markFor, type VerdictStatus } from "@/app/demos/tanpi/_tanpi/lib/exercises/types";
import { listen } from "./bus";
import { classe, competenceTitle, exercises, graderFor, localChapters, localExercise, scenariosFor, type Scenario } from "./data";
import { DemoExercise, type GraderStage } from "./DemoExercise";
import type { Focus } from "./Inspector";
import { TutorSheet } from "./TutorSheet";

const REVISIONS = exercises.filter((e) => e.slot === "revision").length;

/** The chapter badge at the top of the session, as in tanpi's `SessionView` banner. */
function Banner({ badge, gained, pop, pieceTitle }: { badge: ChapterBadge; gained: Palier | null; pop: number; pieceTitle: string | null }) {
  const chapter = localChapters().find((c) => c.code === badge.chapterCode)!;
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!pop || !wrap.current) return;
    const el = wrap.current;
    el.classList.remove("badge-pop");
    void el.offsetWidth;
    el.classList.add("badge-pop");
  }, [pop]);
  const building = gained ?? nextPalier(badge.level) ?? badge.level;
  const fills = gained ? chapter.competences.map(() => 1) : chapter.competences.map((k) => (badge.fills[k.code] ?? 0) / 2);
  return (
    <div className="mx-auto flex w-full max-w-2xl items-center gap-4 px-4 pt-4 sm:px-5" data-tour="banner">
      <div ref={wrap} className="shrink-0">
        <Badge k={chapter.competences.length} level={building} fills={fills} chapterCode={chapter.code} theme={chapter.theme} size={76} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
          <span className="truncate text-base font-extrabold">{chapter.title}</span>
          <span className="shrink-0 text-xs font-bold text-[#5c5a66]">{gained ? t(`${palierLabel(gained)} gagné !`, `${palierLabel(gained)} earned!`) : towardLine(building, fills, chapter.competences.length)}</span>
        </div>
        {pieceTitle ? <span className="tp-rise text-xs font-bold text-[#5c5a66]">{t("+1 morceau", "+1 piece")} · {pieceTitle}</span> : null}
      </div>
    </div>
  );
}

/** tanpi's `PalierCelebration`, inside the demo frame instead of over the whole page. */
function Celebration({ palier, onContinue }: { palier: Palier; onContinue: () => void }) {
  const chapter = localChapters().find((c) => c.code === classe.visitor.chapterCode)!;
  const [complete, setComplete] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    button.current?.focus({ preventScroll: true });
    const id = window.setTimeout(() => setComplete(true), 350);
    return () => window.clearTimeout(id);
  }, []);
  const k = chapter.competences.length;
  const fills = Array.from({ length: k }, (_, i) => (complete || i < k - 1 ? 1 : 0.5));
  const next = nextPalier(palier);
  return (
    <div role="dialog" aria-modal="true" aria-label={t(`Badge ${palierLabel(palier)}`, `${palierLabel(palier)} badge`)} className="palier-overlay absolute inset-0 z-40 flex flex-col items-center justify-center gap-5 overflow-y-auto bg-[#faf6ee] px-4 py-8 text-center">
      <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
        <svg viewBox="-50 -50 100 100" width={340} height={340} className="palier-rays pointer-events-none absolute" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M0 0 L-3.4 -50 L3.4 -50 Z" transform={`rotate(${i * 30})`} fill={i % 2 ? "#e9e4ff" : "#ffd166"} />
          ))}
        </svg>
        <Badge k={k} level={palier} fills={fills} chapterCode={chapter.code} theme={chapter.theme} size={200} seal="spin" className="relative" />
      </div>
      <div className="palier-title flex flex-col items-center gap-2">
        <h2 className="font-display text-4xl leading-none">{t(`Badge ${palierLabel(palier)} !`, `${palierLabel(palier)} badge!`)}</h2>
        <p className="text-base font-bold">{chapter.title}</p>
      </div>
      <div className="palier-foot flex flex-col items-center gap-4">
        <PalierMascot level={palier} size={64} />
        <p className="text-sm font-bold">{next ? t(`On continue la session, vers ${palierLabel(next)}.`, `On with the session, towards ${palierLabel(next)}.`) : ""}</p>
        <button ref={button} type="button" onClick={onContinue} className="control font-display inline-flex h-14 items-center justify-center bg-[#ffd166] px-10 text-lg text-[#1a1a1f] pressable">
          {t("Continuer", "Continue")}
        </button>
      </div>
    </div>
  );
}

function SessionEnd({ results, gained, onRestart, onTeacher }: { results: ExerciseMark[]; gained: Palier | null; onRestart: () => void; onTeacher: () => void }) {
  const ok = results.filter((r) => r === "ok").length;
  return (
    <div className="tp-rise mx-auto flex w-full max-w-2xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-5">
      <PalierMascot level={gained ?? "novice"} size={80} />
      <h2 className="font-display text-3xl leading-none">{t("Session terminée", "Session complete")}</h2>
      <p className="text-base font-bold">
        {t(`${ok} réussis sur ${results.length}.`, `${ok} of ${results.length} correct.`)} {gained ? t(`Badge ${palierLabel(gained)} gagné en route.`, `${palierLabel(gained)} badge earned on the way.`) : ""}
      </p>
      <p className="max-w-md text-sm font-bold text-[#5c5a66]">{t("Se tromper ne coûte rien. Sans révision, un badge redescend d'un palier — jamais sous Novice.", "Getting it wrong costs nothing. Without review, a badge drops one level — never below Novice.")}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onTeacher} className="control font-display inline-flex h-12 items-center bg-[#6b4eff] px-5 text-white pressable">
          {t("Voir le côté professeure →", "See the teacher's side →")}
        </button>
        <button type="button" onClick={onRestart} className="control font-display inline-flex h-12 items-center bg-white px-5 pressable">
          {t("Recommencer", "Start again")}
        </button>
      </div>
    </div>
  );
}

const startBadge = (): ChapterBadge => ({ ...newBadge(classe.visitor.chapterCode), level: classe.visitor.level, peakLevel: classe.visitor.level, seenLevel: classe.visitor.level, fills: { ...classe.visitor.fills } });

/** The student's side: one shortened session of tanpi, on the Pythagoras chapter, with two revisions. */
export function StudentPath({ onFocus, onTeacher }: { onFocus: (f: Focus) => void; onTeacher: () => void }) {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [results, setResults] = useState<ExerciseMark[]>([]);
  const [badge, setBadge] = useState<ChapterBadge>(startBadge);
  const [pop, setPop] = useState(0);
  const [pieceTitle, setPieceTitle] = useState<string | null>(null);
  const [gained, setGained] = useState<Palier | null>(null);
  const [celebrate, setCelebrate] = useState<Palier | null>(null);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorAsked, setTutorAsked] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  const done = index >= exercises.length;
  const def = exercises[Math.min(index, exercises.length - 1)];
  const exercise = localExercise(def);
  const scenarios = scenariosFor(def.key);
  const grader = graderFor(def.key);
  const chapterCodes = localChapters().find((c) => c.code === classe.visitor.chapterCode)!.competences.map((k) => k.code);

  const goto = (i: number) => {
    setTutorOpen(false);
    setTutorAsked(false);
    setPieceTitle(null);
    setIndex(i);
    if (i < exercises.length) onFocus({ type: "exercise", def: exercises[i] });
    else onFocus({ type: "done" });
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const gotoRef = useRef(goto);
  useEffect(() => {
    gotoRef.current = goto;
  });
  useEffect(
    () =>
      listen((c) => {
        if (c.type === "student:goto") gotoRef.current(c.index);
        if (c.type === "tutor:open") setTutorOpen(true);
        if (c.type === "tutor:close") setTutorOpen(false);
      }),
    [],
  );

  const settle = (status: VerdictStatus, assisted: boolean) => {
    setResults((r) => {
      const next = [...r];
      next[index] = markFor(status);
      return next;
    });
    const code = def.exercise.competence;
    const r = applyAttempt(badge, { competenceCode: code, level: def.exercise.level, kind: def.exercise.kind, correct: isEarned(status), hintUsed: assisted, tutorUsed: assisted, slot: def.slot }, classe.today, chapterCodes);
    setBadge(r.badge);
    if (r.earnedPiece) {
      setPop((p) => p + 1);
      setPieceTitle(competenceTitle(code));
    }
    if (r.levelGained) {
      setGained(r.levelGained);
      setCelebrate(r.levelGained);
    }
    if (r.earnedPiece || isEarned(status)) onFocus({ type: "badge", def, gained: Boolean(r.levelGained) });
  };

  const mark = (m: ExerciseMark) =>
    setResults((r) => {
      const next = [...r];
      next[index] = m;
      return next;
    });

  const restart = () => {
    setResults([]);
    setBadge(startBadge());
    setGained(null);
    setRun((n) => n + 1);
    goto(0);
  };

  return (
    <div className="relative h-full">
      <div ref={scroller} data-scroll className="h-full overflow-y-auto overscroll-contain">
      <Banner badge={badge} gained={gained} pop={pop} pieceTitle={pieceTitle} />
      {done ? (
        <SessionEnd results={results} gained={gained} onRestart={restart} onTeacher={onTeacher} />
      ) : (
        <>
          {def.slot === "revision" ? (
            <div className="mx-auto max-w-2xl px-4 pt-4 sm:px-5">
              {exercises[index - 1]?.slot !== "revision" ? (
                <p className="rounded-[14px] border-2 border-[#1a1a1f] bg-[#e9e4ff] p-3 text-center text-sm font-extrabold">
                  {gained ? t(`${palierLabel(gained)} gagné ! Deux révisions pour finir.`, `${palierLabel(gained)} earned! Two revisions to finish.`) : t("Révisions : deux exercices pour faire vivre tes badges", "Revision: two exercises to keep your badges alive")}
                </p>
              ) : (
                <p className="text-center text-xs font-extrabold text-[#5c5a66]">{t("Révision", "Revision")}</p>
              )}
            </div>
          ) : null}
          <DemoExercise
            key={`${run}-${def.key}`}
            exercise={exercise}
            index={index}
            total={exercises.length}
            results={results}
            revisionSlots={REVISIONS}
            grader={grader}
            tutorAsked={tutorAsked}
            onSettled={settle}
            onMark={mark}
            onGrader={(stage: GraderStage | null) => (stage ? onFocus({ type: "grader", def, stage }) : onFocus({ type: "exercise", def }))}
            onNext={() => goto(index + 1)}
            onTutor={() => {
              setTutorOpen(true);
              onFocus({ type: "tutor", def, scenario: null });
            }}
            onClose={restart}
          />
        </>
      )}
      </div>
      {celebrate ? <Celebration palier={celebrate} onContinue={() => setCelebrate(null)} /> : null}
      {tutorOpen && !done ? (
        <TutorSheet
          key={`${run}-${def.key}-tutor`}
          scenarios={scenarios}
          onClose={() => {
            setTutorOpen(false);
            onFocus({ type: "exercise", def });
          }}
          onAsk={() => setTutorAsked(true)}
          onScenario={(s: Scenario | null) => onFocus({ type: "tutor", def, scenario: s })}
        />
      ) : null}
    </div>
  );
}
