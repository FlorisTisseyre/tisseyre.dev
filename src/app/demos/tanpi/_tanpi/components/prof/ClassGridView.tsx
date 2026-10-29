/* eslint-disable react/no-unescaped-entities -- tanpi's French UI text, ported as is (tanpi turns this rule off). */
/* Ported from tanpi (src/components/prof/ClassGridView.tsx), read-only copy for the showroom demo. */
import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import Link from "@/app/demos/tanpi/_tanpi/shims/link";
import { ChapterBadgeView, Gauge } from "@/app/demos/tanpi/_tanpi/components/student/badgeBits";
import { Chip } from "@/app/demos/tanpi/_tanpi/components/ui/Chip";
import { PalierBadge } from "@/app/demos/tanpi/_tanpi/components/ui/PalierBadge";
import { classTallies, type ChapterRow } from "@/app/demos/tanpi/_tanpi/lib/badges/grid";
import { paliers } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import type { ChapterStatus } from "@/app/demos/tanpi/_tanpi/lib/progression";
import { ChapterFilter } from "./ChapterFilter";

export type GridStudent = {
  id: string;
  first_name: string;
  last_name: string;
  sessionsThisWeek: number;
  row: ChapterRow;
  /** Groupe de soutien seulement : la classe de l'élève, et ce qu'il a fait depuis son entrée dans le groupe. */
  support?: { classLabel: string | null; joinedAt: string; gained: number; lost: number; sessions: number };
};

export type ClassGridViewProps = {
  classLabel: string;
  classes: { label: string; count: number; mine?: boolean }[];
  /** Chapitres de l'année ; `position` est l'ordre réglé par la prof, `changedAt` range à défaut du plus ancien au plus récent. */
  chapters: { code: string; title: string; status: ChapterStatus; changedAt?: string | null; position?: number | null }[];
  chapterCode: string | undefined;
  chapterTitle: string | undefined;
  competences: { code: string; title: string }[];
  students: GridStudent[];
  /** Groupes de soutien du prof, à côté de ses classes. */
  groups?: { id: string; name: string; count: number }[];
  /** Groupe affiché à la place d'une classe ; `classLabel` porte alors son nom. */
  groupId?: string;
  /** Fabrique les liens de filtre (classe ou groupe, chapitre). */
  href: (params: { classe?: string; groupe?: string; chapitre?: string }) => string;
  studentHref: (id: string) => string;
  /** Écran de choix des classes, ouvert par le bouton « Modifier » du bloc « Mes classes ». */
  editClassesHref?: string;
  editGroupsHref?: string;
};

export function ClassGridView({ classLabel, classes, groups = [], groupId, chapters, chapterCode, chapterTitle, competences, students, href, studentHref, editClassesHref, editGroupsHref }: ClassGridViewProps) {
  const { active, struggling, mastering } = classTallies(students);
  const here = groupId ? { groupe: groupId } : { classe: classLabel };
  const support = Boolean(groupId);

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl leading-none">
            {classLabel} · {chapterTitle ?? t("Choisis un chapitre", "Pick a chapter")}
          </h1>
          <p className="text-[#5c5a66] mt-1 text-sm font-bold">
            {t(`${students.length} élève${students.length > 1 ? "s" : ""} · ${active} actif${active > 1 ? "s" : ""} cette semaine`, `${students.length} students · ${active} active this week`)}
          </p>
        </div>
        <div className="flex flex-col gap-1 lg:items-end">
          <div className="flex min-h-11 items-center gap-2">
            <h2 className="font-display text-lg">{t("Mes classes", "My classes")}</h2>
            {editClassesHref ? (
              <Link href={editClassesHref} className="control flex h-9 items-center bg-white px-3 text-xs font-extrabold pressable" aria-label={t("Modifier mes classes", "Edit my classes")}>
                {t("Modifier", "Edit")}
              </Link>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {classes.map((c) => (
              <Link key={c.label} href={href({ classe: c.label })} className="inline-flex">
                <Chip tap tone={!groupId && c.label === classLabel ? "sun" : c.mine ? "lilac" : "neutral"}>
                  {c.label} · {c.count}
                </Chip>
              </Link>
            ))}
          </div>
          {groups.length || editGroupsHref ? (
            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <h2 className="font-display text-lg">{t("Soutien", "Support")}</h2>
              {groups.map((g) => (
                <Link key={g.id} href={href({ groupe: g.id })} className="inline-flex">
                  <Chip tap tone={g.id === groupId ? "sun" : "mint"}>
                    {g.name} · {g.count}
                  </Chip>
                </Link>
              ))}
              {editGroupsHref ? (
                <Link href={editGroupsHref} className="control flex h-9 items-center bg-white px-3 text-xs font-extrabold pressable" aria-label="Gérer mes groupes de soutien">
                  {groups.length ? t("Gérer", "Manage") : t("Créer un groupe", "Create a group")}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      <ChapterFilter
        chapters={chapters.map((c) => ({ ...c, href: href({ ...here, chapitre: c.code }) }))}
        currentCode={chapterCode}
        currentTitle={chapterTitle}
      />

      <div className="flex flex-col gap-5 xl:flex-row">
        <div className="card flex-1 overflow-x-auto p-0" data-tour="grid-table" tabIndex={0} role="region" aria-label={t("Grille de la classe", "Class grid")}>
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#f3efe6]">
                <th className="border-b-2 border-[#1a1a1f] px-3 py-3 text-left text-xs font-extrabold text-[#5c5a66]" colSpan={2}>
                  {t("Élève", "Student")}
                </th>
                <th className="border-b-2 border-[#1a1a1f] px-2 py-3 text-left text-xs font-extrabold text-[#5c5a66]">{t("Badge du chapitre", "Chapter badge")}</th>
                {competences.map((k) => (
                  <th key={k.code} className="border-b-2 border-[#1a1a1f] px-2 py-3 text-center text-xs font-extrabold leading-tight">
                    {k.title}
                  </th>
                ))}
                <th className="border-b-2 border-[#1a1a1f] px-2 py-3 text-center text-xs font-extrabold text-[#5c5a66]">{t("Cette sem.", "This week")}</th>
                {support ? <th className="border-b-2 border-[#1a1a1f] px-2 py-3 text-center text-xs font-extrabold text-[#5c5a66]">Depuis l'entrée</th> : null}
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const pieces = new Map(s.row.competences.map((k) => [k.code, k.pieces]));
                return (
                  <tr key={s.id} className="border-b border-[#e3ded4]">
                    <td className="py-2 pl-3">
                      <ChapterBadgeView chapter={s.row.progress} size={40} />
                    </td>
                    <td className="px-2 py-2 font-bold">
                      <Link href={studentHref(s.id)} className="flex min-h-11 items-center gap-2 hover:underline">
                        {s.first_name} {s.last_name.slice(0, 1)}.
                        {s.support ? <span className="text-[#5c5a66] text-xs">{s.support.classLabel ?? "sans classe"}</span> : null}
                      </Link>
                    </td>
                    <td className="px-2 py-2">
                      <span className="flex flex-wrap items-center gap-1">
                        {s.row.level ? <PalierBadge level={s.row.level} className={s.row.fallen ? "opacity-70" : ""} /> : <span className="inline-block rounded-full border-2 border-dashed border-[#1a1a1f] px-2.5 py-1 text-xs text-[#5c5a66]">{t("jamais joué", "never played")}</span>}
                        {s.row.fallen ? <span className="rounded-full border-2 border-[#1a1a1f] bg-[#ff7a1a] px-1.5 py-px text-[11px] font-extrabold">{t("un cran perdu", "one level lost")}</span> : null}
                      </span>
                    </td>
                    {competences.map((k) => {
                      const got = pieces.get(k.code) ?? 0;
                      return (
                        <td key={k.code} className="px-2 py-2">
                          <span className="flex flex-col items-center gap-1">
                            <Gauge done={got} total={2} level={s.row.building ?? "explorateur"} className="w-12" />
                            <span className={`text-[11px] font-extrabold ${got === 2 ? "" : "text-[#5c5a66]"}`}>{got}</span>
                          </span>
                        </td>
                      );
                    })}
                    <td className={`px-2 py-2 text-center text-xs font-bold ${s.sessionsThisWeek === 0 ? "text-[#e5484d]" : "text-[#5c5a66]"}`}>
                      {t(`${s.sessionsThisWeek} session${s.sessionsThisWeek > 1 ? "s" : ""}`, `${s.sessionsThisWeek} session${s.sessionsThisWeek === 1 ? "" : "s"}`)}
                    </td>
                    {s.support ? <SinceJoined {...s.support} /> : null}
                  </tr>
                );
              })}
              {students.length === 0 ? (
                <tr>
                  <td colSpan={competences.length + (support ? 5 : 4)} className="text-[#5c5a66] p-6 text-center font-bold">
                    {support ? "Aucun élève dans ce groupe pour l'instant." : "Aucun élève dans cette classe."}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t-2 border-[#1a1a1f] bg-[#f3efe6] px-4 py-3 text-xs font-extrabold">
            <span>{t("Palier", "Level")}</span>
            {paliers.slice(1).map((p) => (
              <PalierBadge key={p} level={p} />
            ))}
            <span className="text-[#5c5a66]">{t("Sous chaque compétence : les morceaux du palier en construction, 2 pour une part pleine.", "Under each skill: pieces of the level being built, 2 fill a part.")}</span>
          </div>
        </div>

        <aside aria-label={t("Résumé de la classe", "Class summary")} className="flex w-full flex-col gap-4 xl:w-80">
          <div className="card flex flex-col gap-2 p-4">
            <h2 className="font-display text-lg">{t("Ont du mal", "Struggling")}</h2>
            {struggling.length ? (
              <ul className="text-sm font-bold">
                {struggling.slice(0, 8).map((s) => (
                  <li key={s.id} className="flex min-h-11 items-center gap-1">
                    <Link href={studentHref(s.id)} className="inline-flex min-h-11 items-center hover:underline">
                      {s.first_name} {s.last_name.slice(0, 1)}.
                    </Link>
                    <span className="text-[#5c5a66]">· {s.sessionsThisWeek === 0 ? t("aucune session", "no session") : t("pas encore de badge", "no badge yet")}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[#5c5a66] text-sm font-bold">{t("Personne pour l'instant.", "Nobody for now.")}</p>
            )}
          </div>
          <div className="card flex flex-col gap-2 p-4">
            <h2 className="font-display text-lg">{t("Ont le badge", "Have the badge")}</h2>
            {mastering.length ? (
              <ul className="text-sm font-bold">
                {mastering.map((s) => (
                  <li key={s.id} className="flex min-h-11 items-center">
                    <Link href={studentHref(s.id)} className="inline-flex min-h-11 items-center hover:underline">
                      {s.first_name} {s.last_name.slice(0, 1)}.
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[#5c5a66] text-sm font-bold">{t("Pas encore, ça vient.", "Not yet, it's coming.")}</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

/** Ce que l'élève a fait depuis son entrée dans le groupe : l'effet du soutien, pas la semaine en cours. */
function SinceJoined({ joinedAt, gained, lost, sessions }: NonNullable<GridStudent["support"]>) {
  const day = new Date(joinedAt).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  return (
    <td className="whitespace-nowrap px-2 py-2 text-center text-xs font-bold">
      <span className="flex flex-col items-center gap-0.5 leading-tight">
        <span>
          {gained ? <span>+{gained} cran{gained > 1 ? "s" : ""}</span> : <span className="text-[#5c5a66]">aucun cran</span>}
          {lost ? <span className="text-[#e5484d]"> · −{lost}</span> : null}
        </span>
        <span className={sessions ? "text-[#5c5a66]" : "text-[#e5484d]"}>
          {sessions} session{sessions > 1 ? "s" : ""}
        </span>
        <span className="text-[#5c5a66] text-[11px]">depuis le {day}</span>
      </span>
    </td>
  );
}
