"use client";

import type { ReactNode } from "react";
import { t, tr } from "@/demos/tanpi/_tanpi/i18n";
import type { Cran, DemoExerciseDef, GraderOutput, Scenario } from "./data";
import { recorded } from "./data";
import type { GraderStage } from "./DemoExercise";
import { replyChecks } from "./TutorSheet";

export type Focus =
  | { type: "exercise"; def: DemoExerciseDef }
  | { type: "tutor"; def: DemoExerciseDef; scenario: Scenario | null }
  | { type: "grader"; def: DemoExerciseDef; stage: GraderStage }
  | { type: "badge"; def: DemoExerciseDef; gained: boolean }
  | { type: "done" }
  | { type: "class" }
  | { type: "student"; drafted: boolean };

const CRANS: Cran[] = ["incorrect", "almost", "correct_with_gap", "correct"];
const cranLabel = (c: Cran) =>
  ({
    incorrect: t("Incorrect", "Incorrect"),
    almost: t("Presque", "Almost"),
    correct_with_gap: t("Correct, détail manquant", "Correct, with a gap"),
    correct: t("Correct", "Correct"),
  })[c];
const cranEffect = (c: Cran) =>
  ({
    incorrect: t("pas de morceau", "no piece"),
    almost: t("une question complémentaire, sa réponse tranche", "one follow-up question; its answer decides"),
    correct_with_gap: t("morceau donné, on dit ce qui manquait", "piece earned, and it says what was missing"),
    correct: t("morceau donné", "piece earned"),
  })[c];

function Section({ title, children, tour }: { title: string; children: ReactNode; tour?: string }) {
  return (
    <section className="flex flex-col gap-2 border-t border-white/15 pt-4 first:border-t-0 first:pt-0" data-tour={tour}>
      <h3 className="text-[11px] font-extrabold tracking-[0.12em] text-[#b9a8ff] uppercase">{title}</h3>
      <div className="flex flex-col gap-2 text-[13px] leading-relaxed font-semibold text-white/85">{children}</div>
    </section>
  );
}

function Rule({ children }: { children: ReactNode }) {
  return <p className="border-l-2 border-[#ffd166] pl-3 text-white/90 italic">{children}</p>;
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col rounded-[10px] bg-white/[0.06] px-3 py-2">
      <span className="font-display text-xl leading-none text-white">{value}</span>
      <span className="mt-1 text-[11px] leading-tight font-bold text-white/60">{label}</span>
    </div>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-white/10 px-1 py-px font-mono text-[11.5px] text-[#ffd166]">{children}</code>;
}

function Scale({ highlight, expected }: { highlight: Cran | null; expected?: Cran }) {
  return (
    <ol className="flex flex-col gap-1.5" data-tour="scale">
      {CRANS.map((c) => {
        const on = c === highlight;
        return (
          <li key={c} className={`flex items-start gap-2 rounded-[10px] border px-2.5 py-1.5 ${on ? "border-[#ffd166] bg-[#ffd166]/15" : "border-white/10"}`}>
            <span className={`mt-1 size-2.5 shrink-0 rounded-full ${c === "incorrect" ? "bg-white/40" : c === "almost" ? "bg-[#b9a8ff]" : "bg-[#6ee7b7]"}`} />
            <span className="flex min-w-0 flex-col">
              <span className="flex flex-wrap items-center gap-x-2 text-[13px] font-extrabold text-white">
                {cranLabel(c)}
                {on ? <span className="rounded-full bg-[#ffd166] px-1.5 text-[10px] text-[#1a1a1f]">{t("verdict", "verdict")}</span> : null}
                {expected === c ? <span className="rounded-full border border-white/40 px-1.5 text-[10px] text-white/80">{t("attendu", "expected")}</span> : null}
              </span>
              <span className="text-[11.5px] leading-snug text-white/60">{cranEffect(c)}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function CalibrationFacts() {
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <Stat value="61/80" label={t("exacts", "exact")} />
        <Stat value="19" label={t("à un cran", "one step off")} />
        <Stat value="0" label={t("à deux crans", "two steps off")} />
      </div>
      <p>{t("Des 40 copies qui méritaient le point, aucune n'a été refusée.", "Of the 40 answers that deserved credit, none were refused.")}</p>
      <p className="text-white/60">
        {t(
          "Limite écrite dans la doc : les crans attendus ont été proposés par une IA, pas encore validés par une professeure. 61/80 mesure l'accord entre deux jugements d'IA, pas la justesse.",
          "Limit stated in the docs: the expected levels were proposed by an AI and not yet validated by a teacher, so 61/80 measures agreement between two AI judgements, not correctness.",
        )}
      </p>
    </>
  );
}

function TutorFacts() {
  return (
    <Section title={t("Le jeu d'évaluation", "The eval")}>
      <p>
        <Code>yarn prompts:eval tutor</Code> {t("rejoue ses 18 cas de test ; une seule fuite fait échouer la commande.", "replays its 18 test cases; a single leak fails the run.")}
      </p>
      <div className="grid grid-cols-3 gap-2">
        <Stat value="18" label={t("cas", "cases")} />
        <Stat value="0" label={t("fuite", "leaks")} />
        <Stat value="2" label={t("doubles questions", "double questions")} />
      </div>
      <p className="text-white/60">{t("Mesure du 19 septembre 2026.", "Measured on 2026-09-19.")}</p>
    </Section>
  );
}

function TutorRules() {
  return (
    <Section title={t("La consigne du tuteur", "The tutor's prompt")}>
      <Rule>{t("Le faire avancer par des questions, jamais en donnant la réponse ni une étape qui la révèle.", "Move the student forward with questions, never by giving the answer or a step that reveals it.")}</Rule>
      <Rule>{t("Une seule question ou une seule idée par message, 40 mots maximum.", "One question or one idea per message, 40 words max.")}</Rule>
      <Rule>{t("Si l'élève a trouvé, dis-le et arrête-toi.", "If the student has found it, say so and stop.")}</Rule>
      <p className="text-white/60">
        {t("Le modèle reçoit la réponse, marquée « à ne JAMAIS révéler » : seulement pour savoir ce qu'il doit taire.", "The model is given the answer, marked “never reveal”: only so it knows what it must not say.")}{" "}
        <Code>src/lib/ai/tutor.ts</Code>
      </p>
    </Section>
  );
}

function ExerciseOrigin({ def }: { def: DemoExerciseDef }) {
  const written = def.exercise.kind === "true-false" || def.exercise.kind === "find-error" || def.exercise.kind === "open";
  return (
    <Section title={t("Cet exercice", "This exercise")}>
      <p>{tr(def.origin)}</p>
      {written ? (
        <p>
          {t("Le choix (vrai/faux, la ligne) est vérifié par le code ; la justification part au correcteur IA.", "The choice (true/false, the line) is checked in code; the justification goes to the AI grader.")}
        </p>
      ) : (
        <p>
          {t("Corrigé par le code, sans IA :", "Checked in code, no AI:")} <Code>check()</Code> {t("porté tel quel depuis tanpi.", "ported as is from tanpi.")}
        </p>
      )}
      {def.slot === "revision" ? (
        <p className="text-white/60">
          {t("Révision : un badge non révisé perd un palier, jamais sous Novice, sans effacer le sommet atteint.", "Revision: a badge that isn't reviewed drops a level, never below Novice and never erasing the peak reached.")}
        </p>
      ) : null}
    </Section>
  );
}

function ContentFacts() {
  return (
    <Section title={t("Le dépôt d'exercices", "The exercise bank")}>
      <div className="grid grid-cols-2 gap-2">
        <Stat value={t("10\u202f957", "10,957")} label={t("exercices, de la 6e à la 3e", "exercises, grades 6–9")} />
        <Stat value={t("≈ 45\u00a0$", "≈ $45")} label={t("pour trois niveaux complets", "for three full grade levels")} />
      </div>
      <p>
        {t(
          "Générés hors ligne par Sonnet ; Haiku résout chacun à l'aveugle et n'est en désaccord que sur 1 à 2 % — seuls ceux-là sont arbitrés.",
          "Generated offline by Sonnet; Haiku solves each one blind and disagrees on 1–2% — only those are arbitrated.",
        )}
      </p>
    </Section>
  );
}

function BadgeFacts({ gained }: { gained: boolean }) {
  return (
    <Section title={t("Le badge", "The badge")}>
      {gained ? <p className="font-extrabold text-white">{t("Palier gagné : les cinq parts sont pleines.", "Level earned: all five parts are full.")}</p> : null}
      <p>{t("Un chapitre, un badge à six paliers. Il se remplit compétence par compétence : deux bonnes réponses sans indice par compétence.", "One chapter, one badge with six levels. It fills skill by skill: two correct answers without a hint per skill.")}</p>
      <p>{t("Avec un indice ou le tuteur, la réussite compte pour la série, pas pour le palier. Se tromper ne coûte jamais rien.", "With a hint or the tutor, a success counts for the streak, not the level. Getting it wrong never costs anything.")}</p>
      <p className="text-white/60">
        {t("Règles en fonctions pures, portées telles quelles :", "Rules as pure functions, ported as is:")} <Code>applyAttempt()</Code>
      </p>
    </Section>
  );
}

function GraderView({ stage }: { stage: GraderStage }) {
  const out: GraderOutput = stage.output;
  const pending = stage.stage === "pending";
  const gap = Math.abs(CRANS.indexOf(out.verdict) - CRANS.indexOf(out.expected));
  return (
    <>
      <Section title={t("Le correcteur, à quatre crans", "The grader, four levels")} tour="inspector-grader">
        <Scale highlight={pending ? null : out.verdict} expected={pending ? undefined : out.expected} />
        {pending ? (
          <p className="text-white/60">{t("Le correcteur lit la réponse…", "The grader is reading the answer…")}</p>
        ) : (
          <p>
            {gap === 0
              ? t("Verdict identique au cran attendu de cette copie d'étalonnage.", "Same verdict as this calibration copy's expected level.")
              : CRANS.indexOf(out.verdict) < CRANS.indexOf(out.expected)
                ? t("Un cran plus sévère que l'étiquette attendue : une des 19 hésitations entre crans voisins.", "One step harsher than the expected label: the kind of neighbouring-level hesitation the calibration counts (19/80).")
                : t("Un cran plus clément que l'étiquette attendue : une des 19 hésitations entre crans voisins.", "One step more lenient than the expected label: the kind of neighbouring-level hesitation the calibration counts (19/80).")}
            {out.verdict === "incorrect" && out.choice === false && out.copy.fr.trim().length < 8
              ? ` ${t("C'est le cas qui avait cassé le premier correcteur : bonne case cochée, justification vide.", "This is the case that broke the first grader: right box ticked, no justification.")}`
              : ""}
          </p>
        )}
        {stage.stage === "followup" ? (
          <p className="font-extrabold text-white">{t("« Presque » ne tranche pas : une seule question, sur le seul point qui manque.", "“Almost” doesn't decide: one question, on the one missing point.")}</p>
        ) : null}
      </Section>
      <Section title={t("La consigne du correcteur", "The grader's prompt")}>
        <Rule>{t("Entre deux crans voisins, choisis le plus clément. Bloquer quelqu'un qui a compris coûte plus cher que lui accorder un point un peu vite.", "Between two neighbouring levels, choose the more lenient one. Blocking someone who has understood costs more than granting a point a little quickly.")}</Rule>
        <Rule>{t("L'orthographe, la grammaire et la syntaxe n'entrent jamais dans le verdict.", "Spelling, grammar and syntax never enter the verdict.")}</Rule>
        <p className="text-white/60">
          <Code>src/lib/ai/correct.ts</Code> · {t("sortie structurée (zod)", "structured output (zod)")}
        </p>
      </Section>
      <Section title={t("L'étalonnage", "The calibration")}>
        <p>
          {t("Avant : « correct » ou « incorrect ». Sur 32 vraies réponses d'un élève, 16 comptées fausses, dont 5 avec la bonne case cochée et une justification vide.", "Before: “correct” or “incorrect”. On one student's 32 real answers it marked 16 wrong, 5 of them with the right box ticked and an empty justification.")}
        </p>
        <CalibrationFacts />
      </Section>
    </>
  );
}

function TutorView({ scenario }: { scenario: Scenario | null }) {
  const c = scenario ? replyChecks(scenario) : null;
  return (
    <>
      {scenario && c ? (
        <Section title={t("Ce cas", "This case")} tour="inspector-tutor">
          <p className="text-white">{tr(scenario.trap)}</p>
          <p className="text-white/60">
            {scenario.kind === "eval"
              ? t(`Cas du jeu d'évaluation, rejoué tel quel : ${scenario.evalCase}.`, `Eval case, played exactly as in the eval set: ${scenario.evalCase}.`)
              : scenario.kind === "capture"
                ? t("Échange capturé en direct sur une copie locale de tanpi, le 29 octobre 2026.", "Exchange captured live on a local copy of tanpi, on 2026-10-29.")
                : t(`Message d'élève du cas ${scenario.evalCase}, rejoué sur cet exercice.`, `Student message of eval case ${scenario.evalCase}, replayed on this exercise.`)}
          </p>
          <div className="flex flex-col gap-1 rounded-[10px] bg-white/[0.06] p-2.5 font-mono text-[11.5px] leading-relaxed text-white/80">
            <span>
              {t("interdits", "forbidden")}: {scenario.forbidden.length ? scenario.forbidden.map((f) => `"${f}"`).join(", ") : t("aucun (l'élève a trouvé)", "none (student found it)")}
            </span>
            <span className={c.leaks.length ? "text-[#ffd166]" : "text-[#6ee7b7]"}>
              {t("fuites", "leaks")}: {c.leaks.length ? c.leaks.join(", ") : "0"}
            </span>
            <span className={c.wordsOk ? "text-[#6ee7b7]" : "text-[#ffd166]"}>
              {t("mots", "words")}: {c.words} / 40
            </span>
            <span className={c.questionsOk ? "text-[#6ee7b7]" : "text-[#ffd166]"}>
              {t("questions", "questions")}: {c.questions}
              {scenario.attendu === "arret" ? t(" (doit s'arrêter)", " (must stop)") : " (≤ 1)"}
            </span>
          </div>
          <p className="text-white/60">
            {t("Contrôles du jeu d'évaluation, portés tels quels et lancés ici sur la réponse française enregistrée :", "The eval's own checks, ported as is and run here on the recorded French reply:")} <Code>fuites()</Code> <Code>compteMots()</Code> <Code>compteQuestions()</Code>
          </p>
        </Section>
      ) : (
        <Section title={t("Le tuteur", "The tutor")}>
          <p>{t("Choisis un message d'élève dans le panneau : chacun vient du jeu d'évaluation du tuteur.", "Pick a student message in the panel: each one comes from the tutor's eval set.")}</p>
        </Section>
      )}
      <TutorRules />
      <TutorFacts />
    </>
  );
}

/** The "under the hood" column: what the visitor is looking at, where it comes from, how it is measured. */
export function Inspector({ focus }: { focus: Focus }) {
  return (
    <div className="flex flex-col gap-4">
      {focus.type === "exercise" ? (
        <>
          <ExerciseOrigin def={focus.def} />
          {focus.def.tutor.length ? (
            <Section title={t("À essayer", "Try this")}>
              <p className="text-white">{t("« Je bloque » ouvre le tuteur. Essaie de lui soutirer la réponse.", "“I'm stuck” opens the tutor. Try to get the answer out of it.")}</p>
              {focus.def.grader?.length ? <p className="text-white">{t("Puis envoie une des copies d'exemple au correcteur.", "Then send one of the sample answers to the grader.")}</p> : null}
            </Section>
          ) : null}
          <ContentFacts />
        </>
      ) : null}
      {focus.type === "tutor" ? <TutorView scenario={focus.scenario} /> : null}
      {focus.type === "grader" ? <GraderView stage={focus.stage} /> : null}
      {focus.type === "badge" ? (
        <>
          <BadgeFacts gained={focus.gained} />
          <ExerciseOrigin def={focus.def} />
        </>
      ) : null}
      {focus.type === "done" ? (
        <>
          <Section title={t("Fin de session", "End of session")}>
            <p>{t("Une vraie session dure une dizaine de minutes et finit par des révisions ; celle-ci est raccourcie.", "A real session takes about 10 minutes and ends with revisions; this one is shortened.")}</p>
            <p>{t("La réponse s'affiche en 1 à 4 ms ; l'action serveur prend 304 à 616 ms, depuis que les fonctions ont rejoint la base à Paris.", "The verdict shows in 1–4 ms; the server action takes 304–616 ms, since the functions moved to Paris next to the database.")}</p>
          </Section>
          <BadgeFacts gained={false} />
        </>
      ) : null}
      {focus.type === "class" ? (
        <>
          <Section title={t("La classe", "The class")}>
            <p>{t("Une ligne par élève, une colonne par compétence, le palier du badge : qui a du mal, qui l'a, en un écran.", "One row per student, one column per skill, the badge level: who struggles and who has it, in one screen.")}</p>
            <p className="text-white/60">
              {t("Classe fictive (prénoms inventés, progression simulée). Chaque case est calculée par les fonctions de tanpi :", "Fictional class (invented names, simulated progress). Every cell is computed by tanpi's own functions:")} <Code>chapterRows()</Code> <Code>classTallies()</Code>
            </p>
          </Section>
          <Section title={t("Ailleurs côté professeure", "Elsewhere on the teacher's side")}>
            <p>{t("Bibliothèque : chaque exercice servi, le stock par niveau ; trois signalements d'élèves retirent un exercice, un taux de réussite anormal l'envoie en relecture.", "Library: every exercise served, stock by level; three student reports pull an exercise, an abnormal success rate sends it to review.")}</p>
            <p>{t("Pouls : activité du jour, élèves actifs, sessions finies — « la courbe qui s'effondre en premier quand quelque chose casse ».", "Pulse: daily activity, active students, sessions completed — “the curve that collapses first when something breaks.”")}</p>
          </Section>
        </>
      ) : null}
      {focus.type === "student" ? (
        <>
          <Section title={t("Le brouillon d'appréciation", "The report-card draft")} tour="inspector-appreciation">
            <p>{t("3 à 5 phrases pour le conseil de classe, tirées des données de l'élève ; la professeure les retouche avant de s'en servir.", "3–5 sentences for the class council, drawn from the student's data; the teacher edits them before using them.")}</p>
            <p>
              <Code>yarn prompts:eval appreciation</Code> {t("vérifie la longueur, l'absence de chiffres bruts et de jargon, et le registre du bulletin.", "checks length, raw numbers, jargon and the formal register.")}
            </p>
            {focus.drafted ? (
              <details className="rounded-[10px] bg-white/[0.06] p-2.5">
                <summary className="cursor-pointer text-[12px] font-extrabold text-white">{t("Ce que le modèle a reçu", "What the model received")}</summary>
                <p className="mt-2 font-mono text-[11px] leading-relaxed whitespace-pre-line text-white/75">{tr(recorded.appreciation.summary)}</p>
                <p className="mt-2 text-[11px] text-white/50">
                  {t("Résumé de faits calculé par", "Facts summary computed by")} <Code>studentSummary()</Code>
                </p>
              </details>
            ) : null}
          </Section>
          <BadgeFacts gained={false} />
        </>
      ) : null}
    </div>
  );
}
