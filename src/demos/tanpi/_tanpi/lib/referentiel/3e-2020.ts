/* Ported from tanpi (src/lib/referentiel/3e-2020.ts), read-only copy for the showroom demo. */
import type { ChapterDef } from "./types";

/** Programme 2020, attendus de fin de 3e (éduscol). */
export const chapters3e2020: ChapterDef[] = [
  {
    code: "3e.puissances", programme: "2020", niveau: "3e", theme: "nombres", title: "Puissances et notation scientifique",
    competences: [
      { code: "3e.puissances.simplifier", title: "Simplifier des produits avec des puissances", official: "Il utilise les puissances d'exposants positifs ou négatifs pour simplifier l'écriture des produits." },
      { code: "3e.puissances.problemes", title: "Résoudre un problème avec la notation scientifique", official: "Il résout des problèmes avec des puissances, notamment en utilisant la notation scientifique." },
    ],
  },
  {
    code: "3e.arithmetique", programme: "2020", niveau: "3e", theme: "nombres", title: "Arithmétique",
    competences: [
      { code: "3e.arithmetique.decomposer", title: "Décomposer en facteurs premiers", official: "Il décompose un nombre entier en produit de facteurs premiers." },
      { code: "3e.arithmetique.irreductible", title: "Rendre une fraction irréductible", official: "Il simplifie une fraction pour la rendre irréductible." },
      { code: "3e.arithmetique.problemes", title: "Résoudre un problème de divisibilité", official: "Il modélise et résout des problèmes mettant en jeu la divisibilité (engrenages, conjonction de phénomènes…)." },
    ],
  },
  {
    code: "3e.calculs", programme: "2020", niveau: "3e", theme: "nombres", title: "Calculs avec rationnels et racines",
    competences: [
      { code: "3e.calculs.rationnels", title: "Calculer avec des fractions dans un problème", official: "Il calcule avec les nombres rationnels, notamment dans le cadre de résolution de problèmes." },
      { code: "3e.calculs.racines", title: "Résoudre un problème avec des racines carrées", official: "Il résout des problèmes mettant en jeu des racines carrées." },
    ],
  },
  {
    code: "3e.litteral", programme: "2020", niveau: "3e", theme: "nombres", title: "Calcul littéral",
    competences: [
      { code: "3e.litteral.developper", title: "Développer avec la double distributivité", official: "Il développe (par simple et double distributivités), factorise, réduit des expressions algébriques simples." },
      { code: "3e.litteral.factoriser", title: "Factoriser une expression", official: "Il factorise une expression du type a² − b² ; il développe des expressions du type (a + b)(a − b)." },
      { code: "3e.litteral.oppose", title: "Déterminer l'opposé d'une expression", official: "Il détermine l'opposé d'une expression littérale." },
    ],
  },
  {
    code: "3e.equations", programme: "2020", niveau: "3e", theme: "nombres", title: "Équations",
    competences: [
      { code: "3e.equations.premier-degre", title: "Résoudre une équation du premier degré", official: "Il résout algébriquement une équation du premier degré." },
      { code: "3e.equations.produit", title: "Résoudre une équation produit nul", official: "Il résout algébriquement une équation s'y ramenant (équations produits)." },
      { code: "3e.equations.carre", title: "Résoudre x² = a", official: "Il résout des équations de la forme x² = a sur des exemples simples." },
      { code: "3e.equations.problemes", title: "Résoudre un problème par une équation", official: "Il résout des problèmes s'y ramenant, internes aux mathématiques ou en lien avec d'autres disciplines." },
    ],
  },
  {
    code: "3e.statistiques", programme: "2020", niveau: "3e", theme: "donnees", title: "Statistiques",
    competences: [
      { code: "3e.statistiques.histogramme", title: "Lire et construire un histogramme", official: "Il lit, interprète et représente des données sous forme d'histogrammes pour des classes de même amplitude." },
      { code: "3e.statistiques.etendue", title: "Calculer et interpréter l'étendue", official: "Il calcule et interprète l'étendue d'une série." },
      { code: "3e.statistiques.frequences", title: "Calculer des effectifs et des fréquences", official: "Il calcule des effectifs et des fréquences." },
    ],
  },
  {
    code: "3e.probabilites", programme: "2020", niveau: "3e", theme: "donnees", title: "Probabilités",
    competences: [
      { code: "3e.probabilites.deux-epreuves", title: "Calculer une probabilité à une ou deux épreuves", official: "À partir de dénombrements, il calcule des probabilités pour des expériences aléatoires simples à une ou deux épreuves." },
      { code: "3e.probabilites.frequences", title: "Relier fréquences et probabilité", official: "Il fait le lien entre stabilisation des fréquences et probabilités." },
    ],
  },
  {
    code: "3e.proportionnalite", programme: "2020", niveau: "3e", theme: "donnees", title: "Proportionnalité et pourcentages",
    competences: [
      { code: "3e.proportionnalite.evolution", title: "Utiliser un coefficient multiplicateur", official: "Il utilise le lien entre pourcentage d'évolution et coefficient multiplicateur." },
      { code: "3e.proportionnalite.geometrie", title: "Utiliser la proportionnalité en géométrie", official: "Il résout des problèmes en utilisant la proportionnalité dans le cadre de la géométrie." },
    ],
  },
  {
    code: "3e.fonctions", programme: "2020", niveau: "3e", theme: "donnees", title: "Fonctions",
    competences: [
      { code: "3e.fonctions.vocabulaire", title: "Utiliser les notations f(x), image, antécédent", official: "Il utilise les notations et le vocabulaire fonctionnels." },
      { code: "3e.fonctions.image", title: "Déterminer une image", official: "Il détermine, à partir de tous les modes de représentation, l'image d'un nombre." },
      { code: "3e.fonctions.antecedent", title: "Déterminer un antécédent", official: "Il détermine un antécédent à partir d'un graphique, d'un tableau, ou algébriquement." },
      { code: "3e.fonctions.representations", title: "Passer d'une représentation à une autre", official: "Il passe d'un mode de représentation d'une fonction à un autre." },
      { code: "3e.fonctions.affine", title: "Représenter une fonction linéaire ou affine", official: "Il représente graphiquement une fonction linéaire, une fonction affine ; il interprète les paramètres d'une fonction affine." },
      { code: "3e.fonctions.lineaire", title: "Modéliser la proportionnalité par une fonction linéaire", official: "Il modélise une situation de proportionnalité à l'aide d'une fonction linéaire." },
      { code: "3e.fonctions.problemes", title: "Résoudre un problème modélisé par une fonction", official: "Il résout des problèmes modélisés par des fonctions en utilisant un ou plusieurs modes de représentation." },
    ],
  },
  {
    code: "3e.grandeurs", programme: "2020", niveau: "3e", theme: "grandeurs", title: "Grandeurs et volumes",
    competences: [
      { code: "3e.grandeurs.boule", title: "Calculer le volume d'une boule", official: "Il calcule le volume d'une boule." },
      { code: "3e.grandeurs.assemblages", title: "Calculer le volume d'un assemblage de solides", official: "Il calcule les volumes d'assemblages de solides étudiés au cours du cycle." },
      { code: "3e.grandeurs.composees", title: "Calculer et convertir des grandeurs composées", official: "Il mène des calculs sur des grandeurs composées et exprime les résultats dans les unités adaptées ; il vérifie la cohérence des unités." },
      { code: "3e.grandeurs.transformations", title: "Calculer des grandeurs avec les transformations", official: "Il calcule des grandeurs géométriques en utilisant les transformations (symétries, rotations, translations, homothéties)." },
    ],
  },
  {
    code: "3e.thales", programme: "2020", niveau: "3e", theme: "geometrie", title: "Thalès et triangles semblables",
    competences: [
      { code: "3e.thales.papillon", title: "Utiliser Thalès en configuration papillon", official: "Il utilise le théorème de Thalès et sa réciproque dans la configuration papillon." },
      { code: "3e.thales.semblables", title: "Reconnaître des triangles semblables", official: "Il utilise les triangles semblables : une définition et une propriété caractéristique." },
    ],
  },
  {
    code: "3e.trigonometrie", programme: "2020", niveau: "3e", theme: "geometrie", title: "Trigonométrie",
    competences: [
      { code: "3e.trigonometrie.longueur", title: "Calculer une longueur avec cos, sin ou tan", official: "Il utilise les lignes trigonométriques dans le triangle rectangle pour calculer une longueur." },
      { code: "3e.trigonometrie.angle", title: "Calculer un angle avec cos, sin ou tan", official: "Il utilise les lignes trigonométriques dans le triangle rectangle pour calculer un angle." },
    ],
  },
  {
    code: "3e.transformations", programme: "2020", niveau: "3e", theme: "geometrie", title: "Rotations et homothéties",
    competences: [
      { code: "3e.transformations.rotation", title: "Construire l'image d'une figure par rotation", official: "Il transforme une figure par rotation." },
      { code: "3e.transformations.homothetie", title: "Construire l'image d'une figure par homothétie", official: "Il transforme une figure par homothétie." },
      { code: "3e.transformations.frises", title: "Repérer rotations et homothéties dans des pavages", official: "Il identifie des rotations et des homothéties dans des frises, des pavages et des rosaces." },
      { code: "3e.transformations.raisonner", title: "Raisonner avec les transformations", official: "Il mène des raisonnements en utilisant des propriétés des figures, des configurations, de la rotation et de l'homothétie." },
    ],
  },
  {
    code: "3e.espace", programme: "2020", niveau: "3e", theme: "geometrie", title: "Espace",
    competences: [
      { code: "3e.espace.sphere", title: "Se repérer sur une sphère", official: "Il se repère sur une sphère (latitude, longitude)." },
      { code: "3e.espace.solides", title: "Représenter des solides et leurs sections", official: "Il construit et met en relation différentes représentations des solides étudiés au cours du cycle." },
    ],
  },
  {
    code: "3e.scratch", programme: "2020", niveau: "3e", theme: "algo", title: "Programmer avec Scratch",
    competences: [
      { code: "3e.scratch.variable", title: "Utiliser des variables dans un programme", official: "Il intègre une variable dans un programme de déplacement, de construction géométrique ou de calcul." },
      { code: "3e.scratch.bloc", title: "Créer un bloc personnalisé", official: "Il décompose un problème en sous-problèmes et traduit un sous-problème en créant un bloc personnalisé." },
      { code: "3e.scratch.boucles", title: "Combiner boucles et conditions", official: "Il utilise simultanément les boucles « Répéter … fois » et « Répéter jusqu'à … » ainsi que les instructions conditionnelles." },
      { code: "3e.scratch.simulation", title: "Simuler une expérience aléatoire", official: "Il utilise un logiciel de programmation pour réaliser la simulation d'une expérience aléatoire." },
      { code: "3e.scratch.parallele", title: "Faire fonctionner plusieurs scripts en parallèle", official: "Il écrit plusieurs scripts fonctionnant en parallèle pour gérer des interactions et créer des jeux." },
    ],
  },
];
