/* Ported from tanpi (src/lib/badges/palier.ts), read-only copy for the showroom demo. */
/*
 * Les six paliers d'un badge. Dans le code comme dans l'interface, un palier porte son nom : les entiers 0 à 5
 * ne survivent qu'à la frontière avec ce qui est stocké (colonne `level` des tentatives, des modèles et du
 * contenu JSON), où `palierFromLevel` et `levelOfPalier` font la traduction.
 */
import { t } from "@/app/demos/tanpi/_tanpi/i18n";

export type Palier ="curieux" | "novice" | "apprenti" | "confirme" | "expert" | "explorateur";

/** Du plus bas au plus haut : l'index est le niveau stocké. */
export const paliers: Palier[] = ["curieux", "novice", "apprenti", "confirme", "expert", "explorateur"];

const labels: Record<Palier, [string, string]> = {
  curieux: ["Curieux", "Curious"],
  novice: ["Novice", "Novice"],
  apprenti: ["Apprenti", "Apprentice"],
  confirme: ["Confirmé", "Confirmed"],
  expert: ["Expert", "Expert"],
  explorateur: ["Explorateur", "Explorer"],
};

export function palierIndex(palier: Palier): number {
  return paliers.indexOf(palier);
}

/** Le palier suivant, ou null au sommet (Explorateur). */
export function nextPalier(palier: Palier): Palier | null {
  return paliers[palierIndex(palier) + 1] ?? null;
}

export function palierLabel(palier: Palier): string {
  return t(...labels[palier]);
}

/** Frontière avec le stockage : un entier hors bornes est ramené dans 0..5. */
export function palierFromLevel(level: number): Palier {
  const i = Math.round(level);
  if (i <= 0) return "curieux";
  if (i >= paliers.length) return "explorateur";
  return paliers[i];
}

/** Frontière avec le stockage : 0 pour Curieux, 5 pour Explorateur. */
export function levelOfPalier(palier: Palier): number {
  return palierIndex(palier);
}
