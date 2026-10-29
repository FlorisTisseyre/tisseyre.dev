/* Ported from tanpi (src/lib/badges/rules.ts), read-only copy for the showroom demo. */
/*
 * Les règles d'un badge : comment il se remplit, comment il se gagne, combien de temps il tient.
 * Tout est pur et les dates sont injectées (`today` au format AAAA-MM-JJ, `now` en Date) : aucune
 * fonction d'ici ne lit l'horloge.
 */
import { isConstructed } from "@/app/demos/tanpi/_tanpi/lib/exercises/types";
import { levelOfPalier, nextPalier, palierIndex, paliers, type Palier } from "./palier";
import type { Attempt, ChapterBadge } from "./types";

/** Durée de vie du premier badge, et de celui qu'on a laissé se fissurer. */
export const BASE_INTERVAL_DAYS = 4;
/** Plafond du doublement : 4, 8, 16, 32, 64, 128 jours, de quoi tenir une année scolaire. */
export const MAX_INTERVAL_DAYS = 128;
/** Bonnes réponses sans indice dans la journée sur le chapitre pour renforcer son badge. */
export const REINFORCE_THRESHOLD = 2;
/*
 * Un cran perdu dès le jour d'expiration dépassé, puis un de plus tous les quatorze jours. Deux semaines
 * de vacances coûtent au plus un cran, un trimestre d'abandon coûte tout ce qui était au-dessus de Novice.
 */
export const DEMOTION_STEP_DAYS = 14;
/*
 * On ne redescend jamais sous Novice : Curieux dit « a fini une session », c'est un fait, pas une
 * compétence, et le retirer serait faux. Un badge au plancher garde son échéance et se renforce comme
 * les autres — sans quoi les révisions de fin de session ne serviraient plus à rien en début d'année,
 * quand tout le monde est Novice — mais il ne risque plus de cran : c'est `daysBeforeDemotion` qui se
 * tait sur lui, pas `daysLeft`.
 */
export const DEMOTION_FLOOR: Palier = "novice";

const DAY = 86_400_000;

/** Minuit local du jour d'une date, en ISO : la borne des requêtes « aujourd'hui ». */
export function startOfDay(d: Date): string {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString();
}

/** Jour calendaire local d'une date, au format AAAA-MM-JJ. */
export function isoDay(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDays(today: string, days: number): Date {
  const [y, m, d] = today.split("-").map(Number);
  return new Date(y, m - 1, d + days);
}

/** Badge d'un chapitre jamais joué : Curieux n'est pas encore donné, rien n'est acquis. */
export function newBadge(chapterCode: string): ChapterBadge {
  return { chapterCode, level: "curieux", fills: {}, levelGainedOn: null, intervalDays: BASE_INTERVAL_DAYS, expiresAt: null, reinforcedOn: null, peakLevel: "curieux", seenLevel: "curieux", forcedLevel: null };
}

/** Ce que l'élève et la prof voient : le palier forcé s'il y en a un, sinon le palier gagné. */
export function displayedLevel(badge: ChapterBadge): Palier {
  return badge.forcedLevel ?? badge.level;
}

/** Badge acquis : Novice ou plus. Curieux n'est pas un badge à faire vivre. */
export function isAcquired(badge: ChapterBadge | null | undefined): boolean {
  return !!badge && palierIndex(displayedLevel(badge)) >= 1;
}

/** Le palier en construction : le suivant de celui qui est affiché. Novice si rien, rien au sommet. */
export function nextLevel(badge: ChapterBadge | null | undefined): Palier | null {
  if (!badge) return "novice";
  return nextPalier(displayedLevel(badge));
}

/*
 * Échéance passée. Au-dessus du plancher cela ne dure jamais : le cran tombe et l'échéance est replacée.
 * Il ne reste donc que le badge au plancher, qui ne perd plus rien mais demande une révision — c'est le
 * seul cas où la pièce se montre encore fendue, le temps d'une session.
 */
export function isLate(badge: ChapterBadge | null | undefined, now: Date): boolean {
  return !!badge?.expiresAt && badge.expiresAt.getTime() < now.getTime();
}

/** Le plus bas où ce badge peut tomber : Novice, ou le palier que la prof a posé s'il est plus haut. */
export function demotionFloor(badge: ChapterBadge): number {
  return Math.max(palierIndex(DEMOTION_FLOOR), badge.forcedLevel ? palierIndex(badge.forcedLevel) : 0);
}

/** Crans perdus depuis l'échéance, plancher non compris : un dès le jour dépassé, un tous les quatorze jours ensuite. */
export function demotedLevels(badge: ChapterBadge | null | undefined, now: Date): number {
  if (!badge?.expiresAt || !isAcquired(badge)) return 0;
  const late = now.getTime() - badge.expiresAt.getTime();
  if (late <= 0) return 0;
  const crans = 1 + Math.floor(late / (DEMOTION_STEP_DAYS * DAY));
  return Math.min(crans, palierIndex(badge.level) - demotionFloor(badge));
}

export type DemotionResult = { badge: ChapterBadge; lost: number; from: Palier };

/*
 * Le temps passé appliqué au badge. C'est une matérialisation, pas une décision : le palier affiché est
 * déjà celui-là depuis l'échéance, qu'on l'écrive ou non. Toute lecture passe par ici, si bien que le
 * reste du moteur ne voit jamais qu'un badge à jour et ignore tout du déclassement.
 *
 * L'échéance suivante se déduit de l'ancienne (`+ lost × quatorze jours`) et non de maintenant : sinon
 * un élève absent six mois repartirait pour deux semaines à chaque fois qu'on regarde son badge. Arrivé
 * au plancher, l'échéance tombe — il n'y a plus rien à perdre, et un badge stable ne se réécrit pas.
 */
export function settleDemotion(badge: ChapterBadge, now: Date): DemotionResult {
  const lost = demotedLevels(badge, now);
  const from = badge.level;
  if (lost <= 0) return { badge, lost: 0, from };
  const level = paliers[palierIndex(badge.level) - lost];
  const expiresAt = new Date((badge.expiresAt as Date).getTime() + lost * DEMOTION_STEP_DAYS * DAY);
  return { badge: { ...badge, level, fills: {}, intervalDays: BASE_INTERVAL_DAYS, expiresAt }, lost, from };
}

/** Jours avant l'échéance ; 0 ou moins = échéance passée ; null = pas de badge à faire vivre. */
export function daysLeft(badge: ChapterBadge | null | undefined, now: Date): number | null {
  if (!badge?.expiresAt) return null;
  return Math.ceil((badge.expiresAt.getTime() - now.getTime()) / DAY);
}

/** Ce badge ne peut plus rien perdre : il est au plancher. */
export function atDemotionFloor(badge: ChapterBadge): boolean {
  return palierIndex(badge.level) <= demotionFloor(badge);
}

/** Jours avant de perdre un cran ; null quand il n'y a plus de cran à perdre — on n'annonce pas une menace qui n'existe pas. */
export function daysBeforeDemotion(badge: ChapterBadge | null | undefined, now: Date): number | null {
  if (!badge || atDemotionFloor(badge)) return null;
  return daysLeft(badge, now);
}

export type ReinforceResult = { badge: ChapterBadge; reinforced: boolean };

/*
 * Renforcement, une fois par jour calendaire. Compter les bonnes réponses sans indice de la journée est
 * le travail de l'appelant (elles sont en base, tous slots confondus) : ici on ne décide que de l'effet.
 * `maybeReinforce` applique le seuil pour ceux qui ont déjà le compte sous la main.
 */
export function reinforce(badge: ChapterBadge, today: string): ReinforceResult {
  if (!isAcquired(badge) || badge.reinforcedOn === today) return { badge, reinforced: false };
  // Échéance dépassée au plus tard ce matin : on repart de zéro. Sinon la durée de vie double.
  const late = !badge.expiresAt || badge.expiresAt.getTime() <= addDays(today, 0).getTime();
  const intervalDays = late ? BASE_INTERVAL_DAYS : Math.min(MAX_INTERVAL_DAYS, badge.intervalDays * 2);
  return { badge: { ...badge, intervalDays, expiresAt: addDays(today, intervalDays), reinforcedOn: today }, reinforced: true };
}

export function maybeReinforce(badge: ChapterBadge, goodAnswersToday: number, today: string): ReinforceResult {
  if (goodAnswersToday < REINFORCE_THRESHOLD) return { badge, reinforced: false };
  return reinforce(badge, today);
}

/** Curieux : donné à la fin de la première session terminée sur le chapitre, quel que soit le résultat. */
export function grantCurieux(badge: ChapterBadge | null | undefined, chapterCode: string): ChapterBadge {
  return badge ?? newBadge(chapterCode);
}

export type ApplyResult = { badge: ChapterBadge; earnedPiece: boolean; levelGained: Palier | null; reinforced: boolean };

/*
 * Une tentative appliquée au badge. Une bonne réponse sans indice ni tuteur, sur un exercice du chapitre
 * au niveau du palier en construction, remplit un morceau de la part de sa compétence ; le deuxième
 * morceau d'une part demande une forme construite. Erreur, indice, tuteur : rien, jamais de retrait.
 * Quand les K parts sont pleines, le palier est acquis et le jour compte comme un renforcement.
 */
export function applyAttempt(badge: ChapterBadge, attempt: Attempt, today: string, competenceCodes: string[]): ApplyResult {
  const none: ApplyResult = { badge, earnedPiece: false, levelGained: null, reinforced: false };
  const building = nextLevel(badge);
  if (!building || attempt.slot !== "chapter" || !competenceCodes.length) return none;
  if (!attempt.correct || attempt.hintUsed || attempt.tutorUsed) return none;
  // Un exercice plus facile que le palier visé ne prouve rien ; un Repli plus difficile, si.
  if (attempt.level < levelOfPalier(building)) return none;
  if (!competenceCodes.includes(attempt.competenceCode)) return none;

  const before = badge.fills[attempt.competenceCode] ?? 0;
  if (before >= 2) return none;
  if (before === 1 && !isConstructed(attempt.kind)) return none;

  const fills = { ...badge.fills, [attempt.competenceCode]: (before + 1) as 0 | 1 | 2 };
  const full = competenceCodes.every((code) => (fills[code] ?? 0) >= 2);
  if (!full) return { badge: { ...badge, fills }, earnedPiece: true, levelGained: null, reinforced: false };

  // Le palier forcé par la prof est dépassé : il n'a plus de raison d'être. Le jour compte comme un renforcement.
  const higher = palierIndex(building) > palierIndex(badge.peakLevel);
  const gained = { ...badge, level: building, forcedLevel: null, fills: {}, levelGainedOn: today, peakLevel: higher ? building : badge.peakLevel, seenLevel: building };
  const { badge: after, reinforced } = reinforce(gained, today);
  return { badge: after, earnedPiece: true, levelGained: building, reinforced };
}
