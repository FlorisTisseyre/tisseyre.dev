/* Ported from tanpi (src/lib/referentiel/4e-2020.ts), read-only copy for the showroom demo. */
import type { ChapterDef } from "./types";

/** Programme 2020, attendus de fin de 4e (éduscol). Ordre des chapitres = progression usuelle, modifiable par la professeure. */
export const chapters4e2020: ChapterDef[] = [
  {
    code: "4e.relatifs", programme: "2020", niveau: "4e", theme: "nombres", title: "Nombres relatifs",
    competences: [
      { code: "4e.relatifs.produit", title: "Multiplier et diviser des nombres relatifs", official: "Il effectue avec des nombres décimaux relatifs des produits et des quotients." },
      { code: "4e.relatifs.signe", title: "Prévoir le signe d'un produit ou d'un quotient", official: "Il détermine le signe d'un produit ou d'un quotient de plusieurs facteurs." },
      { code: "4e.relatifs.enchainer", title: "Enchaîner des calculs avec des relatifs", official: "Il effectue des enchaînements d'opérations avec des nombres décimaux relatifs." },
      { code: "4e.relatifs.problemes", title: "Résoudre un problème avec des relatifs", official: "Il résout des problèmes avec des nombres rationnels." },
    ],
  },
  {
    code: "4e.fractions", programme: "2020", niveau: "4e", theme: "nombres", title: "Fractions",
    competences: [
      { code: "4e.fractions.comparer", title: "Comparer, ranger, encadrer des fractions", official: "Il compare, range et encadre des nombres rationnels (positifs ou négatifs)." },
      { code: "4e.fractions.addition", title: "Additionner et soustraire des fractions", official: "Il calcule avec les nombres rationnels : addition, soustraction." },
      { code: "4e.fractions.produit", title: "Multiplier des fractions", official: "Il calcule avec les nombres rationnels : multiplication." },
      { code: "4e.fractions.inverse", title: "Diviser par une fraction avec l'inverse", official: "Il utilise l'inverse pour calculer ; il calcule avec les nombres rationnels : division." },
      { code: "4e.fractions.simplifier", title: "Simplifier une fraction", official: "Il utilise les nombres premiers inférieurs à 100 pour reconnaître et produire des fractions égales, simplifier des fractions." },
      { code: "4e.fractions.problemes", title: "Résoudre un problème avec des fractions", official: "Il résout des problèmes avec des nombres rationnels." },
    ],
  },
  {
    code: "4e.puissances", programme: "2020", niveau: "4e", theme: "nombres", title: "Puissances",
    competences: [
      { code: "4e.puissances.notation", title: "Écrire un produit répété avec une puissance", official: "Il utilise les puissances d'exposants strictement positifs d'un nombre pour simplifier l'écriture des produits." },
      { code: "4e.puissances.dix", title: "Utiliser les puissances de 10, exposants positifs et négatifs", official: "Il utilise les puissances de 10 d'exposants positifs ou négatifs." },
      { code: "4e.puissances.scientifique", title: "Passer à la notation scientifique", official: "Il associe, dans le cas des nombres décimaux, écriture décimale, écriture fractionnaire et notation scientifique." },
      { code: "4e.puissances.prefixes", title: "Utiliser les préfixes de nano à giga", official: "Il utilise les préfixes de nano à giga." },
      { code: "4e.puissances.comparer", title: "Comparer des très grands ou très petits nombres", official: "Il utilise des puissances de 10 pour comparer des nombres ; il associe à des objets des ordres de grandeur." },
    ],
  },
  {
    code: "4e.premiers", programme: "2020", niveau: "4e", theme: "nombres", title: "Nombres premiers et divisibilité",
    competences: [
      { code: "4e.premiers.liste", title: "Reconnaître les nombres premiers jusqu'à 100", official: "Il détermine la liste des nombres premiers inférieurs à 100." },
      { code: "4e.premiers.decomposer", title: "Décomposer un nombre en facteurs premiers", official: "Il décompose un nombre entier en produit de facteurs premiers." },
      { code: "4e.premiers.problemes", title: "Résoudre un problème de divisibilité", official: "Il modélise et résout des problèmes simples mettant en jeu les notions de divisibilité et de nombre premier." },
    ],
  },
  {
    code: "4e.racines", programme: "2020", niveau: "4e", theme: "nombres", title: "Racines carrées",
    competences: [
      { code: "4e.racines.carres", title: "Connaître les carrés parfaits de 1 à 144", official: "Il utilise les carrés parfaits de 1 à 144." },
      { code: "4e.racines.definition", title: "Comprendre ce qu'est une racine carrée", official: "Il connaît la définition de la racine carrée d'un nombre positif." },
      { code: "4e.racines.encadrer", title: "Encadrer une racine carrée entre deux entiers", official: "Il encadre la racine carrée d'un nombre positif entre deux entiers." },
      { code: "4e.racines.approchee", title: "Donner une valeur approchée d'une racine carrée", official: "Il utilise la calculatrice pour déterminer une valeur approchée de la racine carrée d'un nombre positif." },
    ],
  },
  {
    code: "4e.litteral", programme: "2020", niveau: "4e", theme: "nombres", title: "Calcul littéral",
    competences: [
      { code: "4e.litteral.structure", title: "Reconnaître une somme ou un produit", official: "Il identifie la structure d'une expression littérale (somme, produit)." },
      { code: "4e.litteral.developper", title: "Développer avec la distributivité", official: "Il utilise la propriété de distributivité simple pour développer un produit." },
      { code: "4e.litteral.factoriser", title: "Factoriser une somme", official: "Il utilise la propriété de distributivité simple pour factoriser une somme." },
      { code: "4e.litteral.reduire", title: "Réduire une expression", official: "Il utilise la propriété de distributivité simple pour réduire une expression littérale." },
      { code: "4e.litteral.programmes", title: "Prouver que deux programmes de calcul sont équivalents", official: "Il démontre l'équivalence de deux programmes de calcul." },
    ],
  },
  {
    code: "4e.equations", programme: "2020", niveau: "4e", theme: "nombres", title: "Équations",
    competences: [
      { code: "4e.equations.tester", title: "Tester si un nombre est solution", official: "Il teste si un nombre est solution d'une équation." },
      { code: "4e.equations.resoudre", title: "Résoudre une équation du premier degré", official: "Il résout algébriquement une équation du premier degré." },
      { code: "4e.equations.modeliser", title: "Mettre un problème en équation", official: "Il introduit une lettre pour désigner une valeur inconnue et met un problème en équation." },
    ],
  },
  {
    code: "4e.statistiques", programme: "2020", niveau: "4e", theme: "donnees", title: "Statistiques",
    competences: [
      { code: "4e.statistiques.circulaire", title: "Lire et construire un diagramme circulaire", official: "Il lit, interprète et représente des données sous forme de diagrammes circulaires." },
      { code: "4e.statistiques.mediane", title: "Calculer et interpréter une médiane", official: "Il calcule et interprète la médiane d'une série de données de petit effectif total." },
    ],
  },
  {
    code: "4e.probabilites", programme: "2020", niveau: "4e", theme: "donnees", title: "Probabilités",
    competences: [
      { code: "4e.probabilites.vocabulaire", title: "Utiliser le vocabulaire des probabilités", official: "Il utilise le vocabulaire des probabilités : expérience aléatoire, issues, événement, probabilité, événement certain, impossible, contraire." },
      { code: "4e.probabilites.calculer", title: "Calculer une probabilité", official: "Il calcule des probabilités ; il sait que la probabilité d'un événement est un nombre compris entre 0 et 1 ; il exprime des probabilités sous diverses formes." },
      { code: "4e.probabilites.contraire", title: "Utiliser l'événement contraire", official: "Il reconnaît des événements contraires et s'en sert pour calculer des probabilités." },
    ],
  },
  {
    code: "4e.proportionnalite", programme: "2020", niveau: "4e", theme: "donnees", title: "Proportionnalité",
    competences: [
      { code: "4e.proportionnalite.graphique", title: "Reconnaître la proportionnalité sur un graphique", official: "Il reconnaît sur un graphique une situation de proportionnalité ou de non proportionnalité." },
      { code: "4e.proportionnalite.quatrieme", title: "Calculer une quatrième proportionnelle", official: "Il calcule une quatrième proportionnelle par la procédure de son choix." },
      { code: "4e.proportionnalite.formule", title: "Utiliser une formule entre deux grandeurs", official: "Il utilise une formule liant deux grandeurs dans une situation de proportionnalité." },
      { code: "4e.proportionnalite.geometrie", title: "Utiliser la proportionnalité en géométrie", official: "Il résout des problèmes en utilisant la proportionnalité dans le cadre de la géométrie." },
    ],
  },
  {
    code: "4e.fonctions", programme: "2020", niveau: "4e", theme: "donnees", title: "Dépendance entre deux grandeurs",
    competences: [
      { code: "4e.fonctions.formule", title: "Écrire une formule qui relie deux grandeurs", official: "Il produit une formule littérale représentant la dépendance de deux grandeurs." },
      { code: "4e.fonctions.graphique", title: "Représenter une dépendance par un graphique", official: "Il représente la dépendance de deux grandeurs par un graphique." },
      { code: "4e.fonctions.lire", title: "Lire des valeurs sur un graphique", official: "Il utilise un graphique représentant la dépendance de deux grandeurs pour lire et interpréter différentes valeurs." },
    ],
  },
  {
    code: "4e.solides", programme: "2020", niveau: "4e", theme: "grandeurs", title: "Pyramides et cônes",
    competences: [
      { code: "4e.solides.representer", title: "Représenter une pyramide ou un cône", official: "Il construit et met en relation une représentation en perspective cavalière et un patron d'une pyramide, d'un cône de révolution." },
      { code: "4e.solides.volume", title: "Calculer le volume d'une pyramide ou d'un cône", official: "Il calcule le volume d'une pyramide, d'un cône." },
    ],
  },
  {
    code: "4e.grandeurs", programme: "2020", niveau: "4e", theme: "grandeurs", title: "Vitesses et grandeurs composées",
    competences: [
      { code: "4e.grandeurs.conversions", title: "Convertir des vitesses et des débits", official: "Il effectue des conversions d'unités sur des grandeurs composées." },
      { code: "4e.grandeurs.echelle", title: "Agrandir ou réduire : longueurs, aires, volumes", official: "Il utilise un rapport d'agrandissement ou de réduction pour calculer des longueurs, des aires, des volumes." },
    ],
  },
  {
    code: "4e.pythagore", programme: "2020", niveau: "4e", theme: "geometrie", title: "Théorème de Pythagore",
    competences: [
      { code: "4e.pythagore.reconnaitre", title: "Reconnaître un triangle rectangle et son hypoténuse", official: "Il connaît le théorème de Pythagore : il repère l'angle droit et l'hypoténuse dans un triangle rectangle." },
      { code: "4e.pythagore.hypotenuse", title: "Calculer l'hypoténuse", official: "Il sait calculer la longueur de l'hypoténuse d'un triangle rectangle à partir des deux autres côtés." },
      { code: "4e.pythagore.cote", title: "Calculer un autre côté", official: "Il sait calculer la longueur d'un côté de l'angle droit à partir de l'hypoténuse et de l'autre côté." },
      { code: "4e.pythagore.reciproque", title: "Prouver qu'un triangle est rectangle", official: "Il démontre qu'un triangle est un triangle rectangle à partir de la connaissance des longueurs de ses côtés." },
      { code: "4e.pythagore.contraposee", title: "Prouver qu'un triangle n'est pas rectangle", official: "Il démontre qu'un triangle n'est pas rectangle à partir de la connaissance des longueurs de ses côtés." },
    ],
  },
  {
    code: "4e.thales", programme: "2020", niveau: "4e", theme: "geometrie", title: "Théorème de Thalès",
    competences: [
      { code: "4e.thales.longueur", title: "Calculer une longueur avec Thalès", official: "Il utilise le théorème de Thalès dans la configuration des triangles emboîtés pour calculer une longueur." },
      { code: "4e.thales.parallelisme", title: "Démontrer que deux droites sont parallèles", official: "Il démontre le parallélisme de deux droites en s'appuyant sur des rapports de longueurs." },
    ],
  },
  {
    code: "4e.cosinus", programme: "2020", niveau: "4e", theme: "geometrie", title: "Cosinus",
    competences: [
      { code: "4e.cosinus.angle", title: "Calculer un angle avec le cosinus", official: "Dans un triangle rectangle, il utilise le cosinus pour déterminer la mesure d'un angle." },
      { code: "4e.cosinus.longueur", title: "Calculer une longueur avec le cosinus", official: "Dans un triangle rectangle, il utilise le cosinus pour déterminer une longueur." },
    ],
  },
  {
    code: "4e.triangles-egaux", programme: "2020", niveau: "4e", theme: "geometrie", title: "Triangles égaux",
    competences: [
      { code: "4e.triangles-egaux.cas", title: "Utiliser les cas d'égalité des triangles", official: "Il utilise les cas d'égalité des triangles pour démontrer." },
    ],
  },
  {
    code: "4e.translations", programme: "2020", niveau: "4e", theme: "geometrie", title: "Translations",
    competences: [
      { code: "4e.translations.effet", title: "Connaître ce qu'une translation conserve", official: "Il comprend l'effet d'une translation : conservation du parallélisme, des longueurs, des aires et des angles." },
      { code: "4e.translations.construire", title: "Construire l'image d'une figure par translation", official: "Il transforme une figure par translation." },
      { code: "4e.translations.frises", title: "Repérer des translations dans une frise ou un pavage", official: "Il identifie des translations dans des frises et des pavages." },
    ],
  },
  {
    code: "4e.espace", programme: "2020", niveau: "4e", theme: "geometrie", title: "Repérage dans l'espace",
    competences: [
      { code: "4e.espace.coordonnees", title: "Se repérer dans un pavé droit", official: "Il utilise le vocabulaire du repérage : abscisse, ordonnée, altitude ; il se repère dans un pavé droit." },
    ],
  },
  {
    code: "4e.scratch", programme: "2020", niveau: "4e", theme: "algo", title: "Programmer avec Scratch",
    competences: [
      { code: "4e.scratch.lire", title: "Comprendre ce que fait un programme", official: "Il comprend ce que font des assemblages simples de blocs de programmation." },
      { code: "4e.scratch.completer", title: "Compléter ou ordonner des blocs", official: "Il met en ordre et/ou complète des blocs fournis pour construire un programme simple." },
      { code: "4e.scratch.boucle", title: "Utiliser la boucle « répéter »", official: "Il écrit un script de déplacement ou de construction géométrique utilisant la boucle « Répéter … fois »." },
      { code: "4e.scratch.condition", title: "Utiliser « si … alors »", official: "Il écrit une séquence d'instructions avec la condition « si … alors »." },
      { code: "4e.scratch.evenement", title: "Déclencher un script par un événement", official: "Il gère le déclenchement d'un script en réponse à un événement." },
      { code: "4e.scratch.variable", title: "Utiliser une variable", official: "Il intègre une variable dans un programme de déplacement, de construction géométrique ou de calcul." },
      { code: "4e.scratch.bloc", title: "Créer un bloc personnalisé", official: "Il décompose un problème en sous-problèmes et traduit un sous-problème en créant un bloc personnalisé." },
    ],
  },
];
