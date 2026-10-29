/* Ported from tanpi (src/components/prof/assiduite.ts), read-only copy for the showroom demo. */
/*
 * Hauteur des barres d'assiduité, en pourcentage de la carte.
 *
 * L'échelle est la semaine la plus chargée, avec 7 sessions au minimum pour qu'une semaine calme reste
 * basse. Une échelle fixe à 7 faisait sortir de la carte toute semaine au-delà. Le plancher à 12 % garde
 * une barre visible pour une semaine à une session ; une semaine vide garde ce plancher, en pointillés.
 */
export const WEEK_SCALE_MIN = 7;
const FLOOR = 12;

export function weeklyBarHeights(weeklySessions: number[]): number[] {
  const scale = Math.max(WEEK_SCALE_MIN, ...weeklySessions);
  return weeklySessions.map((n) => Math.max(FLOOR, (n / scale) * 100));
}
