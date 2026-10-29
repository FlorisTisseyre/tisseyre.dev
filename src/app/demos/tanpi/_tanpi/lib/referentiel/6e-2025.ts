/* Ported from tanpi (src/lib/referentiel/6e-2025.ts), read-only copy for the showroom demo. */
import type { ChapterDef } from "./types";

/**
 * Programme de cycle 3 de 2025 (arrêté du 10 avril 2025, BO n°16 du 17 avril 2025), objectifs d'apprentissage
 * de la classe de sixième, en vigueur depuis la rentrée 2025. Les compétences marquées « Automatisme » reprennent
 * la rubrique du même nom : ce que l'élève doit savoir faire sans réfléchir, et qu'un élève en soutien n'a pas.
 */
export const chapters6e2025: ChapterDef[] = [
  {
    code: "6e.numeration", programme: "2025", niveau: "6e", theme: "nombres", title: "Nombres entiers et décimaux",
    competences: [
      { code: "6e.numeration.rang", title: "Donner la valeur d'un chiffre selon son rang", official: "Connaître et utiliser la valeur des chiffres selon leur rang dans l'écriture d'un nombre ; connaître les liens entre les unités de numération unité, dizaine, centaine, millier, dixième, centième, millième ; connaître des grands nombres entiers." },
      { code: "6e.numeration.ecritures", title: "Passer d'une écriture à l'autre d'un nombre décimal", official: "Reconnaître un nombre décimal ; associer et utiliser différentes écritures d'un nombre décimal : écriture à virgule, fraction, nombre mixte, pourcentage." },
      { code: "6e.numeration.reperer", title: "Placer et lire un décimal sur une demi-droite graduée", official: "Placer sur une demi-droite graduée un point dont l'abscisse est un nombre décimal ; repérer un nombre décimal sur une demi-droite graduée." },
      { code: "6e.numeration.comparer", title: "Comparer et ranger des nombres décimaux", official: "Comparer deux nombres décimaux ; ordonner une liste de nombres décimaux." },
      { code: "6e.numeration.encadrer", title: "Encadrer et intercaler des nombres décimaux", official: "Encadrer un nombre décimal par deux nombres décimaux, intercaler un nombre décimal entre deux nombres décimaux." },
      { code: "6e.numeration.arrondir", title: "Arrondir à l'unité, au dixième, au centième", official: "Donner la valeur arrondie à l'unité, au dixième ou au centième, d'un nombre décimal ; déterminer ou connaître la valeur arrondie de certains nombres non décimaux." },
    ],
  },
  {
    code: "6e.calcul", programme: "2025", niveau: "6e", theme: "nombres", title: "Calculer avec des décimaux",
    competences: [
      { code: "6e.calcul.additionner", title: "Additionner et soustraire des décimaux", official: "Additionner et soustraire des nombres décimaux." },
      { code: "6e.calcul.dix", title: "Multiplier et diviser par 10, 100, 1 000", official: "Automatisme : l'élève applique de manière automatique la procédure de multiplication et de division d'un nombre décimal par 1, par 10, par 100 ou par 1 000, en lien avec la numération." },
      { code: "6e.calcul.dixiemes", title: "Multiplier par 0,1, par 0,01, par 0,001", official: "Multiplier un nombre entier ou un nombre décimal par 0,1, par 0,01, et par 0,001 ; connaître le lien avec la division par 10, 100 et par 1 000." },
      { code: "6e.calcul.multiplier", title: "Multiplier deux nombres décimaux", official: "Comprendre le sens de la multiplication de deux nombres décimaux ; calculer le produit de deux nombres décimaux." },
      { code: "6e.calcul.ordre", title: "Contrôler un résultat par un ordre de grandeur", official: "Contrôler les résultats à l'aide d'ordres de grandeur." },
      { code: "6e.calcul.problemes", title: "Résoudre un problème avec des décimaux", official: "Résoudre des problèmes mettant en jeu des multiplications entre des nombres décimaux." },
    ],
  },
  {
    code: "6e.division", programme: "2025", niveau: "6e", theme: "nombres", title: "Division",
    competences: [
      { code: "6e.division.euclidienne", title: "Effectuer une division euclidienne", official: "Effectuer la division euclidienne d'un nombre entier par un nombre entier inférieur à 100." },
      { code: "6e.division.decimale", title: "Diviser un décimal par un entier", official: "Diviser un nombre décimal par un nombre entier non nul inférieur à 10." },
      { code: "6e.division.sens", title: "Choisir entre quotient, reste et quotient décimal", official: "Résoudre des problèmes mettant en jeu des divisions euclidiennes." },
      { code: "6e.division.problemes", title: "Résoudre un problème de partage", official: "Résoudre des problèmes mettant en jeu des divisions décimales." },
    ],
  },
  {
    code: "6e.fractions", programme: "2025", niveau: "6e", theme: "nombres", title: "Fractions",
    competences: [
      { code: "6e.fractions.quotient", title: "Voir une fraction comme un quotient", official: "Relier une fraction au résultat exact de la division de son numérateur par son dénominateur ; comprendre et connaître la définition du quotient d'un entier a par un entier b non nul ; compléter des égalités à trous multiplicatives ; savoir que la fraction a/b peut représenter un nombre entier, un nombre décimal non entier ou un nombre non décimal." },
      { code: "6e.fractions.reperer", title: "Placer une fraction sur une demi-droite graduée", official: "Placer une fraction sur une demi-droite graduée dans des cas simples ; graduer un segment de longueur donnée." },
      { code: "6e.fractions.egalites", title: "Reconnaître des fractions égales", official: "Établir des égalités de fractions." },
      { code: "6e.fractions.comparer", title: "Comparer et ranger des fractions", official: "Comparer et encadrer des fractions ; ordonner une liste de nombres écrits sous forme de fractions ou de nombres mixtes." },
      { code: "6e.fractions.prendre", title: "Prendre une fraction d'un nombre", official: "Utiliser une multiplication pour appliquer une fraction à un nombre entier." },
      { code: "6e.fractions.additionner", title: "Additionner et soustraire des fractions", official: "Additionner et soustraire des fractions." },
      { code: "6e.fractions.multiplier", title: "Multiplier une fraction par un entier", official: "Multiplier une fraction par un nombre entier." },
      { code: "6e.fractions.problemes", title: "Résoudre un problème avec des fractions", official: "Résoudre des problèmes mettant en jeu des fractions." },
    ],
  },
  {
    code: "6e.pourcentages", programme: "2025", niveau: "6e", theme: "nombres", title: "Pourcentages",
    competences: [
      { code: "6e.pourcentages.sens", title: "Comprendre ce que veut dire un pourcentage", official: "Connaître la définition d'un pourcentage ; comprendre le sens d'un pourcentage." },
      { code: "6e.pourcentages.proportion", title: "Exprimer une proportion en pourcentage", official: "Calculer une proportion (rapport entre une partie et le tout) et l'exprimer sous forme de pourcentage dans des cas simples." },
      { code: "6e.pourcentages.appliquer", title: "Appliquer un pourcentage", official: "Appliquer un pourcentage à une grandeur ou à un nombre." },
    ],
  },
  {
    code: "6e.algebre", programme: "2025", niveau: "6e", theme: "nombres", title: "Nombres inconnus et motifs",
    competences: [
      { code: "6e.algebre.inconnus", title: "Trouver un nombre inconnu", official: "Utiliser des modèles pré-algébriques pour résoudre des problèmes algébriques." },
      { code: "6e.algebre.motifs", title: "Trouver la règle d'un motif qui grandit", official: "Identifier la structure d'un motif évolutif en repérant une régularité et en identifiant une structure." },
    ],
  },
  {
    code: "6e.longueurs", programme: "2025", niveau: "6e", theme: "grandeurs", title: "Longueurs et périmètres",
    competences: [
      { code: "6e.longueurs.convertir", title: "Convertir des longueurs", official: "Automatisme : l'élève sait convertir en mètre une longueur donnée dans une autre unité, multiple ou sous-multiple du mètre, et inversement." },
      { code: "6e.longueurs.perimetre", title: "Calculer le périmètre d'une figure", official: "Calculer des périmètres de figures composées." },
      { code: "6e.longueurs.cercle", title: "Calculer le périmètre d'un disque", official: "Savoir que le périmètre du disque est proportionnel à son diamètre ; connaître la formule du périmètre d'un disque ; calculer le périmètre d'un disque." },
      { code: "6e.longueurs.problemes", title: "Résoudre un problème de longueurs", official: "Résoudre des problèmes impliquant des longueurs." },
    ],
  },
  {
    code: "6e.aires", programme: "2025", niveau: "6e", theme: "grandeurs", title: "Aires",
    competences: [
      { code: "6e.aires.quadrillage", title: "Comparer et mesurer une aire sur un quadrillage", official: "Automatisme : l'élève sait comparer des aires sans avoir recours à la mesure ; il sait déterminer l'aire d'une surface en s'appuyant sur un quadrillage composé de carreaux dont les côtés mesurent 1 cm." },
      { code: "6e.aires.rectangle", title: "Calculer l'aire d'un carré ou d'un rectangle", official: "Connaître la formule de l'aire d'un carré ou d'un rectangle ; calculer l'aire d'un carré ou d'un rectangle." },
      { code: "6e.aires.convertir", title: "Convertir des aires", official: "Effectuer des conversions d'aire." },
    ],
  },
  {
    code: "6e.volumes", programme: "2025", niveau: "6e", theme: "grandeurs", title: "Volumes et assemblages de cubes",
    competences: [
      { code: "6e.volumes.cubes", title: "Compter les cubes d'un assemblage", official: "Voir dans l'espace des assemblages de cubes." },
      { code: "6e.volumes.determiner", title: "Déterminer un volume en cm³", official: "Connaître l'unité centimètre cube ; déterminer un volume." },
      { code: "6e.volumes.comparer", title: "Comparer des volumes", official: "Comparer des volumes." },
    ],
  },
  {
    code: "6e.durees", programme: "2025", niveau: "6e", theme: "grandeurs", title: "Horaires et durées",
    competences: [
      { code: "6e.durees.calculer", title: "Calculer un horaire ou une durée", official: "Effectuer des calculs sur des horaires et des durées." },
      { code: "6e.durees.convertir", title: "Convertir des durées", official: "Convertir des durées." },
      { code: "6e.durees.problemes", title: "Résoudre un problème d'horaires", official: "Résoudre des problèmes impliquant des horaires et des durées." },
    ],
  },
  {
    code: "6e.distances", programme: "2025", niveau: "6e", theme: "geometrie", title: "Distances et cercles",
    competences: [
      { code: "6e.distances.milieu", title: "Utiliser la distance et le milieu", official: "Connaître et utiliser la définition de la distance entre deux points ; connaître et utiliser la définition du milieu d'un segment." },
      { code: "6e.distances.cercle", title: "Connaître cercle, disque, rayon, diamètre, corde", official: "Connaître les définitions d'un cercle, d'un disque, d'un rayon, d'un diamètre, d'une corde ; comprendre la définition d'un cercle et celle d'un disque sous la forme d'ensembles de points." },
      { code: "6e.distances.problemes", title: "Résoudre un problème de distance à un point", official: "Résoudre des problèmes mettant en jeu des distances à un point." },
    ],
  },
  {
    code: "6e.mediatrice", programme: "2025", niveau: "6e", theme: "geometrie", title: "Médiatrice",
    competences: [
      { code: "6e.mediatrice.definir", title: "Reconnaître la médiatrice d'un segment", official: "Connaître la définition de la médiatrice d'un segment." },
      { code: "6e.mediatrice.propriete", title: "Utiliser l'équidistance", official: "Comprendre et utiliser la propriété caractéristique de la médiatrice d'un segment." },
      { code: "6e.mediatrice.problemes", title: "Résoudre un problème avec la médiatrice", official: "Résoudre des problèmes en s'appuyant sur la propriété caractéristique de la médiatrice." },
    ],
  },
  {
    code: "6e.angles", programme: "2025", niveau: "6e", theme: "geometrie", title: "Angles",
    competences: [
      { code: "6e.angles.vocabulaire", title: "Nommer et reconnaître des angles", official: "Connaître et utiliser les angles ainsi que le lexique et les notations qui s'y rapportent : angle droit, angle plat, angle plein, angle nul, angle aigu, angle obtus, angles opposés par le sommet, angles adjacents, angles supplémentaires." },
      { code: "6e.angles.mesurer", title: "Mesurer et estimer un angle", official: "Mesurer un angle ; construire un angle de mesure donnée." },
      { code: "6e.angles.bissectrice", title: "Utiliser la bissectrice d'un angle", official: "Connaître la définition de la bissectrice d'un angle saillant ; utiliser la définition de la bissectrice d'un angle pour effectuer des constructions et résoudre des problèmes." },
    ],
  },
  {
    code: "6e.triangles", programme: "2025", niveau: "6e", theme: "geometrie", title: "Triangles",
    competences: [
      { code: "6e.triangles.construire", title: "Savoir si un triangle est constructible", official: "Construire des triangles." },
      { code: "6e.triangles.particuliers", title: "Utiliser les angles des triangles particuliers", official: "Connaître et utiliser les propriétés angulaires des triangles particuliers : triangle rectangle, triangle isocèle, triangle équilatéral." },
      { code: "6e.triangles.somme", title: "Utiliser la somme des angles d'un triangle", official: "Connaître la valeur de la somme des mesures des angles d'un triangle ; l'utiliser pour calculer des angles, effectuer des constructions et résoudre des problèmes." },
      { code: "6e.triangles.circonscrit", title: "Utiliser médiatrices et cercle circonscrit", official: "Savoir que les médiatrices d'un triangle sont concourantes ; connaître et construire le cercle circonscrit à un triangle." },
    ],
  },
  {
    code: "6e.symetrie", programme: "2025", niveau: "6e", theme: "geometrie", title: "Symétrie axiale",
    competences: [
      { code: "6e.symetrie.axes", title: "Trouver les axes de symétrie d'une figure", official: "Automatisme : l'élève reconnaît si une figure possède un ou plusieurs axes de symétrie." },
      { code: "6e.symetrie.definir", title: "Trouver le symétrique d'un point", official: "Connaître la définition du symétrique d'un point par rapport à une droite." },
      { code: "6e.symetrie.proprietes", title: "Utiliser les propriétés de la symétrie axiale", official: "Connaître et utiliser les propriétés de la symétrie axiale pour effectuer des constructions." },
    ],
  },
  {
    code: "6e.donnees", programme: "2025", niveau: "6e", theme: "donnees", title: "Tableaux et graphiques",
    competences: [
      { code: "6e.donnees.lire", title: "Lire un tableau ou un graphique", official: "Automatisme : l'élève sait lire un tableau, un diagramme en barres, un diagramme circulaire ou une courbe dans des cas adaptés à une lecture immédiate." },
      { code: "6e.donnees.tableau", title: "Organiser des données dans un tableau", official: "Planifier une enquête et recueillir des données ; réaliser des mesures et les consigner dans un tableau ; construire un tableau simple pour présenter des données (observations, caractères)." },
      { code: "6e.donnees.filtrer", title: "Choisir en filtrant un tableau", official: "Faire un choix en filtrant les données d'un tableau selon un critère." },
    ],
  },
  {
    code: "6e.probabilites", programme: "2025", niveau: "6e", theme: "donnees", title: "Probabilités",
    competences: [
      { code: "6e.probabilites.nombre", title: "Écrire une probabilité comme un nombre", official: "Savoir que la probabilité d'un évènement est un nombre compris entre 0 et 1." },
      { code: "6e.probabilites.equiprobabilite", title: "Calculer une probabilité dans un cas simple", official: "Calculer des probabilités dans des situations simples d'équiprobabilité." },
      { code: "6e.probabilites.frequences", title: "Comparer une expérience répétée à la probabilité", official: "Comparer des résultats d'une expérience aléatoire répétée à une probabilité calculée." },
    ],
  },
  {
    code: "6e.proportionnalite", programme: "2025", niveau: "6e", theme: "donnees", title: "Proportionnalité",
    competences: [
      { code: "6e.proportionnalite.reconnaitre", title: "Reconnaître une situation de proportionnalité", official: "Connaître la définition de la proportionnalité entre deux grandeurs et la mettre en lien avec des expressions de la vie courante ; identifier si une situation relève du « modèle » de la proportionnalité." },
      { code: "6e.proportionnalite.resoudre", title: "Résoudre un problème de proportionnalité", official: "Résoudre un problème de proportionnalité en choisissant une procédure adaptée : propriété de linéarité pour la multiplication ou l'addition, retour à l'unité." },
      { code: "6e.proportionnalite.tableau", title: "Compléter un tableau de proportionnalité", official: "Représenter une situation de proportionnalité à l'aide d'un tableau ou de notations symboliques." },
      { code: "6e.proportionnalite.echelles", title: "Utiliser une échelle", official: "S'initier à la résolution de problèmes d'échelles." },
    ],
  },
  {
    code: "6e.informatique", programme: "2025", niveau: "6e", theme: "algo", title: "Pensée informatique",
    competences: [
      { code: "6e.informatique.instructions", title: "Repérer une instruction ou une séquence", official: "Identifier une instruction ou une séquence d'instructions." },
      { code: "6e.informatique.executer", title: "Exécuter une séquence d'instructions", official: "Produire et exécuter une séquence d'instructions." },
      { code: "6e.informatique.repeter", title: "Répéter une séquence", official: "Répéter à la main une séquence d'instructions pour accomplir une tâche imposée." },
      { code: "6e.informatique.chemin", title: "Programmer un chemin", official: "Programmer la construction d'un chemin simple." },
    ],
  },
];
