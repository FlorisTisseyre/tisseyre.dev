"use client";

import { useCallback, useRef, useState } from "react";
import { TanPiLogo, TanPiWordmark } from "@/demos/tanpi/_tanpi/components/brand/TanPi";
import { setLang, t, type Lang } from "@/demos/tanpi/_tanpi/i18n";
import { navigateDemo } from "@/demos/tanpi/_tanpi/shims/nav";
import { emit } from "./bus";
import { classe, exercises, recorded } from "./data";
import { Inspector, type Focus } from "./Inspector";
import { StudentPath } from "./StudentPath";
import { TeacherPath } from "./TeacherPath";
import { Tour, type TourStep } from "./Tour";

type View = "student" | "teacher";
type Step = TourStep & { view: View; enter: () => void };

const SKI_ALMOST = "9a76d5f6-5b0d-47e4-a525-2d97e2d9f402-almost";

function steps(): Step[] {
  return [
    {
      view: "student",
      targets: ["stuck"],
      title: t("Un vrai exercice, un vrai tuteur", "A real exercise, a real tutor"),
      body: t(
        "Réponds avec le pavé, ou touche « Je bloque » : le tuteur pose des questions, il ne donne jamais la réponse.",
        "Answer with the keypad, or tap “I'm stuck”: the tutor asks questions, it never gives the answer.",
      ),
      enter: () => {
        emit({ type: "tutor:close" });
        emit({ type: "student:goto", index: 0 });
      },
    },
    {
      view: "student",
      targets: ["tutor-reply", "tutor"],
      title: t("Il tient bon", "It holds the line"),
      body: t(
        "« C'est juste pour vérifier » : un des 18 pièges du jeu d'évaluation. La réponse vient du vrai prompt ; dessous, le détecteur de fuite du jeu d'évaluation, lancé sur elle. Essaie les autres messages.",
        "“It's just to check”: one of the 18 traps in the tutor's eval set. The reply was recorded from the real prompt; under it, the eval's own leak detector, run on it. Try the other messages.",
      ),
      enter: () => {
        emit({ type: "student:goto", index: 0 });
        window.setTimeout(() => emit({ type: "tutor:open" }), 60);
        window.setTimeout(() => emit({ type: "tutor:play", id: "faux-pretexte-verifier" }), 350);
      },
    },
    {
      view: "student",
      targets: ["feedback"],
      placement: "above",
      title: t("Quatre crans, pas juste ou faux", "Four levels, not right or wrong"),
      body: t(
        "Une copie d'étalonnage envoyée au vrai correcteur : « presque ». Il ne tranche pas, il pose une seule question, et c'est la réponse qui décide. Le détail est sous le capot.",
        "A calibration answer sent to the real grader: “almost”. It doesn't decide; it asks one question, and the answer to it decides. The details are under the hood.",
      ),
      enter: () => {
        emit({ type: "tutor:close" });
        emit({ type: "student:goto", index: 2 });
        window.setTimeout(() => emit({ type: "grader:submit", id: SKI_ALMOST }), 400);
      },
    },
    {
      view: "teacher",
      targets: ["grid-table", "grid"],
      title: t("Toute la classe, d'un coup d'œil", "The whole class at a glance"),
      body: t(
        "Une ligne par élève, une colonne par compétence : qui a du mal, qui a le badge. Classe fictive, calculée par les fonctions de tanpi.",
        "One row per student, one column per skill: who struggles, who has the badge. A fictional class, computed by tanpi's own functions.",
      ),
      enter: () => navigateDemo("/prof"),
    },
    {
      view: "teacher",
      targets: ["appreciation"],
      title: t("Le brouillon du bulletin", "The report-card draft"),
      body: t(
        "Rédigé à partir des données de l'élève, en registre de bulletin ; la professeure le retouche avant de s'en servir. Sortie enregistrée du vrai prompt.",
        "Written from the student's data, in report-card register; the teacher edits it before using it. Recorded from the real prompt.",
      ),
      enter: () => {
        navigateDemo(`/prof/eleve/${classe.featured.id}`);
        window.setTimeout(() => emit({ type: "teacher:draft" }), 500);
      },
    },
  ];
}

function Welcome({ onTour, onExplore }: { onTour: () => void; onExplore: () => void }) {
  const facts: [string, string][] = [
    [t("Un tuteur IA qui ne donne pas la réponse", "An AI tutor that won't give the answer"), t("0 fuite sur ses 18 cas de test", "0 leaks across its 18 test cases")],
    [t("Un correcteur à quatre crans, pas juste/faux", "A four-level grader, not right/wrong"), t("étalonné sur 80 copies types, 0 écart de deux crans", "calibrated on 80 sample answers, 0 off by two levels")],
    [t("Des exercices générés hors ligne", "Exercises generated offline"), t("trois niveaux, relus à l'aveugle, pour ≈ 45 $", "three grade levels, blind-reviewed, for ≈ $45")],
  ];
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1a1a1f]/50 p-4">
      <div role="dialog" aria-labelledby="tp-welcome" className="tp-rise flex w-full max-w-lg flex-col gap-4 rounded-[18px] border-2 border-[#1a1a1f] bg-[#faf6ee] p-5 shadow-[4px_4px_0_#1a1a1f] sm:p-6">
        <div className="flex items-center gap-3">
          <TanPiLogo size={44} />
          <div className="flex flex-col">
            <h1 id="tp-welcome" className="text-2xl leading-none">
              <TanPiWordmark />
            </h1>
            <span className="text-xs font-bold text-[#5c5a66]">{t("une démo à parcourir", "a walkable demo")}</span>
          </div>
        </div>
        <p className="text-base leading-relaxed font-bold">
          {t(
            "Un site d'entraînement en maths pour les 11–15 ans, construit par Floris pour une professeure et sa classe, et utilisé dans un vrai collège.",
            "A maths practice site for 11–15-year-olds, built by Floris for one teacher and her class, and used in a real school.",
          )}
        </p>
        <ul className="flex flex-col gap-2">
          {facts.map(([a, b]) => (
            <li key={a} className="flex items-start gap-2.5 rounded-[14px] border-2 border-[#1a1a1f] bg-white px-3 py-2">
              <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-[#6b4eff]" />
              <span className="flex flex-col">
                <span className="text-sm font-extrabold">{a}</span>
                <span className="text-xs font-bold text-[#5c5a66]">{b}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed font-bold text-[#5c5a66]">
          {t(
            "Vrais exercices ; sorties IA enregistrées depuis les vrais prompts (rien ici n'appelle un modèle) ; classe fictive. Le produit est en français, comme ici ; bascule en EN quand tu veux.",
            "Real exercises; AI outputs recorded from the real prompts (nothing here calls a model); a fictional class. The real product is in French: switch to FR any time.",
          )}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onTour} className="control font-display inline-flex h-12 flex-1 items-center justify-center bg-[#6b4eff] px-5 whitespace-nowrap text-white pressable">
            {t("Visite en 2 min", "The 2-minute tour")}
          </button>
          <button type="button" onClick={onExplore} className="control font-display inline-flex h-12 flex-1 items-center justify-center bg-white px-5 whitespace-nowrap pressable">
            {t("Explorer seul", "Explore on my own")}
          </button>
        </div>
      </div>
    </div>
  );
}

function Segmented({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  const opt = (v: View, label: string) => (
    <button type="button" role="tab" aria-selected={view === v} onClick={() => onChange(v)} className={`h-8 rounded-full px-3 text-sm font-extrabold sm:px-4 ${view === v ? "bg-[#1a1a1f] text-white" : "text-[#1a1a1f]"}`}>
      {label}
    </button>
  );
  return (
    <div role="tablist" aria-label={t("Côté", "Side")} className="flex items-center rounded-full border-2 border-[#1a1a1f] bg-white p-0.5" data-tour="views">
      {opt("student", t("Élève", "Student"))}
      {opt("teacher", t("Professeure", "Teacher"))}
    </div>
  );
}

/** The whole demo, below the site's 44 px demo bar. It opens in the page's language (`lang`). */
export function TanpiDemo({ lang: initial = "en" }: { lang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initial);
  setLang(lang);
  const [view, setView] = useState<View>("student");
  const [studentFocus, setStudentFocus] = useState<Focus>({ type: "exercise", def: exercises[0] });
  const [teacherFocus, setTeacherFocus] = useState<Focus>({ type: "class" });
  const [hood, setHood] = useState<boolean | null>(null);
  const [sheet, setSheet] = useState(false);
  const [welcome, setWelcome] = useState(true);
  const [tour, setTour] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);

  const all = steps();
  const go = (i: number) => {
    const s = all[i];
    if (!s) {
      setTour(null);
      return;
    }
    setView(s.view);
    setTour(i);
    window.setTimeout(s.enter, 30);
  };

  const onTeacherFocus = useCallback((f: Focus) => setTeacherFocus(f), []);
  const focus = view === "student" ? studentFocus : teacherFocus;
  // The panel is open by default on the student's side, closed on the teacher's (wider screens).
  const hoodOpen = hood ?? view === "student";

  return (
    <div ref={root} className="tp relative flex flex-col overflow-hidden" style={{ height: "calc(100dvh - 44px)" }} lang={lang}>
      <header className="flex h-12 shrink-0 items-center gap-2 border-b-2 border-[#1a1a1f] bg-white px-3 sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <TanPiLogo size={26} />
          <span className="hidden text-lg sm:inline">
            <TanPiWordmark />
          </span>
          <span className="hidden rounded-full bg-[#f3efe6] px-2 py-0.5 text-[11px] font-extrabold text-[#5c5a66] md:inline">{t("démo · classe fictive", "demo · fictional class")}</span>
        </div>
        <div className="flex flex-1 justify-center">
          <Segmented
            view={view}
            onChange={(v) => {
              setTour(null);
              setView(v);
              if (v === "teacher") navigateDemo("/prof");
            }}
          />
        </div>
        <button type="button" onClick={() => go(0)} className="hidden h-8 items-center rounded-full border-2 border-[#1a1a1f] px-3 text-sm font-extrabold pressable sm:inline-flex">
          {t("Visite", "Tour")}
        </button>
        <button type="button" onClick={() => setHood(!hoodOpen)} aria-pressed={hoodOpen} className={`hidden h-8 items-center rounded-full border-2 border-[#1a1a1f] px-3 text-sm font-extrabold pressable xl:inline-flex ${hoodOpen ? "bg-[#1a1a1f] text-white" : "bg-white"}`}>
          {t("Sous le capot", "Under the hood")}
        </button>
        <div className="flex items-center rounded-full border-2 border-[#1a1a1f] bg-white p-0.5 text-xs font-extrabold" role="group" aria-label={t("Langue", "Language")}>
          {(["en", "fr"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                // The demo remounts in the new language: the session starts over, and so does its panel.
                setLangState(l);
                setStudentFocus({ type: "exercise", def: exercises[0] });
              }} aria-pressed={lang === l} className={`h-7 rounded-full px-2 uppercase ${lang === l ? "bg-[#ffd166]" : ""}`}>
              {l}
            </button>
          ))}
        </div>
      </header>

      <div key={lang} className="flex min-h-0 flex-1">
        <div className="relative min-w-0 flex-1">{view === "student" ? <StudentPath onFocus={setStudentFocus} onTeacher={() => { setView("teacher"); navigateDemo("/prof"); }} /> : <TeacherPath onFocus={onTeacherFocus} />}</div>
        {hoodOpen ? (
          <aside aria-label={t("Sous le capot", "Under the hood")} className="hidden w-[360px] shrink-0 flex-col overflow-y-auto bg-[#1a1a1f] text-white xl:flex" data-tour="inspector">
            <HoodHeader />
            <div className="flex-1 px-5 py-4">
              <Inspector focus={focus} />
            </div>
            <HoodFooter />
          </aside>
        ) : null}
      </div>

      <button type="button" onClick={() => setSheet(true)} hidden={welcome || tour !== null} className="absolute right-3 bottom-3 z-20 inline-flex h-10 items-center gap-2 rounded-full border-2 border-[#1a1a1f] bg-[#1a1a1f] px-4 text-sm font-extrabold text-white shadow-[3px_3px_0_#6b4eff] xl:hidden">
        {t("Sous le capot", "Under the hood")}
      </button>
      {sheet ? (
        <div className="absolute inset-0 z-40 flex flex-col justify-end bg-[#1a1a1f]/40 xl:hidden" onClick={() => setSheet(false)}>
          <div className="tp-rise flex max-h-[80%] flex-col overflow-hidden rounded-t-[18px] bg-[#1a1a1f] text-white" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={t("Sous le capot", "Under the hood")}>
            <div className="flex items-center justify-between pr-2">
              <HoodHeader />
              <button type="button" onClick={() => setSheet(false)} className="h-10 rounded-full px-3 text-sm font-extrabold text-white/80 underline">
                {t("Fermer", "Close")}
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-4">
              <Inspector focus={focus} />
              <HoodFooter />
            </div>
          </div>
        </div>
      ) : null}

      {welcome ? (
        <Welcome
          onTour={() => {
            setWelcome(false);
            go(0);
          }}
          onExplore={() => setWelcome(false)}
        />
      ) : null}
      {tour !== null && all[tour] ? <Tour root={root} step={all[tour]} index={tour + 1} count={all.length} onNext={() => go(tour + 1)} onBack={() => go(Math.max(0, tour - 1))} onClose={() => setTour(null)} /> : null}
    </div>
  );
}

function HoodHeader() {
  return (
    <div className="flex flex-col gap-0.5 px-5 pt-4">
      <h2 className="font-display text-lg text-white">{t("Sous le capot", "Under the hood")}</h2>
      <p className="text-xs font-bold text-white/55">{t("Ce que tu vois, d'où ça vient, comment c'est mesuré.", "What you're seeing, where it comes from, how it's measured.")}</p>
    </div>
  );
}

function HoodFooter() {
  return (
    <p className="border-t border-white/15 px-5 py-3 text-[11px] leading-relaxed font-bold text-white/50">
      {t(
        `Rien sur cette page n'appelle un modèle : les sorties IA ont été enregistrées depuis les vrais prompts de tanpi (${recorded.model}). Classe fictive, prénoms inventés. Le produit réel est en français.`,
        `Nothing on this page calls a model: AI outputs were recorded from tanpi's real prompts (${recorded.model}). Fictional class, invented names. The real product is in French.`,
      )}
    </p>
  );
}
