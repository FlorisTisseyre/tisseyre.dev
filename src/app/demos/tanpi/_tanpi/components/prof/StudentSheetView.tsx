"use client";
/* eslint-disable react/no-unescaped-entities -- tanpi's French UI text, ported as is (tanpi turns this rule off). */
/* Ported from tanpi (src/components/prof/StudentSheetView.tsx), read-only copy for the showroom demo. */

import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import { useState, type ReactNode } from "react";
import { ChapterBadgeView, Gauge, YearPastille } from "@/app/demos/tanpi/_tanpi/components/student/badgeBits";
import { matchesQuery, SearchField } from "@/app/demos/tanpi/_tanpi/components/ui/Collapsible";
import { weeklyBarHeights } from "./assiduite";
import { PalierBadge } from "@/app/demos/tanpi/_tanpi/components/ui/PalierBadge";
import type { ChapterRow } from "@/app/demos/tanpi/_tanpi/lib/badges/grid";
import { palierIndex, palierLabel, type Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import type { RelativeDay } from "@/app/demos/tanpi/_tanpi/lib/dates/relative-day";

export type ForcedEntry = { chapterCode: string; chapterTitle: string; palier: Palier; comment: string | null; at: RelativeDay };

/** Un palier gagné, perdu ou posé, tel que le journal l'a enregistré. */
export type HistoryEntry = { chapterCode: string; chapterTitle: string; kind: "gain" | "perte" | "pose_prof"; from: Palier; to: Palier; at: RelativeDay };

export type StudentSheetViewProps = {
  student: { first_name: string; last_name: string; classLabel: string };
  sessionsCount: number;
  streakDays: number;
  stats: { total: number; correct: number; assisted: number; calibrated: number | null };
  /** Les chapitres de l'année avec le badge de l'élève, dans l'ordre du programme. */
  rows: ChapterRow[];
  /** Les chapitres d'autres années où l'élève a un badge ; vide = la section ne s'affiche pas. */
  otherRows?: ChapterRow[];
  /** Paliers posés par la prof, du plus récent au plus ancien : ils portent le commentaire. */
  forced: ForcedEntry[];
  /** Gains et pertes de palier, du plus récent au plus ancien. */
  history: HistoryEntry[];
  /** Palier moyen par période, pour la courbe. */
  progression: { label: string; value: number }[];
  /** Sessions par semaine, les 10 dernières. */
  weeklySessions: number[];
  /** Panneau d'outils (commentaires, appréciation, forçage, classe). */
  tools: ReactNode;
};

const statusLabels = (): Record<ChapterRow["progress"]["status"], string> => ({ current: t("en cours", "in progress"), done: t("vu", "seen"), not_started: t("pas encore vu", "not seen yet") });

export function StudentSheetView({ student, sessionsCount, streakDays, stats, rows, otherRows = [], forced, history, progression, weeklySessions, tools }: StudentSheetViewProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const rate = stats.total ? Math.round((stats.correct / stats.total) * 100) : null;
  const barHeights = weeklyBarHeights(weeklySessions);
  const searching = query.trim().length > 0;
  const keep = (r: ChapterRow) => matchesQuery(query, r.progress.title, ...r.competences.map((k) => k.title));
  const shown = rows.filter(keep);
  const shownOther = otherRows.filter(keep);
  const badges = rows.filter((r) => r.level !== null && r.level !== "curieux").length;
  const detail = [...shown, ...shownOther].find((r) => r.progress.code === open) ?? null;
  const detailForce = detail ? forced.find((f) => f.chapterCode === detail.progress.code) : null;

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-center gap-4">
        <div>
          <h1 className="font-display text-3xl leading-none">
            {student.first_name} {student.last_name}
          </h1>
          <p className="text-[#5c5a66] mt-1 text-sm font-bold">
            {student.classLabel} · {sessionsCount} sessions · {t("série", "streak")} {streakDays} {t("j", "d")}{rate !== null ? ` · ${rate} % ${t("de réussite", "success")}` : t(" · pas encore d'exercice", " · no exercise yet")}
            {stats.calibrated !== null ? t(` · sûr de lui à raison ${stats.calibrated} % du temps`, ` · right when confident ${stats.calibrated} % of the time`) : ""}
          </p>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="flex flex-col gap-5 xl:col-span-2">
          <div className="grid gap-5 md:grid-cols-2">
            <section className="card flex flex-col gap-2 p-4">
              <div className="flex flex-col">
                <h2 className="font-display text-lg">{t("Progression", "Progress")}</h2>
                <span className="text-[#5c5a66] text-xs font-bold">{t("palier moyen des réussites, par mois", "average level of successes, per month")}</span>
              </div>
              <ProgressionChart series={progression} />
            </section>
            <section className="card flex flex-col gap-2 p-4">
              <h2 className="font-display text-lg">{t("Assiduité", "Attendance")}</h2>
              <div className="flex h-16 items-end gap-1">
                {weeklySessions.map((n, i) => (
                  <div key={i} className={`flex-1 rounded-[4px] border-2 border-[#1a1a1f] ${n === 0 ? "border-dashed bg-white" : i === weeklySessions.length - 1 ? "bg-[#6b4eff]" : "bg-[#6ee7b7]"}`} style={{ height: `${barHeights[i]}%` }} title={`${n} sessions`} />
                ))}
              </div>
              <div className="text-[#5c5a66] flex justify-between text-xs font-bold">
                <span>{t("sessions par semaine", "sessions per week")}</span>
                <span>{t(`${weeklySessions.length} dernières semaines`, `last ${weeklySessions.length} weeks`)}</span>
              </div>
              <p className="text-sm font-bold">
                {stats.total ? t(`${stats.total} exercices, ${Math.round((stats.assisted / stats.total) * 100)} % avec indice ou tuteur.`, `${stats.total} exercises, ${Math.round((stats.assisted / stats.total) * 100)} % with a hint or the tutor.`) : t("Aucun exercice fait pour l'instant.", "No exercise done yet.")}
              </p>
            </section>
          </div>

          <section className="card flex flex-col gap-3 p-4">
            <div className="flex flex-col">
              <h2 className="font-display text-lg">{t("Les badges de l'année", "This year's badges")}</h2>
              <span className="text-[#5c5a66] text-xs font-bold">
                {t(`${badges} badge${badges > 1 ? "s" : ""} sur ${rows.length} chapitres · touche un badge pour voir ses compétences`, `${badges} badges out of ${rows.length} chapters · tap a badge to see its skills`)}
              </span>
            </div>
            <SearchField value={query} onChange={setQuery} resultCount={searching ? shown.length + shownOther.length : undefined} placeholder={t("Rechercher un chapitre ou une compétence", "Search a chapter or a skill")} label={t("Rechercher", "Search")} />
            <BadgeGrid rows={shown} open={open} onOpen={setOpen} />
            {shown.length === 0 ? <p className="text-[#5c5a66] text-sm font-bold">{t("Aucun chapitre ne correspond à cette recherche.", "No chapter matches this search.")}</p> : null}
            {shownOther.length ? (
              <div className="flex flex-col gap-2 border-t-2 border-dashed border-[#1a1a1f] pt-3">
                <div className="flex flex-col">
                  <h3 className="font-display text-base">Autres années</h3>
                  <span className="text-[#5c5a66] text-xs font-bold">ce qu'il a joué hors du programme de sa classe</span>
                </div>
                <BadgeGrid rows={shownOther} open={open} onOpen={setOpen} />
              </div>
            ) : null}
            {detail ? (
              <div className="rounded-[14px] flex flex-col gap-2 border-2 border-[#1a1a1f] bg-[#faf6ee] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg">{detail.progress.title}</h3>
                  <span className="flex flex-wrap items-center gap-1">
                    {/* Hors du programme de la classe, le détail dit laquelle : la pastille de la grille, en ligne. */}
                    <YearPastille year={detail.progress.otherYear} inline />
                    {detail.level ? <PalierBadge level={detail.level} /> : <span className="text-[#5c5a66] text-xs font-bold">{t("jamais joué", "never played")}</span>}
                    {/* Un badge redescendu n'est pas un niveau qui baisse : le sommet atteint se lit à côté du palier du jour. */}
                    {detail.peak && detail.level && palierIndex(detail.peak) > palierIndex(detail.level) ? (
                      <span className="text-[#5c5a66] text-xs font-bold">{t("a été", "was")} {palierLabel(detail.peak)}</span>
                    ) : null}
                    <span className="text-[#5c5a66] text-xs font-bold">{statusLabels()[detail.progress.status]}</span>
                  </span>
                </div>
                {detail.building ? (
                  <p className="text-[#5c5a66] text-xs font-bold">
                    {t("Vers", "Towards")} {palierLabel(detail.building)} · {detail.done}/{detail.total} {t("morceaux", "pieces")}
                  </p>
                ) : null}
                <ul className="flex flex-col gap-1.5 text-sm font-bold">
                  {detail.competences.map((k) => (
                    <li key={k.code} className="flex items-center justify-between gap-2">
                      <span className="min-w-0 leading-tight">{k.title}</span>
                      <span className="flex w-16 shrink-0 flex-col items-end gap-1">
                        <Gauge done={k.pieces} total={2} level={detail.building ?? "explorateur"} className="w-12" />
                        <span className="text-[#5c5a66] text-[11px]">{k.pieces === 2 ? t("part pleine", "part full") : k.pieces === 1 ? t("1 morceau", "1 piece") : t("à faire", "to do")}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                {detailForce ? (
                  <p className="text-[#5c5a66] text-xs font-bold">
                    Palier posé <time title={detailForce.at.full}>{detailForce.at.label}</time> · {detailForce.comment || "sans commentaire"}
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="text-[#5c5a66] text-sm font-bold">{t("Touche un badge pour voir ses compétences.", "Tap a badge to see its skills.")}</p>
            )}
          </section>

          <section className="card flex flex-col gap-2 p-4">
            <h2 className="font-display text-lg">{t("Paliers gagnés et perdus", "Levels gained and lost")}</h2>
            <BadgeHistory history={history} forced={forced} />
          </section>
        </div>
        <div>{tools}</div>
      </div>
    </div>
  );
}

/*
 * La frise des paliers. Un gain se lit déjà sur le badge ; une perte, non — elle arrive sans que
 * l'élève joue, et sans cette liste la prof verrait un niveau baisser sans savoir quand ni pourquoi.
 * Le commentaire d'un palier posé vient de `forced`, que le journal ne porte pas.
 */
function BadgeHistory({ history, forced }: { history: HistoryEntry[]; forced: ForcedEntry[] }) {
  if (!history.length) return <p className="text-[#5c5a66] text-sm font-bold">{t("Aucun palier gagné ni perdu pour l’instant.", "No level gained or lost yet.")}</p>;
  const commentOf = new Map(forced.map((f) => [f.chapterCode, f.comment]));
  return (
    <ul className="flex flex-col gap-2 text-sm font-bold">
      {history.map((h, i) => (
        <li key={`${h.chapterCode}-${h.at.full}-${h.to}-${i}`} className="flex flex-wrap items-center gap-2">
          <time title={h.at.full} className="text-[#5c5a66] w-24 shrink-0 text-xs">
            {h.at.label}
          </time>
          <PalierBadge level={h.to} />
          <span>{h.chapterTitle}</span>
          <span className="text-xs" style={{ color: h.kind === "perte" ? "#e5484d" : "#5c5a66" }}>
            {h.kind === "perte" ? `${t("perdu", "lost")}, ${palierLabel(h.from)} → ${palierLabel(h.to)}` : h.kind === "gain" ? `${t("gagné", "gained")}, ${palierLabel(h.from)} → ${palierLabel(h.to)}` : `${t("posé", "set")} · ${commentOf.get(h.chapterCode) || t("sans commentaire", "no comment")}`}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** La grille des badges : une pièce par chapitre, celle qui est ouverte montre ses compétences dessous. */
function BadgeGrid({ rows, open, onOpen }: { rows: ChapterRow[]; open: string | null; onOpen: (code: string | null) => void }) {
  return (
    <div className="grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-4 lg:grid-cols-5">
      {rows.map((r) => (
        <button
          key={r.progress.code}
          type="button"
          aria-expanded={open === r.progress.code}
          onClick={() => onOpen(open === r.progress.code ? null : r.progress.code)}
          className={`rounded-[14px] flex flex-col items-center gap-1 border-2 p-1.5 text-center pressable ${open === r.progress.code ? "border-[#1a1a1f] bg-[#ffd166]" : "border-transparent"}`}
        >
          <span className="relative inline-flex">
            <ChapterBadgeView chapter={r.progress} size={64} />
            <YearPastille year={r.progress.otherYear} />
          </span>
          <span className="line-clamp-2 text-[11px] leading-tight font-extrabold">{r.progress.title}</span>
          <span className="text-[#5c5a66] text-[11px] leading-none font-bold">{r.level ? palierLabel(r.level) : t("jamais joué", "never played")}</span>
          {r.fallen ? <span className="rounded-full border-2 border-[#1a1a1f] bg-[#ff7a1a] px-1.5 py-px text-[10px] font-extrabold">{t("un cran perdu", "one level lost")}</span> : null}
        </button>
      ))}
    </div>
  );
}

function ProgressionChart({ series }: { series: { label: string; value: number }[] }) {
  const w = 380;
  const h = 150;
  const x = (i: number) => 40 + (series.length > 1 ? (i * (w - 60)) / (series.length - 1) : 0);
  const y = (v: number) => 120 - ((v - 1) / 3) * 90;
  if (!series.length) return <p className="text-[#5c5a66] text-sm font-bold">{t("Pas encore de données.", "No data yet.")}</p>;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block w-full">
      {[1, 2, 3, 4].map((v) => (
        <g key={v}>
          <line x1="30" y1={y(v)} x2={w - 10} y2={y(v)} stroke="#e3ded4" strokeWidth="1" />
          <text x="6" y={y(v) + 4} fontSize="11" fontWeight="800" fill="#5c5a66">{v}</text>
        </g>
      ))}
      <polyline points={series.map((p, i) => `${x(i)},${y(p.value)}`).join(" ")} fill="none" stroke="#6b4eff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {series.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.value)} r="5" fill="#6b4eff" stroke="#1a1a1f" strokeWidth="2" />
          <text x={x(i)} y={h - 8} fontSize="11" fontWeight="800" fill="#5c5a66" textAnchor="middle">{p.label}</text>
        </g>
      ))}
    </svg>
  );
}
