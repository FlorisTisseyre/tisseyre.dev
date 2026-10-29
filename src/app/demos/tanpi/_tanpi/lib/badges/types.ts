/* Ported from tanpi (src/lib/badges/types.ts), read-only copy for the showroom demo. */
import type { ExerciseKind } from "@/app/demos/tanpi/_tanpi/lib/exercises/types";
import type { Palier } from "./palier";

/** Rôle d'un exercice dans une session : le chapitre choisi, une révision d'un autre badge, une découverte. */
export type SessionSlot = "chapter" | "revision" | "discovery";

/** Mode d'une session : la vraie session du chapitre (8 + 2), ou une découverte (3 exercices). */
export type SessionMode = "chapter" | "discovery";

/** Le badge d'un chapitre pour un élève : ligne absente = chapitre jamais joué. */
export type ChapterBadge = {
  chapterCode: string;
  /** Palier acquis ; « curieux » = première session terminée. */
  level: Palier;
  /** Morceaux gagnés sur le palier en construction, par compétence. */
  fills: Record<string, 0 | 1 | 2>;
  /** Date du dernier palier gagné. */
  levelGainedOn: string | null;
  intervalDays: number;
  expiresAt: Date | null;
  reinforcedOn: string | null;
  /** Plus haut palier jamais acquis : ce qui a été perdu ne s'invente pas après coup. */
  peakLevel: Palier;
  /** Palier que l'élève a vu la dernière fois : en dessous, il y a une perte à lui annoncer. */
  seenLevel: Palier;
  /** Palier posé par la prof : il remplace `level` à l'affichage et le remplissage continue au-dessus. */
  forcedLevel: Palier | null;
};

/** Une tentative telle qu'elle est enregistrée, vue par le moteur. */
export type Attempt = {
  competenceCode: string;
  /** Niveau stocké de l'exercice servi (1 à 5). */
  level: number;
  kind: ExerciseKind | string;
  correct: boolean;
  hintUsed?: boolean;
  tutorUsed?: boolean;
  slot: SessionSlot;
};
