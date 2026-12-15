// Reçus sur Jarvis, le système au-dessus des agents : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "jarvis-commits": {
    claim: "1 006 commits sur Jarvis entre le 17 novembre et le 9 décembre 2026 : trois semaines, un ingénieur et ses agents. Le 17 novembre, Jarvis a eu son propre dépôt ; avant, 801 commits du 15 septembre au 29 octobre.",
    chip: "git log",
    source: "Historique git du dépôt Jarvis",
    method: "Commits comptés dans le dépôt Jarvis le 9 décembre 2026 : git log | wc -l",
  },
  "jarvis-mods": {
    claim: "23 mods construits sur l’API de plugins de Claude Code : panneaux, hooks, garde-fous, un gardien de quota, des agents qui se parlent.",
    chip: "manifeste",
    source: "Manifeste de la marketplace de plugins du dépôt Jarvis",
    ref: "claude/mods/.claude-plugin/marketplace.json",
  },
  "jarvis-clis": {
    claim: "56 outils en ligne de commande conçus pour les agents : une porte par besoin, une sortie courte, les mêmes codes de sortie partout.",
    chip: "tools/",
    source: "Dossier tools/ du dépôt Jarvis, un README par outil",
  },
  "exec-storm": {
    claim: "Lancement de processus ramené de 255 ms à 2 ms. Mon propre outillage d’arrière-plan lançait 15 000 à 18 000 processus par heure et saturait la file de l’agent de sécurité du portable. Dix lancements sont passés de 2,9–3,3 s à 0,03–0,16 s en une soirée, sans rien demander à l’IT.",
    chip: "série de mesures",
    source: "Temps de lancement mesurés sur le portable le 28 octobre 2026 ; chaque lanceur classé par lancements par heure",
    method: "time (for i in {1..10}; do /usr/bin/true; done)",
    ref: "jarvis d8d3ca9 … db58dad ; rapport jarvis-combine (b2954ab)",
  },
  "ui-latency": {
    claim: "Latence de l’interface du cockpit ramenée de 3–5 s à 17 ms, une fois le vrai goulot mesuré au lieu d’être deviné.",
    chip: "rapport",
    source: "Rapport de performance du cockpit Jarvis",
    ref: "jarvis 40ac8bf, b2954ab",
  },
  "tokens-gradle": {
    claim: "La sortie de tests d’un backend Kotlin réduite de 138 k à 4,6 k tokens (−97 %) par un adaptateur de sortie écrit pour les agents. L’adaptateur Vitest économise 84–92 %, compté avec l’API de comptage de tokens.",
    chip: "README",
    source: "README des outils de sortie compacte Gradle et Vitest",
  },
  "ktlo-checks": {
    claim: "15 102 vérifications de maintenance sur 26 tâches récurrentes, du 21 octobre au 9 décembre 2026 ; 11 269 closes « ok » par un simple script. Un agent ne se réveille que sur un fait nouveau.",
    chip: "journal des runs",
    source: "Journal d’exécution de l’outil de maintenance (runs.jsonl)",
    ref: "premier commit jarvis 8b37cbb (21 oct.)",
  },
  "sota-verified": {
    claim: "La conception de Jarvis repose sur un état de l’art qu’un vérificateur séparé a contrôlé : 45 affirmations confirmées, 3 corrigées, chaque correction reportée dans la conception.",
    chip: "doc de conception",
    source: "Document de conception « Jarvis : un IDE au-dessus des agents », 22 octobre 2026",
    ref: "jarvis d7ef364",
  },
  "jarvis-text-volume": {
    claim: "Sur 30 jours (28 septembre – 28 octobre 2026), les seules fins de tour de mes agents représentaient 3,48 millions de caractères : environ 65 pages de 2 000 caractères par jour ouvré.",
    chip: "étude des sessions",
    source: "Extraction sur mes propres sessions Claude Code (2 438 fins de tour), étude du rendu des tours d’agent",
    method: "Une seule extraction sur les transcriptions de session, sans appel de modèle",
    ref: "jarvis 4d95238 (reports/rendu-agent/etudes/sessions.md §0)",
  },
  "jarvis-bottleneck": {
    claim: "5 octobre 2026, en session de travail : « Je deviens clairement le bottleneck. »",
    chip: "session",
    source: "Ma session Claude Code du 5 octobre 2026",
    ref: "session 8f0ae1f6",
    access: "Privé · sur demande",
  },
  "jarvis-gap": {
    claim: "Aucun des produits étudiés ne modélise le travail en espaces, sujets, tickets et agents qui y travaillent ; seuls les mods de Claude Code (dans une session) et Theia (par injection de dépendances) permettent à un module d’intercepter le travail d’un autre.",
    chip: "doc de conception",
    source: "Document de conception « Jarvis : un IDE au-dessus des agents », §1, 22 octobre 2026",
    ref: "jarvis d7ef364",
  },
  "jarvis-daemon": {
    claim: "jarvisd fait passer chaque action par une seule porte : une commande typée, avec un seul propriétaire. Chaque envoi peut être réécrit, puis gardé (deny l’emporte sur ask, qui l’emporte sur allow). Le transport tamponne l’origine : un agent peut tout lire, mais pas lancer un autre agent. Le noyau est arrivé le 26 octobre 2026, quatre jours après le document de conception.",
    chip: "README",
    source: "README de jarvisd et historique git",
    ref: "tools/jarvisd/README.md ; premier commit jarvis cf16b5a (26 oct.)",
  },
  "jarvis-brain": {
    claim: "Le cerveau est un seul graphe vivant des espaces, sujets, agents et services. Seuls deux signes battent : une question pour moi, et des commits à relire. Un tour terminé se replie en une ligne, « travaillé N · M outils », avec sa conclusion en dessous.",
    chip: "README",
    source: "README du board cerveau et vue du tour",
    ref: "boards/cerveau/README.md, turn.js ; premier commit jarvis 7fd2772 (26 oct.)",
  },
  "jarvis-bridge": {
    claim: "Dans chaque session interactive, un mod transmet le tour au démon par son socket, sans lancer de processus : deltas regroupés en 60 ms au plus, vidés avant toute question, permission ou fin de tour. Une question s’affiche dans le navigateur et dans le terminal ; la première réponse l’emporte.",
    chip: "mod",
    source: "README et code du mod bridge",
    ref: "claude/mods/bridge (hooks/logic.ts: GAP_MS = 60) ; jarvis 481744f",
  },
  "jarvis-board": {
    claim: "Un board est une page web locale sur des données de CLI, reliée à une session d’agent dans les deux sens. Le premier, construit par un agent qui ne connaissait pas le kit, a pris 4 minutes, du chargement du skill à une page testée sous Playwright.",
    chip: "README",
    source: "README du hub de boards, § Mesures",
    ref: "tools/board-cli/README.md ; jarvis ef212b7",
  },
  "jarvis-state-file": {
    claim: "Chaque sujet est un dossier dont le fichier d’état (4 Ko au plus, refusé au-delà par un contrôle pré-commit) est réécrit à chaque étape close ; une nouvelle session s’ouvre à partir de ce seul fichier.",
    chip: "README",
    source: "README des sujets du dépôt Jarvis",
    ref: "claude/subjects/README.md, check-state-size.sh",
  },
  "jarvis-sdk-plan-b": {
    claim: "Un moteur headless sur l’Agent SDK a été construit et mesuré (+34 ms au-dessus du modèle), puis gardé en plan B sur une branche : avec lui, les mods bloquaient jusqu’à 60 s par message, et une session vivait dans le terminal ou dans le navigateur, pas les deux. Le pont dans la vraie session interactive gardait les deux.",
    chip: "rapport",
    source: "Rapport « Jarvis combine les outils de référence », §3, 28 octobre 2026",
    ref: "jarvis 40ac8bf",
  },
  "jarvis-demo-data": {
    claim: "La démo sert les vrais boards cerveau et sujet de Jarvis sur un monde inventé (quatre espaces, douze sujets, dix agents, une épicerie en ligne fictive). Seules les données changent ; les actions sont inertes.",
    chip: "démo",
    source: "Notes de build et jeu de données de la démo (demo/serve.mjs, demo/data.mjs)",
    access: "Démo publique",
  },
  "jarvis-app": {
    claim: "Le 23 novembre 2026, Jarvis devient une app Mac : ses propres terminaux, la barre des agents, la revue d’un commit dans l’onglet de l’agent qui l’a écrit, les sites ouverts dans l’app. 99 fonctionnalités livrées sur l’app en 17 jours.",
    chip: "git log",
    source: "Historique git du dépôt Jarvis",
    method: "Commits feat(app) comptés du 23 novembre au 9 décembre 2026",
    ref: "premier commit jarvis dad3461 (23 nov.)",
  },
  "jarvis-dream": {
    claim: "Depuis le 24 nov. 2026, chaque nuit, un agent relit les frictions des sessions du jour (mes corrections, les blocages de hooks, les erreurs répétées) et propose au plus 3 changements : une règle, ou un ticket quand il faut du code. Chacun note combien de fois sa friction est apparue. Sept jours plus tard, il recompte : moins qu’avant, le changement a tenu ; sinon il est retiré ou réécrit. Au 15 déc. : 35 changements, 22 rejugés ; 9 des 11 changements de règles ont fait baisser leur friction, contre 3 des 11 tickets, qui attendent encore leur code.",
    chip: "registre",
    source: "Dépôt Jarvis : la consigne de la tâche de nuit et le registre des changements, avec leur compte de départ et leur verdict à sept jours",
    method: "Lignes du registre au 15 déc. 2026, comptées par verdict et par cible (règle ou ticket).",
    ref: "jarvis f5492e1 (23 nov.)",
  },
  "popper-killed": {
    claim: "Popper, un mod où un modèle relecteur jugeait chaque étape du travail d’un agent dans un panneau latéral, a été construit en 5 commits le 9 octobre 2026 à partir de 9 h 53 et supprimé le 10 octobre à 10 h 33 : environ 25 heures. Mes raisons, tapées ce matin-là : les étapes s’effondraient dès qu’il fallait les ajuster ; refuser des commits cassait le relecteur, celui qui apportait de la valeur ; le panneau était surtout du bruit, « une fenêtre de plus dans laquelle du texte est vomi par un LLM » ; et il brûlait mon quota.",
    chip: "git log",
    source: "Historique git du dépôt Jarvis et mon prompt du 10 octobre 2026",
    ref: "jarvis 9d57a0a … a9a6cd4",
  },
  "prodfix-rollback": {
    claim: "Un agent par service de production, chaque jour, de la première source d’erreurs des dernières 24 heures à une issue de triage. Les correctifs de la première nuit ont tous été annulés : ils changeaient le comportement pour faire taire les erreurs. Depuis, l’outil ne fait qu’enquêter et ne touche jamais au code du produit.",
    chip: "README",
    source: "README de l’outil prod-fix",
  },
};
