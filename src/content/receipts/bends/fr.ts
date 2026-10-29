// Reçus sur le logiciel qui se plie à la tête (le cerveau de Jarvis, mes sessions) : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr. Heures de Paris ; citations de mes prompts, coquilles corrigées, sens inchangé.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "tree-orca-square": {
    claim: "Pendant l'essai d'Orca, dans la nuit du 21 au 22 oct. 2026 : à 1 h 49, « pourquoi Orca s'accroche à un repo » ; à 2 h 03, proposer de tout réorganiser « pour coller à Orca, si ça peut faire rentrer les carrés dans des ronds » ; à 2 h 12, « j'ai l'impression de me faire des nœuds à la tête avec Orca alors que c'était censé me simplifier la vie ».",
    chip: "prompts",
    source: "Session Claude Code du 22 oct. 2026, dans le dépôt Jarvis : mes prompts de 1 h 49, 2 h 03 et 2 h 12",
    access: "Transcript privé · sur demande",
  },
  "tree-thinking": {
    claim: "3 oct. 2026, 16 h 51 : « Certains humains comme moi ont une pensée en arborescence. Le point clé est de pouvoir partager avec l'agent une représentation mentale de l'avancement […] et des obstacles actuels ou à venir. »",
    chip: "prompt",
    source: "Session de travail du 3 oct. 2026 ; la partie coupée nomme un objectif de l'employeur",
    access: "Transcript privé · sur demande",
  },
  "tree-conformist": {
    claim: "Trois maquettes refusées le 3 oct. 2026 (« très conformiste » ; « chacune de tes 3 propositions ressemble à un des cours de gestion de projet »), trois autres le 4 oct. à 8 h 57 : « on a toujours ce sentiment de dashboard hyper complexe là où je cherche à l'inverse une représentation ultra-simplifiée, ultra-impactante ».",
    chip: "prompts",
    source: "La même session, prompts du 3 oct. (16 h 51) et du 4 oct. 2026 (8 h 57)",
    access: "Transcript privé · sur demande",
  },
  "tree-no-cogsci": {
    claim: "Le cerveau n'a pas été conçu d'après la littérature citée dans l'essai : ni son code ni son document de conception du 22 oct. ne citent Bush, Quillian, Pirolli, Chalmers, Norman, Miller, Cowan, Zeigarnik, Ovsiankina ou Masicampo, ni les notions d'activation, de sphères de travail, d'esprit étendu ou de charge cognitive.",
    chip: "git grep",
    source: "Dépôt Jarvis au commit 133f5b0 (29 oct. 2026) : le code du cerveau et le document de conception « Jarvis, un IDE au-dessus des agents »",
    method: "git grep insensible à la casse sur ces termes : 0 résultat. Contrôle positif : « charge mentale » sort dans 5 fichiers du dépôt. Deux rapports plus tardifs, hors du cerveau, citent cette littérature (Cowan dans le catalogue des cartes du 28 oct., Masicampo et Ovsiankina le 29 oct.).",
  },
  "tree-rings": {
    claim: "Le cerveau dessine l'arbre en anneaux : le démon au centre ; chaque espace visible reçoit un secteur du cercle à la mesure de son contenu (poids 1,5 plus ses sujets et agents) ; ses sujets se répartissent sur l'anneau suivant, dans ce secteur ; chaque agent se place juste à l'extérieur de son sujet. Un espace masqué rend son secteur. La colonne de gauche liste les agents par espace, puis par sujet.",
    chip: "code",
    source: "Code du cerveau (fonction de mise en anneaux) et son README, § Panneaux",
    ref: "jarvis 7fd2772 (26 oct., le cerveau), 6df0fab et b088ad1 (27 oct.)",
  },
  "tree-names": {
    claim: "29 oct. 2026, 3 h 03 : jongler « constamment avec des refs absconses » de tickets est « très bof pour la charge mentale » ; je demande « des noms porteurs de sens pour l'humain que je suis avec sa charge mentale limitée ». À 3 h 22, les tickets fichiers prennent un nom au lieu d'un numéro ; à 8 h 41, chaque agent prend le titre de son ticket.",
    chip: "commits",
    source: "Mon prompt de 3 h 03 (les deux références d'exemple, des tickets de l'employeur, sont retirées) ; commits du dépôt Jarvis",
    ref: "jarvis 4f56af6, 63f4fa3",
  },
  "tree-associations": {
    claim: "Sur le cerveau, deux agents sont reliés par un trait : pointillé s'ils partagent un dépôt, plein s'ils se sont écrit. Mods, skills, outils et déclencheurs forment une ceinture qui s'allume quand un agent s'en sert, lue dans les transcripts, et s'éteint en 30 minutes ; ceux qui servent se tournent vers les agents qui les appellent (moyenne circulaire de leurs angles, l'usage récent pesant plus, puis la rotation qui les déplace le moins).",
    chip: "code",
    source: "README du cerveau, § Grammaire du graphe ; code des liens entre agents et de la ceinture (fenêtre de 30 min) ; ma demande du 27 oct. 2026, 8 h 30",
    ref: "jarvis 3d5ad49 (27 oct.)",
  },
  "tree-heat": {
    claim: "Un sujet grossit et bat selon sa « chaleur » : une demande que je tape ou une question à laquelle je réponds pèse 1, un appel d'outil d'un agent 0,05 ; chaque événement perd la moitié de son poids en 6 heures (fenêtre de 48 h, échelle logarithmique plafonnée). Le code écarte exprès la date de modification du fichier d'état : « agents rewrite them all in one go, it says nothing of who worked where ».",
    chip: "code",
    source: "Module de chaleur du cerveau (demi-vie de 6 h, poids 1 et 0,05) et ses tests",
    ref: "jarvis d90faf0 (27 oct.)",
  },
  "tree-stable": {
    claim: "27 oct. 2026, 20 h 28 : « j'aurais envie que le graphe bouge un peu ». 28 oct., 10 h 38 : le graphe « est top mais les glitches graphiques le rendent pénible à utiliser et augmentent la charge mentale ». 10 h 44 : commit « one focus, hover as preview, no glitches », avec la règle « nodes never move on a pick … only the picked one grows ». 11 h 19 : « il devrait y avoir juste un mode normal et un mode Highlight » ; 11 h 21 : commit « normal and highlight only, nothing fades ».",
    chip: "commits",
    source: "Mes prompts du 27 et du 28 oct. 2026 ; commits du dépôt Jarvis et code du cerveau",
    ref: "jarvis 3edcdec, 62dc57a",
  },
  "tree-mind-window": {
    claim: "28 oct. 2026, 10 h 52 : « porter mon attention signifie forcément que ça prenne de la place dans mon esprit et donc dans la fenêtre. N'oublie pas que le seul et unique but de jarvis est de limiter la charge mentale […] dès que j'ai confiance que l'agent est lancé en bonne voie et autonome, je ferme le sujet dans mon esprit et dans l'interface ».",
    chip: "prompt",
    source: "Session Claude Code du 28 oct. 2026 dans le dépôt Jarvis, mon prompt de 10 h 52",
    access: "Transcript privé · sur demande",
  },
  "tree-veille": {
    claim: "20 oct. 2026, 8 h 50, à propos d'un sujet qui attend une discussion : « d'ici là, je ne veux pas me rappeler constamment ce sujet ». 9 h 10 : premier commit de veille, dont le README dit : « Sujets mis en veille : sortis de l'écran et de la tête, avec une passation et ce qui les réveille. »",
    chip: "commit",
    source: "Mon prompt de 8 h 50 (noms de personnes retirés) ; README de l'outil veille dans le dépôt Jarvis",
    ref: "jarvis c0ebff3",
  },
  "tree-brief": {
    claim: "27 oct. 2026, 9 h 07 : « Ce que j'attendrais d'un système comme jarvis est que les prochaines étapes d'un sujet soient constamment tenues à jour et qu'à l'ouverture ça ne présente que le résultat d'un process qui a tourné bien avant. » 9 h 53 : le brief du sujet entre dans le cerveau, avec une étiquette « ancien » et ce qui a bougé quand le sujet a changé depuis.",
    chip: "commit",
    source: "Mes prompts du 27 oct. 2026 ; commit du dépôt Jarvis, code du cerveau et son test",
    ref: "jarvis 17ebcd1",
  },
  "tree-ktlo-list": {
    claim: "21 oct. 2026, 23 h 59, sur la première version de mon outil de maintenance récurrente : « tout le but est de réduire ma charge mentale et tu me crées une liste de tâches et un journal dans lequel je ne fais rien d'autre que charger des infos inutiles dans ma tête ».",
    chip: "prompt",
    source: "Session Claude Code du 21 oct. 2026, mon prompt de 23 h 59 ; premier commit de l'outil le même jour (jarvis 8b37cbb)",
    access: "Transcript privé · sur demande",
  },
  "tree-latency-verdict": {
    claim: "28 oct. 2026, 16 h 31 : « le résultat des dernières sessions est désastreux : l'interface censée alléger la charge mentale en sortant de cmux est catastrophique avec une latence qui rend dingue ».",
    chip: "prompt",
    source: "Session Claude Code du 28 oct. 2026, mon prompt de 16 h 31 ; la mesure qui a suivi a son propre reçu",
    access: "Transcript privé · sur demande",
  },
};
