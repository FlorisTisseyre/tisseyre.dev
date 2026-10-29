// Reçus sur le déterministe d'abord : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "det-formula": {
    claim: "« Pourquoi consommer des tokens si on peut faire un script prédictible ? » Écrit à un agent le 11 juin 2026 ; le 21 octobre, le lanceur de maintenance a été spécifié de la même façon : un cron et des scripts décident, sans appel de modèle, s’il y a lieu de réveiller un agent.",
    chip: "historique des prompts",
    source: "Mon historique de prompts Claude Code",
    access: "Historique privé · sur demande",
  },
  "det-ktlo-cycle": {
    claim: "Chaque tâche de maintenance a un script de contrôle qui imprime une ligne par fait, et rien quand tout va bien. L’empreinte, ce sont les lignes triées : vide, c’est ok et ce qui a été traité est oublié ; identique à la dernière fois, rien ne se réveille ; nouvelle, l’agent se réveille. Un contrôle cassé marque la tâche aveugle ; le silence ne veut jamais dire ok. Quatre niveaux : observer (pas d’agent, les faits vont à mon radar), proposer (enquêter, sans modifier), corriger (commit local, jugé par l’outil de revue), agir (pas d’agent, un script d’action par fait nouveau, certains verbes attendent mon clic). Les agents ne poussent ni ne fusionnent jamais : ils rendent des actions qu’un script exécute avec ses propres contrôles. Budget par défaut : 10 $ par tâche.",
    chip: "README",
    source: "README du lanceur de maintenance",
    ref: "premier commit jarvis 8b37cbb (21 oct.)",
  },
  "det-ktlo-sessions": {
    claim: "Sur la même semaine (21–28 octobre 2026, 2 686 contrôles), des agents ont tourné dans 20 sessions distinctes.",
    chip: "journal des runs",
    source: "Journal d’exécution du lanceur de maintenance (runs.jsonl)",
    method: "Identifiants de session distincts parmi les 2 686 enregistrements de contrôle",
  },
  "det-adapters-range": {
    claim: "Le gain suit la verbosité de l’outil : les tests Gradle d’un backend Kotlin sobre sont passés de 4 306 à 1 768 tokens (−59 %), ceux d’un backend bavard de 138 264 à 4 571 (−97 %). Vitest : une cascade de 30 tests issue d’une seule cause, de 7 018 à 584 tokens (−92 %) ; un fichier qui passe, de 113 à 17 (−85 %). Comptes exacts de l’API de comptage de tokens.",
    chip: "README",
    source: "README des outils de sortie compacte Gradle et Vitest (tableaux mesurés)",
  },
  "det-maps": {
    claim: "Des cartes statiques pour les agents, sans appel de modèle : la carte des flux de requêtes d’un backend en environ 3 k tokens au lieu d’environ 89 k pour lire les sources (~29×), 5 k au lieu de 252 k sur un module très Java (~50×). Les seules signatures d’un fichier : environ 3× moins de caractères sur un package concis.",
    chip: "README",
    source: "README des outils de carte des flux et de carte des symboles",
  },
  "det-quota": {
    claim: "Le 6 octobre 2026, en testant un prompt cas par cas, 335 runs Haiku lancés 8 par 8 ont fait passer la fenêtre de 5 heures de l’abonnement de 62 % à 100 % en 9 minutes, et le crédit d’usage supplémentaire avec : chaque run headless charge toute la configuration. Le même jour, un mod s’est mis à bloquer ces fan-outs et à mettre les sessions en pause à 90 %.",
    chip: "règle + commits",
    source: "Fichier de règles du dépôt Jarvis (section Mods) ; mod quota",
    ref: "jarvis 6932558, 16b8e06, dcabc3d (6 oct.)",
  },
};
