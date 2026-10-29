/* Ported from tanpi (src/lib/badges/progress.ts), read-only copy for the showroom demo. */
/*
 * Traduction d'un badge en ce que la page de progression affiche. Seul endroit où l'on passe des
 * morceaux (0, 1 ou 2 par compétence) aux parts remplies (0, 0,5 ou 1) attendues par le badge dessiné.
 */
import type { ChapterProgress } from "@/app/demos/tanpi/_tanpi/components/student/ProgressionView";
import type { ChapterDef, Niveau } from "@/app/demos/tanpi/_tanpi/lib/referentiel";
import { atDemotionFloor, daysLeft, displayedLevel } from "./rules";
import type { ChapterBadge } from "./types";

export type ChapterStatus = ChapterProgress["status"];

/** `year` = année de programme de l'élève : un chapitre d'une autre année porte sa pastille. */
export function toChapterProgress(chapter: ChapterDef, badge: ChapterBadge | undefined, status: ChapterStatus, now: Date, year?: Niveau): ChapterProgress {
  return {
    code: chapter.code,
    title: chapter.title,
    theme: chapter.theme,
    k: chapter.competences.length,
    status,
    level: badge ? displayedLevel(badge) : null,
    peak: badge ? badge.peakLevel : null,
    fills: chapter.competences.map((k) => (badge?.fills[k.code] ?? 0) / 2),
    daysLeft: daysLeft(badge, now),
    atFloor: badge ? atDemotionFloor(badge) : false,
    otherYear: year && chapter.niveau !== year ? chapter.niveau : undefined,
  };
}

/** Les chapitres vus par la page de progression : statut calculé pour l'élève et badge de l'élève. */
export function toChapterProgressList(chapters: ChapterDef[], badges: ChapterBadge[], status: Record<string, ChapterStatus>, now: Date, year?: Niveau): ChapterProgress[] {
  const byCode = new Map(badges.map((b) => [b.chapterCode, b]));
  return chapters.map((c) => toChapterProgress(c, byCode.get(c.code), status[c.code] ?? "not_started", now, year));
}
