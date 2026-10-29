// Reçus sur le triangle de l'idée (littérature, marché, possible 2026) : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr. Heures de Paris.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "triangle-origin": {
    claim: "« littérature vs marché actuel vs ce qu'on pourrait faire en 2026 avec l'IA. Un triangle sympathique qu'on pourrait représenter visuellement. » Écrit à un agent le 29 oct. 2026, en demandant un article sur la naissance des idées.",
    chip: "prompt",
    source: "Historique de mes prompts Claude Code (compte personnel), 29 oct. 2026, 9 h 37",
    method: "Phrase retrouvée telle quelle dans l'historique, accents rétablis.",
    access: "Historique privé · sur demande",
  },
  "triangle-ten-minutes": {
    claim: "9 min 53 s entre l'idée tapée et le rapport commité. Idée tapée à 9 h 03 min 53 s ; l'agent lance deux sous-agents à 9 h 05 min 20 s (marché) et 9 h 05 min 31 s (recherche) ; retours à 9 h 08 min 43 s (202 s, 59 appels d'outils) et 9 h 09 min 19 s (228 s, 73 appels d'outils) ; rapport commité à 9 h 13 min 46 s.",
    chip: "transcript + git log",
    source: "Transcript de la session Claude Code (horodatage de chaque entrée ; durée et appels d'outils de chaque sous-agent) et git log du dépôt Jarvis",
    method: "Horodatages relus dans le transcript le 29 oct. 2026 par un script, sans appel de modèle.",
    ref: "jarvis 133f5b0",
  },
  "triangle-mockup": {
    claim: "À 8 h 51, je demande à un autre agent de revoir la fiche de lancement : « La fiche avant lancement d'un agent c'est bien mais c'est un Linear en moins bien alors que ça devrait être un Linear en mieux ». À 8 h 55, je choisis « Maquette HTML » ; à 9 h 02 min 43 s, la maquette est ouverte : trois étapes cliquables (Dégrossir · Confronter · Prêt), la fiche à gauche, l'agent à droite. Parcours complet vérifié dans Playwright (étape 2, deux cartes, deux validations, « Lancer » s'allume). Les réponses de l'agent y sont écrites à la main.",
    chip: "maquette",
    source: "Transcript de la session ; la maquette HTML dans le dépôt Jarvis",
    method: "Horodatages relus dans le transcript ; vérification Playwright décrite dans la session (clics, puis lecture de l'état du bouton Lancer). Maquette bâtie sur un vrai ticket de travail : pas de capture publique.",
    ref: "reports/fiche-raffinage/ (non commité au 29 oct. 2026)",
  },
  "triangle-peers": {
    claim: "À 9 h 07-9 h 08, cinq messages entre l'agent de l'idée et l'agent de la maquette, par l'outil peers (agents d'un même dépôt). Le vocabulaire de la maquette (fiche, cases, Dégrossir · Confronter · Prêt, états vide · proposé · en débat · validé) est repris tel quel et encadré par Graine et Compost ; une correction : « À trancher » est une seule case qui contient une liste de questions, donc la jauge compte les questions ouvertes.",
    chip: "peers",
    source: "Transcripts des deux sessions (3 messages envoyés d'un côté, 2 de l'autre)",
    access: "Transcripts privés · sur demande",
  },
  "triangle-zeigarnik": {
    claim: "Le premier jet du rapport (9 h 08 min 40 s) écrivait : « Une idée non notée est une boucle ouverte : elle revient d'elle-même tant qu'elle n'est pas traitée (effet Zeigarnik) ». L'agent de recherche rend sa copie à 9 h 09 min 19 s : méta-analyse de 2025, « Don't lean on “Zeigarnik” ». Rapport réécrit à 9 h 10 min 41 s : l'appui devient Masicampo et Baumeister (2011), et la version commitée dit de ne pas s'appuyer sur Zeigarnik.",
    chip: "transcript",
    source: "Transcript de la session (deux écritures du rapport, à 9 h 08 min 40 s et 9 h 10 min 41 s, et le rapport du sous-agent) ; rapport « Idées qui mûrissent » du dépôt Jarvis, § Pourquoi ça baisse la charge mentale",
    ref: "jarvis 133f5b0",
  },
  "market-plan-first": {
    claim: "Les outils de pointe planifient avant d'agir, dans une même séance. Kiro : exigences, puis conception, puis tâches, avec une relecture à chaque phase. Spec Kit : specify, plan, tasks, implement. Claude Code : en mode plan, l'agent explore le code et pose ses questions à choix (AskUserQuestion) avant de proposer un plan. Codex : un mode Plan dans son CLI.",
    chip: "docs",
    source: "Documentation de Kiro, « Specs » ; README de github/spec-kit ; documentation du Claude Agent SDK, « Handle approvals and user input » ; changelog de Codex (CLI 0.165.0, 27 oct. 2026, qui mentionne le mode Plan)",
  },
  "market-devin-linear": {
    claim: "Assigné à un ticket Linear, Devin le commente en quelques minutes avec un résumé du code, un plan d'implémentation, « any edge cases or questions that need your attention » et des estimations de confiance 🔴/🟠/🟢 ; on continue de raffiner le plan dans Linear, puis un lien rédige la PR dans une session Devin.",
    chip: "Linear",
    source: "Page d'intégration Devin de Linear",
  },
  "triangle-market-scan": {
    claim: "Panorama du marché au 29 oct. 2026 par un sous-agent (recherche web, sources primaires et inférences marquées). Kiro, Spec Kit, Claude Code, Cursor, Codex, Devin et Windsurf font « plan, validation, go » dans une seule séance ; « Slow refinement over days: none found ». Aucun produit trouvé n'incube une idée précise entre deux conversations, ni n'affiche une maturité construite au fil des séances. Limites écrites : recherche web limitée aux États-Unis, surtout des sources secondaires, « Absence of evidence is not proof ».",
    chip: "panorama",
    source: "Rapport du sous-agent marché (transcript, 9 h 08) ; synthèse dans le rapport « Idées qui mûrissent » du dépôt Jarvis, § État de l'art et § Ce que personne ne fait",
    ref: "jarvis 133f5b0",
  },
  "grill-brick": {
    claim: "29 oct. 2026, 9 h 03 : « Finalement le grilling de Matt Pocock est une partie interview inversée intéressante mais ce n'est qu'une brique dans le raffinage d'une idée. » Le skill qui en est né, pour faire mûrir une idée sur plusieurs jours, reprend son arbre de décisions comme l'une de ses étapes.",
    chip: "prompt",
    source: "Premier message de la session du 29 oct. 2026 ; le skill ripen du dépôt Jarvis (« Inverted interview: the decision tree of the grilling skill »)",
    method: "Citation mot pour mot, orthographe corrigée.",
    ref: "jarvis 8f4a68f (le skill, 29 oct. 2026, 9 h 55)",
  },
  "triangle-frame": {
    claim: "Le cadre commité le 29 oct. 2026 pose que « Prêt » est une règle de comptage, pas un avis du modèle : les 4 cases requises (Problème, Attendu, Où, Fini quand) validées par moi, et plus aucune question « À trancher », affiché « 3/4 · 2 à trancher » sur la ligne de l'idée. Au clic Lancer, l'exécution repart d'un contexte neuf nourri par la fiche. Pendant le raffinage, un mod refuse Edit et Write hors de la fiche.",
    chip: "rapport",
    source: "Rapport « Idées qui mûrissent » du dépôt Jarvis, § Ce que la recherche impose à la conception et § Compétence ou interface",
    ref: "jarvis 133f5b0",
  },
  "triangle-guard": {
    claim: "Le mod ripen-guard, commité le 29 oct. 2026 à 9 h 58 : tant qu'une session fait mûrir une idée avec le skill ripen, Edit, Write et NotebookEdit n'atteignent que le ticket et sa fiche ; l'exécution démarre dans une session neuve avec Lancer, et /ripen-off lève la garde si j'insiste. Son README en donne la raison : sur des consignes floues, Claude Code, Codex et OpenCode franchissent une limite d'action dans 56 à 68 % des essais.",
    chip: "mod",
    source: "README et tests du mod ripen-guard, dépôt Jarvis",
    ref: "jarvis 1822223",
  },
  "triangle-name": {
    claim: "À trois noms proposés pour le concept (« Idées qui mûrissent », « Engagement tardif », « Binôme d'idée »), je réponds le 29 oct. 2026 à 9 h 19 : « Alors là il va falloir que tu te creuses un peu plus la tête pour trouver un nom plus percutant, mémorable et vendeur. Si j'étais un recruteur, je balaierais ce concept juste à cause du nom. » Dans la même réponse : « Compétence d'abord » et, au lancement, « Contexte neuf, même agent ».",
    chip: "réponse",
    source: "Transcript de la session, ma réponse au questionnaire de 9 h 19",
    access: "Transcript privé · sur demande",
  },
  "triangle-research-gaps": {
    claim: "L'agent de recherche (29 oct. 2026, 73 appels d'outils, vérification au niveau des résumés et des métadonnées, aucun texte intégral) conclut : « Multi-day refinement with one persistent agent: I found nothing » ; « Your mental-load thesis itself: no direct test against writing a spec first or prompting immediately ».",
    chip: "recherche",
    source: "Rapport du sous-agent recherche (transcript, 9 h 09), § Open research gaps ; synthèse dans le rapport « Idées qui mûrissent » du dépôt Jarvis, § Ce que personne ne fait",
    ref: "jarvis 133f5b0",
  },
};
