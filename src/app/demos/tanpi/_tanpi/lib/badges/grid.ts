/* Ported from tanpi (src/lib/badges/grid.ts), read-only copy for the showroom demo. */
/*
 * Ce que les écrans prof lisent d'un badge. Il n'y a plus de palier par compétence : le niveau d'une
 * compétence est celui du badge de son chapitre, et ce qui la distingue de ses voisines, ce sont ses
 * morceaux au palier en construction (0, 1 ou 2).
 */
import type { ChapterProgress } from "@/app/demos/tanpi/_tanpi/components/student/ProgressionView";
import type { ChapterDef, Niveau } from "@/app/demos/tanpi/_tanpi/lib/referentiel";
import { palierIndex, type Palier } from "./palier";
import { toChapterProgress, type ChapterStatus } from "./progress";
import { displayedLevel, nextLevel } from "./rules";
import type { ChapterBadge } from "./types";

export type CompetencePieces = { code: string; title: string; pieces: 0 | 1 | 2 };

export type ChapterRow = {
  /** Le chapitre tel que la tuile et le badge l'affichent, comme côté élève. */
  progress: ChapterProgress;
  /** Palier affiché (forcé s'il y en a un) ; null tant que le chapitre n'a jamais été joué. */
  level: Palier | null;
  /*
   * Plus haut palier jamais atteint ; null si le chapitre n'a jamais été joué. Il se lit à côté du palier
   * courant : un badge redescendu pendant les vacances n'est pas une baisse de niveau, et un bulletin qui
   * lirait le seul palier du jour se tromperait sur l'élève.
   */
  peak: Palier | null;
  /** Palier que les morceaux remplissent ; null au sommet. */
  building: Palier | null;
  /** Un cran est tombé faute de révision : le palier est sous le sommet atteint. */
  fallen: boolean;
  competences: CompetencePieces[];
  /** Morceaux gagnés et morceaux du palier en construction (2 par compétence). */
  done: number;
  total: number;
};

/** `year` = année de programme de l'élève : un chapitre d'une autre année porte sa pastille, comme chez l'élève. */
export function chapterRow(chapter: ChapterDef, badge: ChapterBadge | undefined, status: ChapterStatus, now: Date, year?: Niveau): ChapterRow {
  const competences: CompetencePieces[] = chapter.competences.map((k) => ({ code: k.code, title: k.title, pieces: badge?.fills[k.code] ?? 0 }));
  return {
    progress: toChapterProgress(chapter, badge, status, now, year),
    level: badge ? displayedLevel(badge) : null,
    peak: badge ? badge.peakLevel : null,
    building: nextLevel(badge),
    fallen: !!badge && palierIndex(badge.peakLevel) > palierIndex(displayedLevel(badge)),
    competences,
    done: competences.reduce((s, k) => s + k.pieces, 0),
    total: 2 * competences.length,
  };
}

/** Les chapitres d'une année pour un élève : la fiche élève les montre tous, la grille n'en garde qu'un. */
export function chapterRows(chapters: ChapterDef[], badges: ChapterBadge[], status: Record<string, ChapterStatus>, now: Date, year?: Niveau): ChapterRow[] {
  const byCode = new Map(badges.map((b) => [b.chapterCode, b]));
  return chapters.map((c) => chapterRow(c, byCode.get(c.code), status[c.code] ?? "not_started", now, year));
}

/** Badge acquis : Novice ou plus. Curieux dit seulement qu'une première session est passée. */
export function isAcquiredRow(row: ChapterRow): boolean {
  return row.level !== null && row.level !== "curieux";
}

/** Un élève dans la grille de classe : son activité de la semaine et sa ligne sur le chapitre affiché. */
export type TalliedStudent = { sessionsThisWeek: number; row: ChapterRow };

/*
 * Les trois encarts de la grille de classe. Ils tiennent à un seul « badge acquis », le même que la colonne
 * « Badge du chapitre » : un seuil plus haut pour « Ont le badge » (Confirmé) laissait l'encart vide alors
 * que des badges s'affichaient juste à côté, et « en difficulté » devenait son complément faux.
 */
export function classTallies<S extends TalliedStudent>(students: S[]): { active: number; struggling: S[]; mastering: S[] } {
  return {
    active: students.filter((s) => s.sessionsThisWeek > 0).length,
    struggling: students.filter((s) => s.sessionsThisWeek === 0 || !isAcquiredRow(s.row)),
    mastering: students.filter((s) => isAcquiredRow(s.row)),
  };
}
