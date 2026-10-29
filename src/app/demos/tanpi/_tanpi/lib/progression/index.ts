/* Ported from tanpi (src/lib/progression/index.ts), read-only copy for the showroom demo. */
import { t } from "@/app/demos/tanpi/_tanpi/i18n";
/*
 * Vocabulaire et groupement des chapitres d'une classe, partagés par l'écran de l'élève et ceux du
 * professeur. La référence est la progression de l'élève : « Vus en classe », « En cours », « À venir ».
 * Un seul endroit pour les libellés, sinon les deux côtés dérivent.
 */

export type ChapterStatus = "not_started" | "current" | "done";

/** Ordre d'affichage : ce qui est derrière, ce qui se joue, ce qui vient. */
export const chapterStatusOrder = ["done", "current", "not_started"] as const;

/** Titre d'un groupe de chapitres, tel que l'élève le lit. */
export const chapterGroupLabels = (): Record<ChapterStatus, string> => ({
  done: t("Vus en classe", "Seen in class"),
  current: t("En cours", "In progress"),
  not_started: t("À venir", "Coming up"),
});

/** Le même statut pour un chapitre seul : bouton, pastille, phrase. */
export const chapterStatusLabels: Record<ChapterStatus, string> = {
  done: "Vu en classe",
  current: "En cours",
  not_started: "À venir",
};

/** Statut d'un chapitre, date à laquelle la classe l'a pris, rang voulu par le prof. */
export type ChapterStatusInfo = { status: ChapterStatus; changedAt?: string | null; position?: number | null };

export type ChapterGroup<T> = { status: ChapterStatus; title: string; chapters: T[] };

/** Ligne de `class_chapters` telle que les pages la lisent. */
export type ClassChapterRow = {
  chapter_code: string;
  status: ChapterStatus;
  started_at?: string | null;
  updated_at?: string | null;
};

/**
 * Ligne de `class_chapter_order`. L'ordre vit dans sa propre table : un chapitre « à venir » n'a pas
 * de ligne dans `class_chapters`, et lui en fabriquer une pour lui donner un rang ferait croire à une
 * progression saisie. Ici, un rang ne dit rien du statut.
 */
export type ChapterOrderRow = { chapter_code: string; position: number };

/**
 * Date de changement de statut : un chapitre en cours a la sienne (`started_at`), les autres suivent
 * `updated_at`. Sert à ranger les groupes du plus ancien au plus récent.
 */
export function chapterChangedAtMap(rows: readonly ClassChapterRow[] | null | undefined): Record<string, string | null> {
  return Object.fromEntries((rows ?? []).map((r) => [r.chapter_code, (r.status === "current" ? (r.started_at ?? r.updated_at) : r.updated_at) ?? null]));
}

/** Rangs de `class_chapter_order` : ce que le prof a réglé au glisser-déposer. Absent = ordre du référentiel. */
export function chapterPositionMap(rows: readonly ChapterOrderRow[] | null | undefined): Record<string, number> {
  return Object.fromEntries((rows ?? []).map((r) => [r.chapter_code, r.position]));
}

/**
 * L'ordre du prof, unique pour toute l'application (prof et élève, « À venir » compris).
 *
 * `chapters` arrive dans l'ordre du référentiel. Un chapitre qui a une position s'y range ; un
 * chapitre sans position reste collé à celui qui le précède dans le référentiel, pour qu'un chapitre
 * jamais déplacé (ou ajouté au référentiel après coup) ne saute pas en bout de liste. Sans aucune
 * position, l'ordre rendu est exactement celui du référentiel.
 */
export function sortChapters<T extends { code: string }>(chapters: readonly T[], positionOf: (code: string) => number | null | undefined): T[] {
  const rank = new Map<string, number>();
  let last = Number.NEGATIVE_INFINITY;
  for (const c of chapters) {
    const p = positionOf(c.code);
    if (p !== null && p !== undefined) last = p;
    rank.set(c.code, last);
  }
  return chapters
    .map((c, i) => ({ c, i }))
    .sort((a, b) => {
      const ra = rank.get(a.c.code) as number;
      const rb = rank.get(b.c.code) as number;
      return ra === rb ? a.i - b.i : ra - rb;
    })
    .map((x) => x.c);
}

function time(at: string | null | undefined): number {
  const t = at ? Date.parse(at) : Number.NaN;
  return Number.isNaN(t) ? Number.POSITIVE_INFINITY : t;
}

/**
 * Les trois groupes, dans l'ordre d'affichage. Dès que le prof a réglé un ordre, c'est lui qui
 * commande partout. Sinon « Vus en classe » et « En cours » vont du plus ancien au plus récent et
 * « À venir » garde l'ordre du référentiel, comme les chapitres sans date.
 */
export function groupChaptersByStatus<T extends { code: string }>(
  chapters: readonly T[],
  infoOf: (code: string) => ChapterStatusInfo | undefined,
): ChapterGroup<T>[] {
  const custom = chapters.some((c) => infoOf(c.code)?.position !== null && infoOf(c.code)?.position !== undefined);
  const ordered = custom ? sortChapters(chapters, (code) => infoOf(code)?.position) : chapters;
  return chapterStatusOrder.map((status) => {
    const list = ordered.filter((c) => (infoOf(c.code)?.status ?? "not_started") === status);
    if (!custom && status !== "not_started") list.sort((a, b) => time(infoOf(a.code)?.changedAt) - time(infoOf(b.code)?.changedAt));
    return { status, title: chapterGroupLabels()[status], chapters: list };
  });
}
