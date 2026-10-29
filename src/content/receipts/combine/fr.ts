// Reçus sur combiner le meilleur des leaders : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "combine-gunpowder": {
    claim: "16 octobre 2026, avant d’aller plus loin : « Je vais me coucher en me disant qu’on vient de réinventer la poudre […] Tu peux faire un panorama complet de ce qui existe ? »",
    chip: "session",
    source: "Ma session Claude Code du 16 octobre 2026",
    ref: "session 429e8569",
    access: "Privé · sur demande",
  },
  "combine-corrections": {
    claim: "Les trois corrections du vérificateur, chacune reportée dans la conception : le Split Mode de JetBrains recommande de découper les plugins sans l’imposer ; cmux a un flux d’événements rejouable mais reste une source et une surface GPL, pas le bus ; une App Intent n’atteint Spotlight et Siri qu’une fois promue en App Shortcut.",
    chip: "doc de conception",
    source: "Document de conception « Jarvis : un IDE au-dessus des agents », §2, 22 octobre 2026",
    ref: "jarvis d7ef364",
  },
  "combine-pinned": {
    claim: "Une vingtaine de cockpits et de runtimes d’agents open source lus dans leurs sources, clonés en surface et en lecture seule, chaque affirmation liée à un fichier et à une plage de lignes à un commit épinglé (Orca 74937b5, OpenCode 35a4a68, Codex 1cc3cf8, Happy ee5ccff, nimbalyst 031a6e6). Licence et activité relevées : un projet sans code poussé depuis un an, un autre en fin de vie.",
    chip: "études",
    source: "Études de sources derrière le rapport « Jarvis combine les outils de référence » (orca.md, servers.md, guis.md, acp.md), 28 octobre 2026",
    ref: "jarvis 40ac8bf",
  },
  "combine-docs-vs-code": {
    claim: "Au commit étudié (74937b5), la documentation d’Orca décrit une attribution IA/humain ligne par ligne dans la gouttière du diff ; son code source n’en contient aucune implémentation. Traité comme une feuille de route, pas comme une fonctionnalité à copier.",
    chip: "étude",
    source: "Étude des sources d’Orca, § revue et confiance, 28 octobre 2026",
    ref: "jarvis 40ac8bf (reports/jarvis-combine/etudes/orca.md)",
  },
  "combine-orca-trial": {
    claim: "Orca essayé pour de vrai sur mon propre travail : installé en une nuit (22 octobre 2026, de 1 h 11 à 2 h 16), prévu pour une semaine, abandonné le 26 octobre. Orca fait tourner un dépôt par tâche, avec une branche et une PR ; mes sujets couvrent plusieurs dépôts, en trunk-based.",
    chip: "git log",
    source: "Historique git et fichier d’état du dépôt Jarvis",
    ref: "jarvis 2c5f9a6 … 35af0f7 (installation), 6a1a9c5 (abandon)",
  },
  "combine-multirepo-gap": {
    claim: "Les tâches multi-dépôts sont un manque de tout le secteur, pas d’Orca seul : un mainteneur l’appelle « the honest gap » ; Conductor, Vibe Kanban, Cursor 3.2, Copilot coding agent, Jules et l’app Codex s’arrêtent tous avant. Les utilisateurs d’Orca le disent « already strong at one repo, many agents ».",
    chip: "étude",
    source: "Étude « Orca et le multi repos », avec des liens vers des issues publiques",
    ref: "jarvis d7ef364",
    access: "Issues publiques ; étude sur demande",
  },
  "combine-taken": {
    claim: "Ce que Jarvis a pris, chaque fois avec sa source : deltas regroupés en 60 ms et texte vidé avant toute approbation (Orca) ; un journal d’événements numéroté, snapshot puis suite, et des questions où la première réponse l’emporte (OpenCode, app-server de Codex) ; replier le tour une fois conclu (Happy) ; bracketed paste puis un Entrée séparé (Orca, nimbalyst) ; fraîcheur git tirée de HEAD, des refs et des horodatages de fichiers (Orca) ; réécrire puis garder (mods Claude Code, admission Kubernetes).",
    chip: "rapport",
    source: "Rapport « Jarvis combine les outils de référence » §2–3, et le code qui l’applique",
    ref: "jarvis 40ac8bf (rapport), 481744f (bridge), d8d3ca9 (cache de revue)",
  },
  "combine-fold-measured": {
    claim: "Dans 25 des 2 498 vrais tours, la vraie réponse se trouvait dans un message intermédiaire alors que le texte final faisait moins de 300 caractères. Le cerveau replie donc le bavardage, mais garde visible tout message intermédiaire long ou structuré.",
    chip: "étude des sessions",
    source: "Étude du rendu des tours d’agent (sessions.md §0) et vue du tour du cerveau",
    ref: "jarvis 4d95238 ; boards/cerveau/turn.js",
  },
  "combine-refused": {
    claim: "La conception liste ce qu’il faut éviter, et pourquoi : une UI décrite en JSON (contre l’exigence de composants React typés), des iframes partout (rechargées à chaque déplacement), des bibliothèques abandonnées ou trop lourdes ; cmux atteint seulement par son socket et sa CLI (GPL), jamais forké ; un protocole vieux de trois semaines pris comme modèle, pas comme dépendance.",
    chip: "doc de conception",
    source: "Document de conception « Jarvis : un IDE au-dessus des agents », §5, 22 octobre 2026",
    ref: "jarvis d7ef364",
  },
};
