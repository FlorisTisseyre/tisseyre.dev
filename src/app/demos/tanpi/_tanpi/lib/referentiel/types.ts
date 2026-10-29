/* Ported from tanpi (src/lib/referentiel/types.ts), read-only copy for the showroom demo. */
export type Programme = "2020" | "2025" | "2026";
/** Niveau de classe d'un chapitre du référentiel. */
export type Niveau = "6e" | "5e" | "4e" | "3e";
/** Les années servies, de la plus ancienne à la plus récente : c'est l'ordre qui dit « avant » et « après ». */
export const niveaux: Niveau[] = ["6e", "5e", "4e", "3e"];
/** Les cinq thèmes du programme officiel de cycle 4, où se rangent aussi les domaines de la 6e (fin du cycle 3). */
export type Theme = "nombres" | "donnees" | "grandeurs" | "geometrie" | "algo";

export const themeLabels: Record<Theme, string> = {
  nombres: "Nombres et calculs",
  donnees: "Organisation et gestion de données, fonctions",
  grandeurs: "Grandeurs et mesures",
  geometrie: "Espace et géométrie",
  algo: "Algorithmique et programmation",
};

export type CompetenceDef = {
  /** Identifiant stable, ex. "4e.pythagore.hypotenuse". Ne jamais renommer : les résultats des élèves y sont rattachés. */
  code: string;
  /** Formulation courte pour l'élève. */
  title: string;
  /** Texte officiel (attendus de fin d'année 2020 ou objectifs d'apprentissage 2026). */
  official: string;
};

export type ChapterDef = {
  code: string;
  programme: Programme;
  niveau: Niveau;
  theme: Theme;
  title: string;
  competences: CompetenceDef[];
};
