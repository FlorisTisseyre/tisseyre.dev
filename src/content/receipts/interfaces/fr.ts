// Reçus sur montrer plutôt qu'écrire, et les interfaces temporaires : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "survey-products": {
    claim: "Comment montrer le tour d’un agent ? 20 produits étudiés (Claude Code, Codex, Cursor, Devin, Replit, Copilot…) ; le plus solide des open source lu dans son code à un commit épinglé, 260 liens épinglés. Chaque affirmation marquée vérifiée ou inférée.",
    chip: "étude",
    source: "Étude du rendu des tours d’agent, 28 octobre 2026",
    ref: "jarvis 4d95238",
  },
  "turns-measured": {
    claim: "Sur 2 498 vrais tours d’agent (30 jours, 507 sessions, sans appel de modèle), 60 % des fins de tour avaient une forme visuelle évidente, un tableau, un choix, un ordre, que le texte brut aplatissait.",
    chip: "étude des sessions",
    source: "Extraction sur mes propres sessions Claude Code",
  },
  "cards-not-text": {
    claim: "Les agents montrent désormais au lieu d’écrire : ils posent une carte (un tableau à cocher, des éléments à classer, des options face à des critères) et attendent mon geste, qui leur revient en JSON. Dans le terminal, la même carte se replie en texte court.",
    chip: "commits",
    source: "Mod bridge et changements « des cartes plutôt que du texte »",
    ref: "jarvis 481744f, 824606b",
  },
  "ti-note": {
    claim: "La note de travail derrière l’idée : une interface au périmètre limité, utile le temps qu’un livre s’écrit ; le flux visé est demander, l’agent adapte, essayer, garder ou annuler. La note le pose elle-même comme une direction de conception, pas comme une fonctionnalité implémentée.",
    chip: "note",
    source: "Note « Interfaces temporaires et évolutives par dialogue », 17 octobre 2026",
  },
  "ti-board": {
    claim: "Un board de décision (sources SQLite locales, boutons de décision, une tâche d’application avec confirmation) construit par un agent qui n’avait jamais vu le kit, en 2 min 14 s de travail d’agent, environ 4 minutes de bout en bout, chronométré sur la transcription de la session.",
    chip: "README",
    source: "README de l’outil board, section « Mesures », 27 septembre 2026",
    ref: "jarvis 715c0fa (temps corrigé de 4 min à 2 min 14 s)",
  },
  "turns-volume": {
    claim: "En 30 jours, mes agents m’ont écrit environ 3,5 millions de caractères de fins de tour : à peu près 65 pages de 2 000 caractères par jour ouvré.",
    chip: "étude des sessions",
    source: "Extraction sur mes propres sessions Claude Code, 28 septembre – 28 octobre 2026 (2 438 fins de tour, 23 jours ouvrés)",
    method: "Un seul script sur les transcriptions de session, sans appel de modèle",
  },
  "turns-decisions": {
    claim: "469 fins de tour (19,2 %) se terminaient sur une décision écrite en texte ; l’outil de question natif est apparu dans 244 tours (9,8 %). Sur les 1 454 options qu’il a proposées, 26 avaient un aperçu, toutes en texte brut.",
    chip: "étude des sessions",
    source: "Même extraction, section sur l’outil de question",
  },
  "turns-complaints": {
    claim: "Mes prompts qui se plaignent du texte ou du bruit sont passés de 1,9 % à 4,3 % entre la première et la quatrième semaine d’octobre 2026 ; les demandes de visuel, de 1,7 % à 5,4 %. La même étude relève l’échec inverse : une réponse si laconique qu’elle renvoyait à des tickets qui n’existaient plus.",
    chip: "étude des sessions",
    source: "Même extraction, section sur les signaux utilisateur (comptes de mots-clés sur 2 498 prompts)",
  },
  "market-fold": {
    claim: "En octobre 2026, replier un tour d’agent terminé en une ligne est devenu courant : Cursor « Worked for Ns », Amp « Ran 5 commands, read 2 files… », Replit, Devin, VS Code Copilot, le « Read 3 files » groupé de Claude Code.",
    chip: "panorama du marché",
    source: "Étude du rendu des tours d’agent, panorama de 20 produits, chaque affirmation marquée vérifiée ou inférée",
    ref: "jarvis 4d95238",
  },
  "cards-catalog": {
    claim: "Un catalogue de 25 représentations de l’agent vers l’humain, chacune avec ses sources, réduit à un jeu fixe : 7 cartes qui recueillent une réponse (question, maquettes, graphe, tableau, matrice, classement, formulaire) et 8 en lecture seule (livraison, chiffres, frise, flux, avant/après, arbre, barres, tableau). Du HTML brut seulement pour les maquettes, dans un cadre isolé, sans script.",
    chip: "catalogue",
    source: "Catalogue des représentations (28 octobre 2026) et module des cartes du cockpit",
    ref: "jarvis 824606b",
  },
  "anthropic-autonomy": {
    claim: "La raison la plus fréquente pour laquelle Claude Code s’arrête de lui-même est « to present the user with a choice between proposed approaches » : 35 % de ses pauses.",
    chip: "Anthropic",
    source: "Anthropic, « Measuring AI agent autonomy in practice », 18 février 2026, tableau 1",
  },
  "genui-speed": {
    claim: "Les interfaces générées sont « overwhelmingly preferred by humans over the standard LLM markdown output », dans une comparaison faite « when ignoring generation speed ».",
    chip: "arXiv",
    source: "« Generative UI: LLMs are Effective UI Generators », arXiv 2604.09577, résumé",
  },
  "convention-adoption": {
    claim: "Part des options proposées par mes agents sous la forme « sous-titre · coût · gain » : 1 %, 0 %, 0 % les trois premières semaines d’octobre 2026, puis 72 % la semaine où la règle est entrée dans mes instructions partagées (22–28 octobre).",
    chip: "étude des sessions",
    source: "Même extraction, section sur l’outil de question (options à trois segments ou plus)",
  },
};
