/* Ported from tanpi (src/lib/figures/types.ts), read-only copy for the showroom demo. */
/**
 * Ce qu'un exercice montre, en plus de ce qu'il dit.
 *
 * Un élève visuel ne lit pas « un mur de 12 m, un assureur à 5 m du pied » : il voit un triangle.
 * Une figure est donc décrite par l'énoncé lui-même (champ `figure`), paramétrée comme le reste
 * d'une Gamme, et rendue en SVG. Neuf types couvrent le programme du collège ; aucun n'est propre
 * à un exercice, sinon il faudrait en écrire 7 568.
 *
 * Les nombres sont exprimés dans l'unité de l'énoncé : le rendu met à l'échelle, jamais l'auteur.
 */

export const figureColors = ["encre", "violet", "orange", "vert", "rouge", "bleu"] as const;
export type FigureColor = (typeof figureColors)[number];

/** Un point nommé sur une droite graduée. `inconnu` dessine « ? » au lieu de la valeur. */
export type GraduationPoint = { x: number; label?: string; couleur?: FigureColor; inconnu?: boolean };

/** Droite graduée : relatifs, fractions, abscisses, échelles. */
export type DroiteSpec = {
  type: "droite";
  min: number;
  max: number;
  pas: number;
  /** Une graduation chiffrée toutes les n : « 1 » par défaut. */
  chiffreTous?: number;
  unite?: string;
  points?: GraduationPoint[];
  /** Un saut d'un point à un autre, flèche courbe au-dessus. */
  sauts?: { de: number; a: number; label?: string; couleur?: FigureColor }[];
};

export type ReperePoint = { x: number; y: number; nom?: string; couleur?: FigureColor; pointilles?: boolean };

/** Repère du plan : fonctions, proportionnalité, coordonnées. */
export type RepereSpec = {
  type: "repere";
  xMin?: number;
  xMax: number;
  yMin?: number;
  yMax: number;
  xPas?: number;
  yPas?: number;
  xLabel?: string;
  yLabel?: string;
  /** Abscisses nommées (« janvier », « semaine 1 ») : la n-ième graduation porte le n-ième nom. */
  xLabels?: string[];
  points?: ReperePoint[];
  /** Droites d'équation y = ax + b. */
  droites?: { a: number; b: number; label?: string; couleur?: FigureColor }[];
  segments?: { x1: number; y1: number; x2: number; y2: number; label?: string; couleur?: FigureColor; pointille?: boolean }[];
  /** Ligne brisée passant par des points donnés (courbe lue sur un graphique). */
  courbe?: { points: { x: number; y: number }[]; label?: string; couleur?: FigureColor };
};

export type Sommet = { x: number; y: number; nom?: string };

/** Figure plane : triangles, quadrilatères, Thalès, symétries, aires. */
export type PolygoneSpec = {
  type: "polygone";
  sommets: Sommet[];
  /** Longueur écrite le long d'un côté, entre deux sommets (indices). */
  cotes?: { de: number; a: number; label?: string; couleur?: FigureColor; code?: 1 | 2 | 3 }[];
  /** Indices des sommets marqués d'un angle droit. */
  anglesDroits?: number[];
  angles?: { sommet: number; label: string; couleur?: FigureColor }[];
  /**
   * Diagonale, hauteur, trait de construction. `droit` marque l'angle droit au pied `a`, contre le
   * côté qui va vers ce sommet (indice) : c'est ce qui fait d'un trait une hauteur.
   */
  segments?: { de: number | Sommet; a: number | Sommet; label?: string; couleur?: FigureColor; pointille?: boolean; droit?: number }[];
  /** Points nommés hors du contour (pied d'une hauteur, centre) ; violets sauf couleur dite. */
  points?: (Sommet & { couleur?: FigureColor })[];
  /** Deuxième figure, pour comparer (agrandissement, symétrie). */
  autre?: { sommets: Sommet[]; cotes?: { de: number; a: number; label?: string }[]; couleur?: FigureColor };
  /** Cercles : de centre un sommet (indice) ou un point libre, de rayon dans l'unité de la figure. */
  cercles?: { centre: number | Sommet; rayon: number; label?: string; couleur?: FigureColor; pointille?: boolean }[];
  /** Remplit l'intérieur : utile quand l'énoncé parle d'aire. */
  rempli?: boolean;
  /** Ce qui s'écrit au milieu de la figure : « aire = 144 cm² ». */
  interieur?: string;
};

/** Diagramme en barres, ou histogramme quand les barres sont jointives. */
export type BarresSpec = {
  type: "barres";
  barres: { label: string; valeur: number; couleur?: FigureColor; inconnue?: boolean }[];
  xLabel?: string;
  yLabel?: string;
  /** Histogramme : les classes se touchent. */
  colle?: boolean;
};

/** Tableau de valeurs, de proportionnalité, d'effectifs. RichText rend chaque case. */
export type TableauSpec = {
  type: "tableau";
  entetes?: string[];
  lignes: string[][];
  /** La première colonne est un en-tête de ligne (tableau de valeurs, x / f(x)). */
  colonneEntete?: boolean;
};

export const solides = ["pave", "cube", "cylindre", "cone", "pyramide", "boule", "prisme"] as const;
export type SolideKind = (typeof solides)[number];

/** Solide en perspective cavalière, avec ses dimensions écrites. */
export type SolideSpec = {
  type: "solide";
  solide: SolideKind;
  /** « ABCDEFGH » : les sommets sont nommés dans l'ordre du patron scolaire. */
  nom?: string;
  longueur?: string;
  largeur?: string;
  hauteur?: string;
  rayon?: string;
  /** Segment mis en avant (diagonale d'une face, génératrice). */
  diagonale?: string;
};

/** Roue ou camembert : probabilités, fréquences. */
export type SecteursSpec = {
  type: "secteurs";
  parts: { label?: string; valeur: number; couleur?: FigureColor; marque?: boolean }[];
  /** Roue de la fortune : une flèche au sommet. */
  roue?: boolean;
};

export type CasePoint = { x: number; y: number; nom?: string; couleur?: FigureColor };

/**
 * Quadrillage sans axes : un tissu à carreaux, une carte au trésor, un motif et son déplacement.
 * Les coordonnées comptent les carreaux depuis le coin en bas à gauche. `trajets` dessine un
 * chemin « p carreaux à droite puis q vers le haut », carreau par carreau.
 */
export type QuadrillageSpec = {
  type: "quadrillage";
  /** Pas « largeur » ni « hauteur » : ces clés sont du texte (les mesures d'un solide), pas des nombres. */
  colonnes: number;
  rangees: number;
  points?: CasePoint[];
  motifs?: { sommets: { x: number; y: number }[]; couleur?: FigureColor; pointille?: boolean }[];
  fleches?: { x1: number; y1: number; x2: number; y2: number; label?: string; couleur?: FigureColor }[];
  trajets?: { x: number; y: number; dx: number; dy: number; couleur?: FigureColor }[];
};

/**
 * Programme Scratch : les blocs de l'énoncé, empilés. `niveau` dit dans combien de boucles ou de
 * conditions le bloc est rangé ; `vide` dessine l'emplacement d'un bloc à trouver.
 */
export type ScratchSpec = {
  type: "scratch";
  blocs: { texte: string; niveau?: number; vide?: boolean }[];
};

export type FigureSpec = DroiteSpec | RepereSpec | PolygoneSpec | BarresSpec | TableauSpec | SolideSpec | SecteursSpec | ScratchSpec | QuadrillageSpec;

export type FigureType = FigureSpec["type"];

/**
 * Clés dont la valeur est un texte : tout le reste, sous `figure`, est une expression à calculer
 * (« {a} », « {n1 + n2} »). Sans cette liste, une Gamme écrirait « x: "3" » au lieu de 3.
 */
export const figureTextKeys = new Set([
  "type",
  "label",
  "nom",
  "unite",
  "couleur",
  "xLabel",
  "yLabel",
  "xLabels",
  "entetes",
  "lignes",
  "solide",
  "longueur",
  "largeur",
  "hauteur",
  "rayon",
  "diagonale",
  "interieur",
  "texte",
]);
