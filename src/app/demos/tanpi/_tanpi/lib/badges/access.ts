/* Ported from tanpi (src/lib/badges/access.ts), read-only copy for the showroom demo. */
/*
 * Qui a le droit de jouer quel chapitre. Un chapitre en cours ou vu est toujours ouvert ; un chapitre pas
 * encore vu en classe l'est aussi, mais l'élève ne peut pas en ouvrir dix à la fois : au plus trois chantiers
 * d'avance en même temps, tant qu'ils ne sont pas Confirmé. Pur : un statut par chapitre et les badges.
 */
import { palierIndex, type Palier } from "./palier";
import type { ChapterStatus } from "./progress";
import { displayedLevel } from "./rules";
import type { ChapterBadge } from "./types";

/** Chantiers d'avance ouverts en même temps : au-delà, un nouveau chapitre en avance attend son tour. */
export const MAX_AHEAD_CHANTIERS = 3;

/** Palier à atteindre sur un chantier d'avance pour qu'il libère la place. */
export const CHANTIER_TARGET: Palier = "confirme";

export type ChapterAccess =
  | { open: true }
  | {
      open: false;
      /** Les chantiers d'avance à pousser jusqu'à Confirmé, dans l'ordre des badges reçus. */
      finishFirst: string[];
    };

/*
 * Un chapitre est « en avance » tant que la classe ne l'a pas commencé. Le statut couvre tout le
 * référentiel (`studentChapterStatus`) : un chapitre d'une année précédente y vaut `done`, une année
 * suivante `not_started`. Le repli ne sert donc qu'à un code inconnu, qu'il traite comme en avance.
 */
export function isAhead(chapterCode: string, status: Record<string, ChapterStatus>): boolean {
  return (status[chapterCode] ?? "not_started") === "not_started";
}

/** Commencé = au moins un morceau gagné : un palier acquis, ou une part entamée. Curieux seul ne compte pas. */
function isStarted(badge: ChapterBadge): boolean {
  return palierIndex(displayedLevel(badge)) >= 1 || Object.values(badge.fills).some((f) => f > 0);
}

function isChantier(badge: ChapterBadge, status: Record<string, ChapterStatus>): boolean {
  return isAhead(badge.chapterCode, status) && isStarted(badge) && palierIndex(displayedLevel(badge)) < palierIndex(CHANTIER_TARGET);
}

/** Les chapitres en avance déjà commencés et pas encore Confirmé : ceux qui occupent la place. */
export function aheadChantiers(status: Record<string, ChapterStatus>, badges: ChapterBadge[]): string[] {
  return badges.filter((b) => isChantier(b, status)).map((b) => b.chapterCode);
}

/*
 * Accès d'un élève à un chapitre. Bloqué seulement s'il est en avance, pas encore commencé, et que trois
 * chantiers d'avance sont déjà ouverts : un chantier commencé reste toujours jouable, sinon on ne pourrait
 * jamais le mener jusqu'à Confirmé.
 */
export function chapterAccess(chapterCode: string, status: Record<string, ChapterStatus>, badges: ChapterBadge[]): ChapterAccess {
  if (!isAhead(chapterCode, status)) return { open: true };
  const badge = badges.find((b) => b.chapterCode === chapterCode);
  if (badge && isStarted(badge)) return { open: true };
  const chantiers = aheadChantiers(status, badges);
  if (chantiers.length < MAX_AHEAD_CHANTIERS) return { open: true };
  return { open: false, finishFirst: chantiers };
}
