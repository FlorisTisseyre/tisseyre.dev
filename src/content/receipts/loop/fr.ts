// Reçus sur l'amélioration continue supervisée (tanpi, la réconciliation, l'atelier, Jarvis, ma dictée) : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr. Heures de Paris. Rien du texte du livre, aucun nom de client.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "loop-self-learning": {
    claim: "« Notre système se doit d'être auto-apprenant », écrit à un agent le 8 oct. 2026, à propos de mon outillage d'agents.",
    chip: "prompt",
    source: "Historique de mes prompts Claude Code, projet du dépôt Jarvis, 8 oct. 2026, 20 h 06",
    method: "Phrase retrouvée telle quelle dans l'historique le 29 oct. 2026.",
    access: "Historique privé · sur demande",
  },
  "ref-pdsa": {
    claim: "Le cycle d'amélioration vient de Shewhart (1939) ; Deming l'a présenté au Japon en 1950 et l'appelait, jusqu'en 1993, « Shewhart cycle for learning and improvement » (PDSA). L'étape Study compare les données observées à la prédiction : c'est elle qui fait apprendre.",
    chip: "PDSA",
    source: "R. D. Moen et C. L. Norman, « Circling Back », Quality Progress, nov. 2010, p. 23",
    method: "PDF de l'article lu le 29 oct. 2026.",
  },
  "ref-evals": {
    claim: "Pour un produit à base de modèles, des tests rapides se rejouent « every time your code changes », et le jeu est mis à jour « based on new failures we observe in the data ».",
    chip: "Husain 2024",
    source: "Hamel Husain, « Your AI Product Needs Evals », 29 mars 2024",
  },
  "tanpi-flag-circuit": {
    claim: "Jusqu'au 20 sept. 2026, chaque signalement d'élève arrivait avec le même texte figé. Le circuit a été refait ce jour-là (10 commits, de 15 h 22 à 16 h 46) : cinq catégories écrites dans la langue de l'élève (« J'avais juste et ça m'a compté faux »), l'écran qu'il avait sous les yeux, une capture. Chaque signalement retire 20 points de confiance à l'exercice ; sous 50, il part en relecture. Une fois traité, la réponse s'affiche sur l'accueil de l'élève jusqu'à ce qu'il clique « Vu » ; le soir même, un doute traité cesse de pénaliser l'exercice.",
    chip: "code",
    source: "Dépôt tanpi : catégories de signalement, calcul de confiance (−20 par doute, seuil 50), accueil de l'élève (« Ton signalement »)",
    ref: "tanpi ddab886 … 0464da7 (20 sept., 15 h 22-16 h 46), de908fd (20 h 49)",
  },
  "tanpi-flag-day": {
    claim: "Le 20 sept. 2026, deux signalements (un retour du correcteur affiché en échappements, une formule affichée en code brut) sont corrigés à 17 h 13, chacun avec un test qui rejoue son symptôme. Après les quatre corrections du jour, l'étalonnage du correcteur est rejoué sur ses 80 copies : 61 exactes, 19 à un cran, 0 à deux crans, 8 sous-notées et 11 sur-notées, comme avant. « Une retouche de prompt qui déplace le jugement sans qu'on le sache est précisément ce que cette mesure existe pour attraper. »",
    chip: "étalonnage",
    source: "Dépôt tanpi : les deux correctifs et leurs tests ; doc du correcteur, section « La mesure, 20 septembre 2026 »",
    method: "Matrice attendu × obtenu de la doc ; l'étalonnage reste un accord entre deux jugements d'IA, limite écrite dans la doc.",
    ref: "tanpi 7fa6298, fbfee06 (17 h 13), 9837f62 (22 h 33)",
  },
  "tanpi-gen-harness": {
    claim: "Le harnais qui mesure le prompt de génération d'exercices a fait passer les erreurs de style de 19 à 2 (19, puis 3, 4 et 2 ; erreurs de schéma 0, 3, 0, 0). Une consigne ajoutée pour un incident isolé (l'échappement JSON) rendait illisible une correction sur quatre ; elle a été retirée.",
    chip: "harnais",
    source: "Dépôt tanpi, doc des prompts, sections « Ce que la première mesure a montré » et « Une consigne qui a empiré les choses »",
    ref: "tanpi 8497844 (19 sept. 2026), 62d8723, 8fd14b7",
  },
  "tanpi-review-rules": {
    claim: "La professeure a relu 40 exercices générés : 24 commentés, 19 modifiés. Cinq minutes après le commit de l'outil de relecture, un guide de style en est tiré, puis des règles vérifiées par script. Au tour suivant, sur 20 exercices pré-remplis par ces règles : un seul commentaire.",
    chip: "relecture",
    source: "Dépôt tanpi : les deux tours de relecture (JSON), les exemples (« Les commentaires sont ceux de la prof »), le script de style",
    method: "Comptes sur les JSON : commentaire non vide ; texte modifié différent de l'original.",
    ref: "tanpi cb2a911 (13 sept., 23 h 39), bcfbcad (23 h 44), b92641f, 4d109fa",
  },
  "recon-replay": {
    claim: "À chaque changement, on rejoue toutes les journées figées et tout le jeu de non-régression ; le script de non-régression sort en erreur dès qu'une seule ligne diverge de l'attendu. Les cas à creuser viennent de trois sources : des signalements humains, le rejeu quotidien trié par pire score, et une analyse écrite par un agent pour chaque périmètre de la journée.",
    chip: "scripts",
    source: "Dépôt de travail (2026) : script de non-régression, comparaisons de 9 rejeux du 17 au 24 avril, procédure d'analyse, 96 analyses écrites par un agent",
    access: "Dépôt de travail, privé",
  },
  "recon-cases": {
    claim: "Deux jeux de cas : 12 journées réelles complètes figées en local, et un jeu de non-régression de 21 opérations, chacune avec son résultat attendu et le pourquoi, révisé 20 fois. Un script extrait une opération d'une journée et l'ajoute au jeu (2 avril 2026).",
    chip: "jeu de cas",
    source: "Dépôt de travail : manifeste des 12 cas, fichier des résultats attendus (21 lignes, 20 commits), script d'extraction, historique des versions (v0.3.0 : « a real shift toward an improvement loop driven by real-world cases »)",
    method: "wc -l, git log sur chaque fichier, git log --diff-filter=A.",
    access: "Dépôt de travail, privé",
  },
  "recon-ab": {
    claim: "Le 7 avril à 18 h 17, un cas réel entre dans le jeu, en échec ; à 18 h 21, un correctif (une garde). Le 8 avril à 10 h 56, un second cas réel, d'une autre journée, montre que la garde est trop large : elle bloquait 6 appariements légitimes. À 11 h 30, la garde est resserrée : elle protège le premier cas et débloque le second ; à 11 h 37, l'attendu est mis à jour.",
    chip: "commits",
    source: "Cinq commits du dépôt de travail, dont le corps du correctif : « This was too broad… preserves the original protection for cases like C01… Fixes case C06 »",
    access: "Dépôt de travail, privé",
  },
  "recon-moving-day": {
    claim: "La journée de référence était relue depuis le système vivant, donc son périmètre bougeait : le rapport de la même journée couvrait 16, puis 19, 23 et 27 périmètres selon le commit (du 9 au 24 avril). Seuls les cas figés donnaient un avant/après honnête.",
    chip: "git show",
    source: "Rapport de la journée de référence à quatre commits du dépôt de travail",
    method: "git show du rapport à chaque commit, puis longueur de la liste des périmètres.",
    access: "Dépôt de travail, privé",
  },
  "recon-cadence": {
    claim: "47 versions étiquetées entre le 30 mars et le 24 avril 2026 (v0.1.0 → v0.25.1).",
    chip: "git tag",
    source: "Étiquettes git du dépôt de travail",
    method: "git tag -l 'v0.*' --sort=creatordate.",
    access: "Dépôt de travail, privé",
  },
  "recon-live": {
    claim: "AI Reconciliation « finds the root cause of every gap between sunday payments and the POS ». « Launched in April on selected venues. Now live for every restaurant. » Chez Dishoom : « For the servers, they leave their shift happy, on time. »",
    chip: "PDG de sunday",
    source: "Victor Lugger, PDG de sunday, post LinkedIn du 7 déc. 2026",
    method: "Post public lu le 17 déc. 2026.",
  },
  "atelier-observe-sources": {
    claim: "Pour améliorer l'agent de la romancière, mon agent de développement lit trois choses : les transcripts bruts des sessions de son agent (19 du 21 au 28 oct.), l'état des conversations de l'atelier, et l'historique git du livre, où chaque version porte le message qui l'a demandée (1 223 commits avec ce trailer).",
    chip: "sources",
    source: "Dépôts de l'atelier et du livre ; sessions de développement du 21 et du 22 oct. 2026",
  },
  "atelier-compaction": {
    claim: "Le 21 oct., la conversation de la romancière tournait depuis le début de l'après-midi ; son agent avait subi une compaction automatique à 18 h 21, à 966 998 tokens. Premier essai, compacter à 400 000 : la compaction tombait en plein tour, retour arrière 7 minutes plus tard. Second essai, à 21 h 46 : l'atelier compacte lui-même entre deux tours, au-delà de 300 000 tokens. Sur les 19 sessions jusqu'au 28 oct. : plus aucune compaction automatique, 6 compactions déclenchées par l'atelier entre 301 120 et 495 626 tokens ; contexte maximal de 492 766, contre 962 341 le 21 oct.",
    chip: "transcripts",
    source: "Commits du dépôt de l'atelier ; transcripts de son agent (événements de compaction, champ usage)",
    method: "Un passage Python sur les 19 transcripts : déclencheur et taille avant chaque compaction ; contexte = entrée + lecture et création de cache, maximum par jour.",
    ref: "atelier a68acf1 (21 h 29), c66bfda (retour arrière, 21 h 36), d0e352b (21 h 46)",
  },
  "atelier-delete": {
    claim: "Son agent a dit à la romancière qu'il était « incapable » de supprimer un chapitre : il n'avait pas d'outil pour ça. Neuf minutes après, un outil de suppression et une ligne de consigne. L'essai réel a fait apparaître un second défaut (le chapitre disparaissait puis réapparaissait) ; il a son test, rouge sans le correctif.",
    chip: "commits",
    source: "Session de développement du 22 oct. 2026, 0 h 16 ; commits du dépôt de l'atelier",
    ref: "atelier d6e421f (0 h 25), d6bd3ff (0 h 30, le test)",
  },
  "atelier-lock": {
    claim: "Je voulais une consigne : « ne plus écrire dans le tome 1 sauf mention explicite ». L'agent de développement a recommandé un verrou dans le code plutôt qu'une consigne, que son agent « suivrait presque toujours, mais rien ne l'empêcherait d'écrire ». La mention est devenue un geste de la romancière : un cadenas qu'elle ouvre pour un seul message.",
    chip: "décision",
    source: "Session de développement du 24 oct. 2026, page de décisions, point 3 « Le verrou » ; commit du 25 oct. et ses tests",
    method: "Citation relue dans le transcript le 29 oct. 2026.",
    ref: "atelier d246669",
  },
  "atelier-no-eval": {
    claim: "Limite : l'atelier n'a pas de jeu de conversations rejouées. Ses tests vérifient la mécanique autour du modèle avec un faux agent scripté, un test par incident ; le comportement du modèle lui-même n'est vérifié que par des essais ponctuels sur une copie du livre, non conservés.",
    chip: "tests",
    source: "Dépôt de l'atelier : le faux agent des tests ; aucun fichier d'évaluation dans le code, les scripts ni la doc",
  },
  "jarvis-retro": {
    claim: "En fin de session, le skill retro ne garde que des événements réels de la session (casse, correction de ma part, friction répétée, hypothèse fausse), trois leçons au plus, et envoie chacune là où elle sera lue : d'abord un contrôle mécanique (règle de lint, étape de CI, hook), la doc en dernier recours. Sa consigne : « une rétro qui produit trois lignes de doc a échoué ». Un contrôle mécanique n'est mis en place qu'avec mon accord.",
    chip: "SKILL.md",
    source: "Skill retro du dépôt Jarvis (créé le 18 sept. 2026, 11 commits)",
    ref: "jarvis b074474",
  },
  "jarvis-harness-inbox": {
    claim: "Quand une session bute sur l'outillage lui-même, la commande /harness <constat> écrit le constat, daté, dans une boîte du dépôt Jarvis ; une session dédiée le traite, puis efface la ligne.",
    chip: "code",
    source: "Mod handoff du dépôt Jarvis (commande harness) et la boîte de réception de l'outillage",
    method: "Lecture du code. Usage non compté : la boîte se vide quand elle est traitée.",
  },
  "ref-judges": {
    claim: "Un modèle-juge peut atteindre « over 80% agreement, the same level of agreement between humans » (Zheng et al., NeurIPS 2023) ; mais les critères se construisent en notant : « users need criteria to grade outputs, but grading outputs helps users define criteria » (Shankar et al., UIST 2024, « criteria drift »).",
    chip: "arXiv",
    source: "L. Zheng et al., « Judging LLM-as-a-Judge », arXiv:2306.05685 ; S. Shankar et al., « Who Validates the Validators? », arXiv:2404.12272",
    method: "Résumés relus le 29 oct. 2026.",
  },
  "dictation-loop": {
    claim: "Depuis le 26 oct. 2026, une tâche quotidienne règle ma dictée vocale (whisper en local). Chaque prise est gardée avec son audio ; un agent écrit le texte de référence en prenant pour vérité les corrections que j'ai faites dans le prompt envoyé ensuite ; il propose un vocabulaire et des corrections, rejoue toutes les prises et ne garde le changement que s'il fait moins d'erreurs au total et qu'aucune prise n'empire. Sinon il ne change rien.",
    chip: "tâche",
    source: "Dépôt Jarvis : la consigne de la tâche quotidienne et le banc de comparaison (il ne sort en succès que si le résultat est meilleur sans aucune prise pire)",
    ref: "jarvis 599b2d7, b1f2460 (26 oct.)",
  },
  "dictation-scores": {
    claim: "26 oct. : 1 prise de référence, mots faux 14,0 % → 9,6 %. 27 oct. : 52 prises, 3,0 % → 2,6 %, prises exactes 33 → 36 ; le brouillon de vocabulaire dégradait 2 prises et a été écarté. 28 oct. : 93 prises, 3,4 % → 3,1 %, exactes 63 → 65 ; l'ajout au vocabulaire dégradait, laissé tel quel. Le score monte d'un jour à l'autre parce que le jeu grandit ; l'avant/après se fait toujours sur le même jeu.",
    chip: "scores",
    source: "Journal local des scores de dictée ; résultats de la tâche quotidienne (avant → après) ; commits de réglage du vocabulaire dans le dépôt Jarvis",
    ref: "jarvis 0d56cf2, c30e05d, ecb3110",
    access: "Fichiers locaux · sur demande",
  },
  "tanpi-loop-gaps": {
    claim: "Trous de la boucle au 29 oct. 2026 : aucune sonde ne surveille le compteur de signalements (les trois sondes de tanpi portent sur la réserve d'exercices, le correcteur et le pouls du site) ; les jeux d'évaluation des prompts n'ont pas bougé depuis le 20 sept., aucun cas n'y est entré depuis un signalement ; l'étalonnage du correcteur avec la professeure est encore ouvert.",
    chip: "état",
    source: "Liste des sondes de surveillance ; git log des jeux d'évaluation de tanpi (dernier commit le 20 sept. 2026) ; une issue tanpi ouverte depuis le 22 sept.",
    ref: "tanpi 8198e50",
  },
};
