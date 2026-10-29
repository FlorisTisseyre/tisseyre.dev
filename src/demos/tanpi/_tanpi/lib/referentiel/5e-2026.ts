/* Ported from tanpi (src/lib/referentiel/5e-2026.ts), read-only copy for the showroom demo. */
import type { ChapterDef } from "./types";

/** Programme 2026 (BO n°10 du 5 mars 2026), objectifs d'apprentissage de la classe de cinquième. */
export const chapters5e2026: ChapterDef[] = [
  {
    code: "5e.operations", programme: "2026", niveau: "5e", theme: "nombres", title: "Opérations et priorités",
    competences: [
      { code: "5e.operations.sens", title: "Choisir la bonne opération dans un problème", official: "Additionner, soustraire, multiplier et diviser pour résoudre des problèmes et contrôler la vraisemblance de son résultat." },
      { code: "5e.operations.decimal", title: "Diviser par un nombre décimal", official: "Diviser par un nombre décimal." },
      { code: "5e.operations.priorites", title: "Respecter les priorités opératoires", official: "Connaitre et utiliser les priorités opératoires ; enchainer des opérations." },
      { code: "5e.operations.expression", title: "Traduire un programme de calcul en une expression", official: "Traduire un problème, une succession donnée d'opérations, un programme de calcul, en une seule expression, avec ou sans parenthèses." },
      { code: "5e.operations.vocabulaire", title: "Distinguer somme et produit, terme et facteur", official: "Nommer un calcul, distinguer sommes et produits, termes et facteurs." },
      { code: "5e.operations.distributivite", title: "Utiliser la distributivité sur des nombres", official: "Connaitre et utiliser la distributivité simple sur des exemples numériques." },
      { code: "5e.operations.divisibilite", title: "Utiliser multiples, diviseurs et critères de divisibilité", official: "Utiliser les notions de multiples et diviseurs ; connaitre les critères de divisibilité par 3 et par 9." },
    ],
  },
  {
    code: "5e.relatifs", programme: "2026", niveau: "5e", theme: "nombres", title: "Nombres relatifs",
    competences: [
      { code: "5e.relatifs.definir", title: "Comprendre les nombres relatifs, l'opposé, la valeur absolue", official: "Définir les nombres relatifs ; définir l'opposé et la valeur absolue d'un nombre ; positif, strictement positif, négatif, strictement négatif." },
      { code: "5e.relatifs.reperer", title: "Placer et lire des relatifs sur une droite graduée", official: "Lire l'abscisse d'un nombre relatif sur une droite graduée et placer un nombre relatif d'abscisse donnée." },
      { code: "5e.relatifs.comparer", title: "Comparer et ranger des relatifs", official: "Comparer et ranger dans l'ordre croissant et décroissant des nombres décimaux relatifs." },
      { code: "5e.relatifs.additionner", title: "Additionner des relatifs", official: "Additionner deux, puis plusieurs nombres décimaux relatifs." },
      { code: "5e.relatifs.soustraire", title: "Soustraire des relatifs", official: "Soustraire deux nombres décimaux relatifs." },
      { code: "5e.relatifs.parentheses", title: "Simplifier une écriture avec des parenthèses", official: "Connaitre les situations où les parenthèses sont indispensables ; simplifier l'écriture de sommes comportant des parenthèses ; enchainer additions et soustractions." },
      { code: "5e.relatifs.problemes", title: "Résoudre un problème avec des relatifs", official: "Résoudre des problèmes mobilisant addition et soustraction de nombres décimaux relatifs." },
    ],
  },
  {
    code: "5e.fractions", programme: "2026", niveau: "5e", theme: "nombres", title: "Fractions",
    competences: [
      { code: "5e.fractions.comparer", title: "Comparer des fractions", official: "Comparer des fractions." },
      { code: "5e.fractions.additionner", title: "Additionner et soustraire des fractions", official: "Additionner et soustraire des fractions de dénominateurs quelconques." },
      { code: "5e.fractions.problemes", title: "Résoudre un problème avec des fractions", official: "Résoudre des problèmes avec des additions et soustractions de fractions." },
    ],
  },
  {
    code: "5e.puissances", programme: "2026", niveau: "5e", theme: "nombres", title: "Carrés et cubes",
    competences: [
      { code: "5e.puissances.notation", title: "Écrire un carré ou un cube", official: "Découvrir la notion de puissance d'un nombre et sa notation dans le cas du carré et du cube ; savoir écrire un nombre sous la forme d'une puissance 2 ou 3." },
      { code: "5e.puissances.carres", title: "Connaître les carrés de 0 à 12 et le cube de 10", official: "Connaitre les carrés des entiers de 0 à 12 ; connaitre le cube de 10." },
      { code: "5e.puissances.calculer", title: "Calculer avec des carrés et des cubes", official: "Calculer la valeur numérique d'expressions contenant des puissances simples, additions, soustractions et produits." },
    ],
  },
  {
    code: "5e.litteral", programme: "2026", niveau: "5e", theme: "nombres", title: "Calcul littéral",
    competences: [
      { code: "5e.litteral.formules", title: "Produire et utiliser une formule", official: "Produire des formules (double, triple, carré, successeur, aire, périmètre, etc.) ; calculer la valeur d'une expression littérale par substitution." },
      { code: "5e.litteral.tester", title: "Tester une égalité", official: "Tester si une égalité entre expressions algébriques comportant une variable est vraie ou fausse." },
      { code: "5e.litteral.structure", title: "Reconnaître une somme ou un produit", official: "Déterminer si une expression littérale est une somme ou un produit." },
      { code: "5e.litteral.distributivite", title: "Développer, factoriser, réduire", official: "Exploiter k(a + b) = ka + kb pour factoriser ou développer ; réduire une expression de la forme ax + b." },
      { code: "5e.litteral.demontrer", title: "Démontrer avec le calcul littéral ou un contre-exemple", official: "Démontrer une propriété générale par le calcul littéral ; utiliser un contre-exemple pour démontrer qu'une assertion est fausse." },
      { code: "5e.litteral.equations", title: "Résoudre ax = c ou x + b = c", official: "Modéliser des problèmes par des équations du type ax = c ou x + b = c et les résoudre par des méthodes arithmétiques." },
    ],
  },
  {
    code: "5e.reperage", programme: "2026", niveau: "5e", theme: "geometrie", title: "Repérage",
    competences: [
      { code: "5e.reperage.droite", title: "Se repérer sur une droite graduée", official: "Sur une droite graduée : lire l'abscisse d'un point donné, placer un point d'abscisse donnée." },
      { code: "5e.reperage.plan", title: "Se repérer dans un repère du plan", official: "Dans le plan muni d'un repère orthogonal : lire les coordonnées d'un point, placer un point de coordonnées données." },
    ],
  },
  {
    code: "5e.solides", programme: "2026", niveau: "5e", theme: "grandeurs", title: "Solides et volumes",
    competences: [
      { code: "5e.solides.representer", title: "Représenter un pavé, un prisme, un cylindre", official: "Construire et mettre en relation différentes représentations en perspective cavalière ; mettre en relation perspective et patron." },
      { code: "5e.solides.volume", title: "Calculer un volume", official: "Calculer le volume du cube, du pavé droit, du prisme droit, du cylindre ; calculer l'aire du disque." },
      { code: "5e.solides.unites", title: "Convertir des unités de volume et de capacité", official: "Connaitre et convertir des unités usuelles (volume et capacité)." },
    ],
  },
  {
    code: "5e.symetrie", programme: "2026", niveau: "5e", theme: "geometrie", title: "Symétrie centrale",
    competences: [
      { code: "5e.symetrie.definir", title: "Construire le symétrique d'une figure", official: "Définir le demi-tour, ou symétrie centrale." },
      { code: "5e.symetrie.proprietes", title: "Utiliser les propriétés de la symétrie centrale", official: "Connaitre les propriétés du demi-tour." },
    ],
  },
  {
    code: "5e.angles", programme: "2026", niveau: "5e", theme: "geometrie", title: "Angles et parallèles",
    competences: [
      { code: "5e.angles.paralleles", title: "Utiliser les angles alternes-internes et correspondants", official: "Caractériser le parallélisme par les angles : angles alternes internes, angles correspondants." },
      { code: "5e.angles.somme", title: "Utiliser la somme des angles d'un triangle", official: "Connaitre la somme des angles d'un triangle et savoir la démontrer." },
    ],
  },
  {
    code: "5e.triangles", programme: "2026", niveau: "5e", theme: "geometrie", title: "Triangles",
    competences: [
      { code: "5e.triangles.construire", title: "Construire un triangle", official: "Construire des triangles à partir de données partielles." },
      { code: "5e.triangles.mediatrices", title: "Utiliser médiatrices et cercle circonscrit", official: "Connaitre les propriétés des médiatrices et du cercle circonscrit." },
      { code: "5e.triangles.hauteurs", title: "Tracer hauteurs et médianes", official: "Définir et tracer les hauteurs et les médianes dans un triangle ; savoir qu'elles sont concourantes." },
      { code: "5e.triangles.aire", title: "Calculer l'aire d'un triangle", official: "Calculer l'aire d'un triangle ; démontrer qu'une médiane partage un triangle en deux triangles d'aires égales." },
    ],
  },
  {
    code: "5e.parallelogrammes", programme: "2026", niveau: "5e", theme: "geometrie", title: "Parallélogrammes",
    competences: [
      { code: "5e.parallelogrammes.construire", title: "Construire un parallélogramme", official: "Définir le parallélogramme ; construire des parallélogrammes." },
      { code: "5e.parallelogrammes.proprietes", title: "Utiliser les propriétés des côtés et des diagonales", official: "Connaitre les propriétés caractéristiques des côtés opposés et des diagonales ; les utiliser pour construire ou donner la nature d'un quadrilatère." },
      { code: "5e.parallelogrammes.particuliers", title: "Reconnaître rectangle, losange, carré", official: "Définir les parallélogrammes particuliers et connaitre leurs propriétés caractéristiques." },
      { code: "5e.parallelogrammes.aire", title: "Calculer l'aire d'un parallélogramme", official: "Savoir calculer l'aire d'un parallélogramme et de figures complexes ; conversions d'unités de longueur et d'aire." },
    ],
  },
  {
    code: "5e.statistiques", programme: "2026", niveau: "5e", theme: "donnees", title: "Statistiques",
    competences: [
      { code: "5e.statistiques.frequences", title: "Calculer des effectifs et des fréquences", official: "Recueillir et organiser des données ; calculer des effectifs et des fréquences." },
      { code: "5e.statistiques.diagrammes", title: "Lire et construire un diagramme", official: "Lire, interpréter et représenter des données sous forme de tableau, de diagramme ou de graphique ; choisir une représentation adaptée." },
      { code: "5e.statistiques.moyenne", title: "Calculer et interpréter une moyenne", official: "Calculer et interpréter la moyenne simple d'une série de données." },
    ],
  },
  {
    code: "5e.probabilites", programme: "2026", niveau: "5e", theme: "donnees", title: "Probabilités",
    competences: [
      { code: "5e.probabilites.vocabulaire", title: "Utiliser le vocabulaire du hasard", official: "Utiliser le vocabulaire des probabilités dans des contextes concrets : expérience aléatoire, issue, évènement." },
      { code: "5e.probabilites.equiprobabilite", title: "Attribuer une probabilité dans un cas simple", official: "Attribuer des probabilités dans des cas simples (équiprobabilité)." },
    ],
  },
  {
    code: "5e.proportionnalite", programme: "2026", niveau: "5e", theme: "donnees", title: "Proportionnalité",
    competences: [
      { code: "5e.proportionnalite.reconnaitre", title: "Reconnaître une situation de proportionnalité", official: "Identifier des situations de proportionnalité dans des contextes concrets ; reconnaitre une situation de proportionnalité à partir d'un tableau ou d'un graphique." },
      { code: "5e.proportionnalite.coefficient", title: "Utiliser un coefficient de proportionnalité", official: "Utiliser un coefficient de proportionnalité dans des contextes concrets (prix unitaire, vitesse moyenne, échelle)." },
      { code: "5e.proportionnalite.pourcentages", title: "Calculer et appliquer un pourcentage", official: "Utiliser des proportions, des pourcentages ; calculer, appliquer des proportions, des pourcentages." },
      { code: "5e.proportionnalite.graphique", title: "Représenter la proportionnalité par un graphique", official: "Représenter une situation de proportionnalité par un tableau ou un graphique ; caractériser graphiquement la proportionnalité." },
    ],
  },
  {
    code: "5e.fonctions", programme: "2026", niveau: "5e", theme: "donnees", title: "« En fonction de »",
    competences: [
      { code: "5e.fonctions.tableau", title: "Produire et lire un tableau de valeurs", official: "Produire un tableau de valeurs ; lire et interpréter un tableau de valeurs ; traduire une dépendance par un tableau à partir d'une formule." },
      { code: "5e.fonctions.graphique", title: "Placer et lire des points dans un repère", official: "Placer dans un repère des points correspondant à un tableau de valeurs ; lire et interpréter un graphique cartésien." },
      { code: "5e.fonctions.formule", title: "Écrire une formule simple entre deux grandeurs", official: "Produire une formule simple représentant la dépendance de deux grandeurs." },
    ],
  },
  {
    code: "5e.informatique", programme: "2026", niveau: "5e", theme: "algo", title: "Pensée informatique",
    competences: [
      { code: "5e.informatique.sequencer", title: "Séquencer des instructions simples", official: "Manipuler des instructions simples et les séquencer." },
      { code: "5e.informatique.entrees", title: "Identifier les entrées et les sorties d'un programme", official: "Identifier les entrées et sorties d'un programme." },
      { code: "5e.informatique.expressions", title: "Écrire et prévoir une expression informatique", official: "Représenter des formules sous forme d'expression informatique en langage par blocs ; prévoir la valeur d'une expression avant son exécution." },
      { code: "5e.informatique.modifier", title: "Analyser et modifier un programme simple", official: "Analyser un programme simple donné et modifier ses paramètres." },
      { code: "5e.informatique.boucle", title: "Utiliser une boucle « répéter »", official: "Effectuer une boucle inconditionnelle simple permettant de répéter une séquence linéaire d'instructions." },
    ],
  },
];
