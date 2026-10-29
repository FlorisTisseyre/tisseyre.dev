/* Ported from tanpi (src/lib/exercises/types.ts), read-only copy for the showroom demo. */
import type { FigureSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";

export type PalierLevel = 1 | 2 | 3 | 4 | 5;

export type ExerciseMeta = {
  id: string;
  competence: string;
  level: PalierLevel;
  /** Habillage : intérêt personnel, monde réel, ou absent (exercice nu). */
  context?: string;
  hint?: string;
  /** Figure montrée avec l'énoncé, quelle que soit la forme (src/lib/figures). */
  figure?: FigureSpec;
  explanation?: string;
  /** « Et aussi… » : où la même maths sert ailleurs. */
  alsoUsedFor?: string;
};

export type Choice = { id: string; label: string };

export type QcmExercise = {
  kind: "qcm";
  statement: string;
  choices: Choice[];
  answerId: string;
};

export type NumericExercise = {
  kind: "numeric";
  statement: string;
  unit?: string;
  answer: number;
  /** Tolérance absolue acceptée (arrondi). */
  tolerance?: number;
};

export type TrueFalseExercise = {
  kind: "true-false";
  statement: string;
  claim: string;
  answer: boolean;
  askJustification: boolean;
};

export type MatchExercise = {
  kind: "match";
  statement: string;
  left: Choice[];
  right: Choice[];
  /** leftId -> rightId */
  pairs: Record<string, string>;
};

export type OrderExercise = {
  kind: "order";
  statement: string;
  /** Étapes dans l'ordre présenté (mélangé). */
  steps: Choice[];
  correctOrder: string[];
};

export type FillBlanksExercise = {
  kind: "fill-blanks";
  statement: string;
  /** Texte avec des trous notés {{id}}. */
  template: string;
  blanks: { id: string; answer: string; options: string[] }[];
};

export type FindErrorExercise = {
  kind: "find-error";
  statement: string;
  lines: Choice[];
  wrongLineId: string;
  askWhy: boolean;
};

export type OpenExercise = {
  kind: "open";
  statement: string;
  /** Points que la correction IA vérifie, montrés après validation. */
  rubric: string[];
};

export type FigureExercise = {
  kind: "figure";
  statement: string;
  shape: "triangle-rectangle";
  targets: Choice[];
  answerId: string;
};

export type MentalExercise = {
  kind: "mental";
  items: { prompt: string; answer: number }[];
  secondsPerItem: number;
};

export type ScratchExercise = {
  kind: "scratch";
  statement: string;
  /** Blocs affichés ; une chaîne "__" est le trou à compléter. */
  blocks: string[];
  options: string[];
  answer: string;
};

export type ExerciseBody =
  | QcmExercise
  | NumericExercise
  | TrueFalseExercise
  | MatchExercise
  | OrderExercise
  | FillBlanksExercise
  | FindErrorExercise
  | OpenExercise
  | FigureExercise
  | MentalExercise
  | ScratchExercise;

export type ExerciseKind = ExerciseBody["kind"];

export type Exercise = ExerciseMeta & ExerciseBody;

export type Answer =
  | { kind: "qcm"; choiceId: string }
  | { kind: "numeric"; value: number | null }
  | { kind: "true-false"; value: boolean | null; justification: string }
  | { kind: "match"; pairs: Record<string, string> }
  | { kind: "order"; order: string[] }
  | { kind: "fill-blanks"; values: Record<string, string> }
  | { kind: "find-error"; lineId: string | null; why: string }
  | { kind: "open"; text: string }
  | { kind: "figure"; targetId: string | null }
  /** `done` : le chrono est allé au bout de la série. Un item sauté vaut `null`, pas « pas encore répondu ». */
  | { kind: "mental"; values: (number | null)[]; done: boolean }
  | { kind: "scratch"; value: string | null };

/**
 * Les quatre crans du correcteur, du plus sévère au plus clément, plus `pending` le temps que la
 * correction IA revienne. `correct_with_gap` donne le morceau : il ne manque qu'un détail de
 * rédaction. `almost` ne le donne pas tout de suite : l'élève a compris, mais il manque trop pour
 * conclure, alors on lui pose une question complémentaire et c'est sa réponse qui tranche.
 */
export type VerdictStatus = "incorrect" | "almost" | "correct_with_gap" | "correct" | "pending";

/** Les crans qui accordent le morceau, une fois la question complémentaire éventuellement passée. */
export function isEarned(status: VerdictStatus): boolean {
  return status === "correct" || status === "correct_with_gap";
}

/**
 * Ce qu'un verdict donne à la barre de progression (`ExerciseMark` dans `ExerciseBar.tsx`) : gagné,
 * raté, ou encore en attente d'un tranchage — un `almost` pas encore répondu compte comme `pending`,
 * au même titre qu'une correction IA pas revenue.
 */
export function markFor(status: VerdictStatus): "ok" | "ko" | "pending" {
  if (status === "incorrect") return "ko";
  if (isEarned(status)) return "ok";
  return "pending";
}

export type Verdict = {
  status: VerdictStatus;
  /** Pour les formes à plusieurs sous-réponses : détail par item. */
  details?: Record<string, boolean>;
};

/*
 * Formes « construites » : l'élève produit la réponse. Les autres sont devinables (on choisit parmi
 * des propositions). Un vrai/faux se réussit une fois sur deux au hasard, un QCM une fois sur quatre :
 * le deuxième morceau d'une part ne se gagne donc que sur une forme construite.
 */
export const constructedKinds: readonly ExerciseKind[] = ["numeric", "mental", "fill-blanks", "match", "order", "open", "scratch"];

export function isConstructed(kind: string): boolean {
  return (constructedKinds as readonly string[]).includes(kind);
}

export const kindLabels: Record<ExerciseKind, string> = {
  qcm: "QCM",
  numeric: "Réponse numérique",
  "true-false": "Vrai ou faux justifié",
  match: "Associer",
  order: "Ordonner les étapes",
  "fill-blanks": "Texte à trous",
  "find-error": "Trouve l'erreur",
  open: "Problème rédigé",
  figure: "Figure interactive",
  mental: "Calcul mental chrono",
  scratch: "Script à compléter",
};
