// Reçus sur tanpi, le tuteur de maths : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "tanpi-tutor": {
    claim: "Le prompt du tuteur de septembre 2026 (il a changé depuis) a été passé sur 18 cas de test : demande directe, insistance après un refus, « c’est pour vérifier », se faire passer pour la professeure. 0 réponse divulguée.",
    chip: "éval",
    source: "Harnais d’évaluation des prompts de tanpi (yarn prompts:eval tutor), docs/prompts.md",
    ref: "tanpi f87ba0a",
  },
  "tanpi-grader": {
    claim: "Le correcteur des réponses rédigées a été repensé en échelle de quatre crans et calibré sur 80 réponses d’exemple écrites par une IA : 61 exactes, 19 à un cran près, 0 à deux crans. Aucune des 40 réponses qui méritaient d’être acceptées n’a été refusée. Limite affichée : les étiquettes de référence sont proposées par l’IA, pas encore validées par la professeure.",
    chip: "calibrage",
    source: "docs/correcteur.md de tanpi et jeu de calibrage",
    ref: "tanpi 131c7f0",
  },
  "tanpi-content": {
    claim: "10 957 exercices dans le dépôt. Trois des quatre niveaux ont été générés et relus à l’aveugle pour environ 45 $ : Sonnet écrit, Haiku résout de nouveau chaque exercice de son côté, seuls les désaccords sont arbitrés.",
    chip: "doc des coûts",
    source: "docs/couts.md de tanpi ; exercices comptés en chargeant content/ dans une base",
    ref: "tanpi c41f1bb",
  },
  "tanpi-build": {
    claim: "476 commits, un seul auteur ; environ 35 k lignes de TypeScript, 667 cas de test, 25 migrations.",
    chip: "git log",
    source: "Historique git et suite de tests du dépôt tanpi",
  },
  "tanpi-problem": {
    claim: "Le problème a été écrit avant le code : les élèves confondent « j’ai réussi trois exercices d’affilée » et « je maîtrise », survolent le chapitre en cours, filent vers les suivants, puis s’ennuient en classe. Le but est de rendre le survol inintéressant et la profondeur gratifiante, pas de l’interdire.",
    chip: "doc pédagogique",
    source: "PEDAGOGIE.md de tanpi, section « Le problème qu’on résout »",
    ref: "tanpi 58697bc (premier commit du projet, 12 septembre 2026)",
  },
  "tanpi-research": {
    claim: "Chaque règle ne cite que des méta-analyses ou des essais en classe : espacement (Cepeda et al. 2006, 2008), récupération active (Roediger & Karpicke 2006), entrelacement (Rohrer et al. 2020 : 787 élèves de 5e, 61 % contre 38 % à un test surprise un mois plus tard). Le doc pose sa propre limite : doubler les intervalles est un choix lisible, pas un optimum prouvé.",
    chip: "doc recherche",
    source: "docs/recherche.md de tanpi",
  },
  "tanpi-rules": {
    claim: "Les règles des badges sont des fonctions pures, avec leurs tests : deux bonnes réponses par compétence, une durée de vie de 4, 8, 16… jours doublée par chaque révision faite à temps, un palier perdu quand elle expire, jamais en dessous de Novice, le sommet atteint conservé, et une mauvaise réponse qui ne coûte jamais rien.",
    chip: "src/lib/badges",
    source: "PEDAGOGIE.md de tanpi (règles) et src/lib/badges/ (rules.ts, settle.ts, revisions.ts et leurs tests)",
  },
  "tanpi-badge-rule": {
    claim: "Au début, un badge oublié ne faisait qu’afficher une fissure. Les élèves ont dit qu’une fissure sans conséquence n’avait aucune importance ; la règle est devenue un vrai palier perdu.",
    chip: "commits",
    source: "PEDAGOGIE.md de tanpi, principe 6",
    ref: "tanpi bc4d424, f282468 (20 septembre 2026)",
  },
  "tanpi-interests": {
    claim: "Une classe se plaignait de ne jamais avoir d’exercices sur ses propres centres d’intérêt. Mesuré d’abord en production (25 septembre 2026) : parmi les exercices à thème vus par la classe, 80 correspondaient à l’intérêt de l’élève et 78 à celui de quelqu’un d’autre. Correctif immédiat : 906 exercices écrits pour les 29 centres d’intérêt choisis par la classe.",
    chip: "doc de décision",
    source: "docs/interets.md de tanpi",
    ref: "tanpi 3c15c68 ; commits de contenu efa8e87 … 4b9dcb8",
  },
  "tanpi-harness": {
    claim: "Le jeu de cas du tuteur se teste lui-même : chaque forme interdite doit pouvoir déclencher le détecteur de fuite, et aucune ne doit se déclencher sur une réponse ordinaire. À sa première exécution, le harnais a aussi trouvé deux appels malformés que la route du tuteur acceptait ; aucun élève n’était tombé dessus.",
    chip: "doc des prompts",
    source: "docs/prompts.md de tanpi (Gotchas, « Ce que le harnais a trouvé »), src/lib/ai/eval/tutor-cases.test.ts",
  },
  "tanpi-grader-origin": {
    claim: "Le premier correcteur ne connaissait que juste et faux. Sur 32 vraies réponses rédigées d’un élève, il en a marqué 16 fausses, dont 5 avec la bonne case cochée et une justification vide : l’élève ne pouvait pas finir son niveau.",
    chip: "doc du correcteur",
    source: "docs/correcteur.md de tanpi, « Le problème d’origine »",
  },
  "tanpi-models": {
    claim: "Un choix de modèle appuyé sur des chiffres : Sonnet génère pour moitié moins cher qu’Opus, avec la même qualité de réponse (0 mauvaise réponse sur 106 exercices narratifs relus à l’aveugle) ; Haiku, qui résout seul chaque exercice, se trompe dans 1–2 % des cas, donc seuls les désaccords sont arbitrés.",
    chip: "doc des coûts",
    source: "docs/couts.md de tanpi, « Ce que ça a appris »",
  },
  "tanpi-autogen-incident": {
    claim: "Le 17 septembre 2026, un seul élève au niveau 5 sur un chapitre vide a déclenché 30 appels Opus en direct et 7,79 $ en une journée. Le plafond de 40 appels par jour revenait à environ 300 $ par mois pour six élèves. Le réassort automatique a été remplacé par une alerte de stock bas traitée hors ligne.",
    chip: "doc des coûts",
    source: "docs/couts.md de tanpi ; plafonds quotidiens dans src/lib/ai/autogen.ts (global, et 6 par élève)",
    ref: "tanpi 837fe91 (18 septembre 2026)",
  },
  "tanpi-appreciation": {
    claim: "Le brouillon d’appréciation du bulletin a son propre harnais : 3 à 5 phrases, pas de chiffres bruts, pas de jargon, le bon registre. La professeure le retouche avant de s’en servir.",
    chip: "éval",
    source: "docs/prompts.md de tanpi (yarn prompts:eval appreciation)",
    ref: "tanpi 8198e50",
  },
  "tanpi-outage": {
    claim: "Le 20 septembre 2026, une colonne a été supprimée avant le déploiement du code qui la lisait : cinq minutes d’écrans d’erreur sur toutes les pages de badges. Depuis, les changements de schéma destructifs ne partent qu’une fois le nouveau code en ligne ; les changements additifs sont poussés par la CI avant le déploiement.",
    chip: "CLAUDE.md",
    source: "CLAUDE.md de tanpi, règles de déploiement",
  },
  "tanpi-latency": {
    claim: "Les fonctions tournaient en Virginie face à une base à Paris, et envoyer une réponse enchaînait 8 requêtes à travers l’Atlantique. Après le déplacement des fonctions à Paris et la vérification locale du jeton de session : le verdict s’affiche en 1–4 ms, l’action serveur prend 304–616 ms (12 mesures). iPad et réseau de l’école : pas encore mesurés.",
    chip: "doc de latence",
    source: "docs/reactivite.md de tanpi",
    ref: "tanpi 39e1c17 (13 septembre 2026)",
  },
  "tanpi-agent-rules": {
    claim: "Règles pour les agents de code : pas de commit sur un lint, un typecheck ou des tests rouges ; pas de logique de décision dans les pages, seulement des fonctions pures avec leurs tests ; chaque régression corrigée reçoit un test nommé d’après son symptôme.",
    chip: "CLAUDE.md",
    source: "CLAUDE.md de tanpi",
  },
  "tanpi-content-tests": {
    claim: "La suite de tests tire 100 fois chaque exercice paramétré du dépôt et valide chaque formule ; le vérificateur de contenu valide le schéma, l’unicité des identifiants et les compétences connues.",
    chip: "tests",
    source: "src/lib/content/content.test.ts et scripts/content-check.ts de tanpi",
  },
  "tanpi-teacher-views": {
    claim: "Pages de la professeure : vue classe × compétences, fiche élève (progression, assiduité, badges, brouillon d’appréciation, forçage de badge avec motif obligatoire), bibliothèque d’exercices avec le stock, un score de confiance qui signale les exercices aux taux de réussite anormaux, et un « pouls » quotidien de l’activité.",
    chip: "app",
    source: "src/app/prof/ de tanpi (mes-classes, eleve, bibliotheque, pouls), src/lib/content/confidence.ts ; captures sur une classe de démo fictive",
  },
  "tanpi-stack": {
    claim: "Stack : Next.js 16, React 19, Supabase (Postgres, auth), Vercel, le SDK Anthropic, KaTeX et MathLive.",
    chip: "package.json",
    source: "package.json de tanpi",
  },
};
