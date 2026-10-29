"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { TanPiLogo, TanPiWordmark } from "@/app/demos/tanpi/_tanpi/components/brand/TanPi";
import { ClassGridView } from "@/app/demos/tanpi/_tanpi/components/prof/ClassGridView";
import { ProfNav } from "@/app/demos/tanpi/_tanpi/components/prof/ProfNav";
import { StudentSheetView, type HistoryEntry } from "@/app/demos/tanpi/_tanpi/components/prof/StudentSheetView";
import { Button } from "@/app/demos/tanpi/_tanpi/components/ui/Button";
import { getLang, t, tr } from "@/app/demos/tanpi/_tanpi/i18n";
import { relativeDay } from "@/app/demos/tanpi/_tanpi/lib/dates/relative-day";
import { paliers, palierLabel, type Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import { getDemoPath, navigateDemo, subscribeDemoPath } from "@/app/demos/tanpi/_tanpi/shims/nav";
import { listen } from "./bus";
import { chapterTitle, classe, classGrid, demoNow, featuredRows, featuredStudent, localChapters, recorded } from "./data";
import type { Focus } from "./Inspector";
import { Provenance } from "./Provenance";

const usePath = () => useSyncExternalStore(subscribeDemoPath, getDemoPath, () => "/prof");

const day = (iso: string) => new Date(`${iso}T12:00:00`);

/** A teacher's relative day ("hier", "il y a 6 jours"), from tanpi's helper, in the demo's language. */
function at(iso: string) {
  const r = relativeDay(day(iso), demoNow());
  if (getLang() === "fr") return r;
  const d = day(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return { ...r, label: d };
}

/** tanpi's student tools (`src/app/prof/eleve/[id]/StudentTools.tsx`): comments, report-card draft, setting a level. */
function StudentTools({ onDrafted }: { onDrafted: () => void }) {
  const f = classe.featured;
  const [comments, setComments] = useState(f.comments.map((c) => ({ body: tr(c), visible: c.visible, at: at(c.at) })));
  const [comment, setComment] = useState("");
  const [visible, setVisible] = useState(false);
  const [draft, setDraft] = useState("");
  const [drafting, setDrafting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const rows = featuredRows();
  const [forceCode, setForceCode] = useState(rows[0]?.progress.code ?? "");
  const [forcePalier, setForcePalier] = useState<Palier>("apprenti");
  const [forceWhy, setForceWhy] = useState("");
  const timer = useRef<number | null>(null);
  useEffect(() => () => (timer.current ? window.clearTimeout(timer.current) : undefined), []);

  const generate = () => {
    if (drafting) return;
    setDrafting(true);
    timer.current = window.setTimeout(() => {
      setDrafting(false);
      setDraft(tr(recorded.appreciation.text));
      onDrafted();
    }, 1600);
  };
  const generateRef = useRef(generate);
  useEffect(() => {
    generateRef.current = generate;
  });
  useEffect(() => listen((c) => (c.type === "teacher:draft" ? generateRef.current() : undefined)), []);

  return (
    <aside className="flex flex-col gap-4">
      <section className="card flex flex-col gap-3 p-4">
        <h2 className="font-display text-lg">{t("Commentaires", "Comments")}</h2>
        {comments.map((c, i) => (
          <div key={i} className="rounded-[14px] border-2 border-[#1a1a1f] bg-[#faf6ee] p-3 text-sm font-bold">
            <div className="mb-1 flex justify-between text-xs text-[#5c5a66]">
              <time title={c.at.full}>{c.at.label}</time>
              <span>{c.visible ? t("visible par l'élève", "visible to the student") : t("privé", "private")}</span>
            </div>
            {c.body}
          </div>
        ))}
        <textarea className="control min-h-20 bg-white p-3 text-sm font-bold outline-none focus:bg-[#e9e4ff]" placeholder={t("Nouveau commentaire…", "New comment…")} value={comment} onChange={(e) => setComment(e.target.value)} />
        <label className="flex min-h-11 items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} className="size-6" /> {t("Visible par l'élève", "Visible to the student")}
        </label>
        <Button
          variant="accent"
          disabled={!comment.trim()}
          onClick={() => {
            setComments((cs) => [{ body: comment.trim(), visible, at: { label: t("à l'instant", "just now"), full: "" } }, ...cs]);
            setComment("");
            setMsg(t("Commentaire ajouté (dans cette démo seulement).", "Comment added (in this demo only)."));
          }}
        >
          {t("Ajouter", "Add")}
        </Button>
      </section>

      <section className="card flex flex-col gap-3 bg-[#e9e4ff] p-4" data-tour="appreciation">
        <h2 className="font-display text-lg">{t("Appréciation pour le conseil", "Report-card comment")}</h2>
        <p className="text-xs font-bold text-[#5c5a66]">{t("Brouillon rédigé à partir des données, à retoucher avant de le copier.", "A draft written from the data, to edit before copying it.")}</p>
        {draft ? (
          <>
            <textarea className="control tp-rise min-h-72 bg-white p-3 text-sm leading-relaxed font-bold outline-none" value={draft} onChange={(e) => setDraft(e.target.value)} aria-label={t("Brouillon d'appréciation", "Report-card draft")} />
            <Provenance kind="appreciation" at={recorded.appreciation.recordedAt} original={recorded.appreciation.text.fr} />
          </>
        ) : null}
        <Button onClick={generate} disabled={drafting} data-tour="draft">
          {drafting ? t("Rédaction…", "Drafting…") : draft ? t("Regénérer", "Regenerate") : t("Rédiger un brouillon", "Write a draft")}
        </Button>
        {draft ? <p className="text-[11px] font-bold text-[#5c5a66]">{t("Démo : « Regénérer » rejoue le même brouillon enregistré.", "Demo: “Regenerate” replays the same recorded draft.")}</p> : null}
      </section>

      <section className="card flex flex-col gap-3 p-4">
        <h2 className="font-display text-lg">{t("Poser le palier d'un chapitre", "Set a chapter's level")}</h2>
        <p className="text-xs font-bold text-[#5c5a66]">{t("Le palier posé s'affiche à la place du palier gagné ; l'élève continue de remplir le suivant.", "The level set replaces the level earned on screen; the student keeps filling the next one.")}</p>
        <select aria-label={t("Chapitre", "Chapter")} className="control h-12 w-full bg-white px-3 text-sm font-bold" value={forceCode} onChange={(e) => setForceCode(e.target.value)}>
          {rows.map((r) => (
            <option key={r.progress.code} value={r.progress.code}>
              {r.progress.title} {r.level ? `(${palierLabel(r.level)})` : ""}
            </option>
          ))}
        </select>
        <div className="flex flex-wrap gap-2">
          <select aria-label={t("Palier", "Level")} className="control h-12 bg-white px-3 text-sm font-bold" value={forcePalier} onChange={(e) => setForcePalier(e.target.value as Palier)}>
            {paliers.slice(1).map((p) => (
              <option key={p} value={p}>
                {palierLabel(p)}
              </option>
            ))}
          </select>
          <input className="control h-12 min-w-40 flex-1 bg-white px-3 text-sm font-bold outline-none" placeholder={t("Pourquoi (obligatoire)", "Why (required)")} value={forceWhy} onChange={(e) => setForceWhy(e.target.value)} />
        </div>
        <Button variant="secondary" disabled={!forceWhy.trim()} onClick={() => setMsg(t(`Palier posé : ${chapterTitle(forceCode)}, ${palierLabel(forcePalier)} (dans cette démo seulement).`, `Level set: ${chapterTitle(forceCode)}, ${palierLabel(forcePalier)} (in this demo only).`))}>
          {t("Poser", "Set")}
        </Button>
      </section>
      {msg ? <p className="text-sm font-bold">{msg}</p> : null}
    </aside>
  );
}

function StudentFile({ onDrafted }: { onDrafted: () => void }) {
  const f = classe.featured;
  const s = featuredStudent();
  const titleOf = (code: string) => chapterTitle(code);
  const history: HistoryEntry[] = f.history.map((h) => ({ chapterCode: h.chapterCode, chapterTitle: titleOf(h.chapterCode), kind: h.kind, from: h.from, to: h.to, at: at(h.at) }));
  return (
    <StudentSheetView
      student={{ first_name: s.first, last_name: s.last, classLabel: classe.classLabel }}
      sessionsCount={f.sessionsCount}
      streakDays={f.streakDays}
      stats={f.stats}
      rows={featuredRows()}
      forced={[]}
      history={history}
      progression={f.progression.map((p) => ({ label: tr(p), value: p.value }))}
      weeklySessions={f.weeklySessions}
      tools={<StudentTools onDrafted={onDrafted} />}
    />
  );
}

function Elsewhere({ path }: { path: string }) {
  const what: Record<string, [string, string]> = {
    "/prof/soutien": ["Soutien : des groupes d'élèves à suivre à part, avec ce qu'ils ont gagné depuis leur entrée.", "Support: groups of students followed separately, with what they gained since joining."],
    "/prof/progression": ["Progression : l'ordre des chapitres de l'année, réglé par la professeure.", "Progression: the order of the year's chapters, set by the teacher."],
    "/prof/methode": ["Méthode : la pédagogie et ses règles, expliquées aux collègues.", "Method: the pedagogy and its rules, explained to colleagues."],
    "/prof/bibliotheque": ["Bibliothèque : chaque exercice servi, le stock par niveau, thème et compétence ; trois signalements d'élèves retirent un exercice de la rotation.", "Library: every exercise served, stock by level, theme and skill; three student reports pull an exercise out of rotation."],
    "/prof/pouls": ["Pouls : activité du jour, élèves actifs, sessions finies — « la courbe qui s'effondre en premier quand quelque chose casse ».", "Pulse: daily activity, active students, sessions completed — “the curve that collapses first when something breaks.”"],
    "/prof/equipe": ["Équipe : les collègues qui ont accès à la classe.", "Team: the colleagues who can see the class."],
  };
  const text = what[path];
  return (
    <div className="card flex max-w-xl flex-col gap-3 p-5">
      <h1 className="font-display text-2xl">{t("Pas dans cette démo", "Not in this demo")}</h1>
      {text ? <p className="text-base font-bold">{t(...text)}</p> : null}
      <button type="button" onClick={() => navigateDemo("/prof")} className="control font-display inline-flex h-12 w-fit items-center bg-[#ffd166] px-5 pressable">
        {t("← Retour à la classe", "← Back to the class")}
      </button>
    </div>
  );
}

/** The teacher's side: tanpi's teacher shell, class grid and student file, on a fictional class. */
export function TeacherPath({ onFocus }: { onFocus: (f: Focus) => void }) {
  const path = usePath();
  const [drafted, setDrafted] = useState(false);
  const student = path.startsWith("/prof/eleve/") ? path.slice("/prof/eleve/".length) : null;
  const known = path === "/prof" || path.startsWith("/prof?") || student !== null;

  useEffect(() => {
    onFocus(student === classe.featured.id ? { type: "student", drafted } : { type: "class" });
  }, [student, drafted, onFocus]);

  const { chapter, students } = classGrid();
  const chapters = localChapters().map((c) => ({ code: c.code, title: c.title, status: classe.status[c.code] ?? "not_started" }));

  return (
    <div className="flex h-full flex-col overflow-hidden lg:flex-row">
      <aside aria-label="Navigation" className="flex w-full shrink-0 flex-col gap-4 border-b-2 border-[#1a1a1f] bg-white px-2 py-1.5 lg:h-full lg:w-52 lg:border-r-2 lg:border-b-0 lg:p-5">
        <button type="button" onClick={() => navigateDemo("/prof")} className="hidden min-h-11 items-center gap-2 text-xl lg:flex">
          <TanPiLogo size={28} />
          <TanPiWordmark />
        </button>
        <ProfNav isAdmin className="flex flex-row gap-1 overflow-x-auto whitespace-nowrap lg:flex-col lg:whitespace-normal" />
        <div className="mt-auto hidden text-xs font-bold text-[#5c5a66] lg:block">{t("Professeure de démo", "Demo teacher")}</div>
      </aside>
      <main className="min-w-0 flex-1 overflow-y-auto p-4 md:p-5 lg:p-7" data-scroll>
        {!known ? (
          <Elsewhere path={path} />
        ) : student && student !== classe.featured.id ? (
          <div className="card flex max-w-xl flex-col gap-3 p-5">
            <p className="text-base font-bold">{t("Dans cette démo, seule la fiche de Léa F. est remplie.", "In this demo, only Léa F.'s file is filled in.")}</p>
            <button type="button" onClick={() => navigateDemo(`/prof/eleve/${classe.featured.id}`)} className="control font-display inline-flex h-12 w-fit items-center bg-[#ffd166] px-5 pressable">
              {t("Ouvrir la fiche de Léa", "Open Léa's file")}
            </button>
          </div>
        ) : student ? (
          <div className="flex flex-col gap-4">
            <button type="button" onClick={() => navigateDemo("/prof")} className="w-fit text-sm font-extrabold text-[#5c5a66] underline">
              {t("← La classe", "← The class")}
            </button>
            <StudentFile onDrafted={() => setDrafted(true)} />
          </div>
        ) : (
          <div data-tour="grid">
            {path.startsWith("/prof?") ? <p className="mb-3 text-sm font-bold text-[#5c5a66]">{t("La classe de démo n'a de données que sur le théorème de Pythagore.", "The demo class only has data on Pythagoras' theorem.")}</p> : null}
            <ClassGridView
              classLabel={classe.classLabel}
              classes={[{ label: classe.classLabel, count: students.length, mine: true }, ...classe.otherClasses]}
              chapters={chapters}
              chapterCode={chapter.code}
              chapterTitle={chapter.title}
              competences={chapter.competences.map((k) => ({ code: k.code, title: k.title }))}
              students={students}
              href={({ chapitre }) => (chapitre ? `/prof?chapitre=${chapitre}` : "/prof")}
              studentHref={(id) => `/prof/eleve/${id}`}
            />
          </div>
        )}
      </main>
    </div>
  );
}
