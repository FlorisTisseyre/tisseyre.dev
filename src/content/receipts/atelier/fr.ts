// Reçus sur l'atelier d'écriture : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "atelier-usage": {
    claim: "En 11 jours (18–28 octobre 2026), 191 messages de l’autrice sont devenus 1 250 versions du manuscrit, chacune un commit sur le dépôt du livre. Seules 2 sessions ont été tapées à la main.",
    chip: "git log",
    source: "Historique git du dépôt du livre (git log --author)",
    method: "1 250 commits signés par l’atelier ; 1 223 portent l’un des 191 messages distincts de l’autrice (trailer Message:). Les 27 autres : 2 sessions tapées à la main, 3 reverts, des imports",
  },
  "atelier-build": {
    claim: "L’atelier lui-même : 86 commits, environ 14 000 lignes de TypeScript et 32 fichiers de test, du 18 au 28 octobre 2026. Annuler, c’est un git revert.",
    chip: "git log",
    source: "Historique git du dépôt de l’atelier",
    ref: "HEAD 962d337",
  },
  "atelier-brief": {
    claim: "L’autrice révisait déjà son roman en parlant à ChatGPT, avec deux manques écrits dans le brief : le chat régénérait tout le livre à chaque échange, et elle ne voyait pas ce qui avait changé.",
    chip: "brief",
    source: "Dépôt de l’atelier, BRIEF.md",
    ref: "brief recentré sur la conversation, 18 octobre 2026 (4890e2a)",
  },
  "atelier-pivot": {
    claim: "Première intuition, le 18 octobre 2026 : un outil de relecture classique (base de données, fiches de scène, passes de relecture structurées). Le jour même, le brief a été réécrit autour de la conversation : elle ne tape pas son texte, elle en discute et laisse l’IA réécrire.",
    chip: "commits",
    source: "Commits de la v0.3 (28afd59 … f82f142) et le brief réécrit (4890e2a), tous du 18 octobre 2026",
  },
  "atelier-engine": {
    claim: "19 octobre 2026 : le quota de ChatGPT Plus s’est épuisé juste après la première vraie réécriture. L’agent est passé à Claude par l’Agent SDK, sur un abonnement : pas de clé d’API, des outils de fichiers seulement (ni shell, ni web), des écritures limitées au livre.",
    chip: "commit",
    source: "Dépôt de l’atelier, BRIEF.md et le commit du moteur",
    ref: "e78ad1c (19 octobre 2026)",
  },
  "atelier-v1-archived": {
    claim: "La première version a vécu quatre jours : code, base de données et PDF source archivés le 22 octobre 2026. Seul l’atelier v2 reste.",
    chip: "archive",
    source: "Archive v1-2026-10-22.tar.gz",
  },
  "atelier-peak": {
    claim: "568 versions du manuscrit en une seule journée (21 octobre 2026), chacune un commit sur le dépôt du livre.",
    chip: "git log",
    source: "Historique git du dépôt du livre, commits de l’atelier comptés par jour",
  },
  "atelier-log": {
    claim: "Chaque fonctionnalité répond à quelque chose vu en session : moteur Claude après le quota (e78ad1c), pages personnages et intrigue (62ad0f4), compaction au-delà de 300 k tokens (d0e352b), deux tomes dont le tome I verrouillé (d246669), mêmes pages à l’écran et dans le PDF (01fd6f7), une modification placée par position (99733cc), un brouillon conservé quand le portable se met en veille (962d337).",
    chip: "commits",
    source: "Historique git du dépôt de l’atelier, 18–28 octobre 2026",
  },
  "atelier-pdf": {
    claim: "L’import du PDF « corrigé » lisait du texte caché : les pages avaient été recomposées à partir de bandes découpées. Leçon retenue : une donnée importée se vérifie contre le rendu, pas contre une deuxième extraction de texte.",
    chip: "note",
    source: "Note « Interfaces temporaires et évolutives par dialogue », état du 18 octobre 2026",
  },
  "atelier-mechanics": {
    claim: "Rien n’entre dans le livre sans elle : chaque groupe de paragraphes réécrits devient une modification à accepter, refuser ou retoucher, et une modification acceptée devient un commit titré par son message. La mémoire du livre (résumés, fiches personnages, intrigue) est écrite par l’agent et vérifiée par du code : les citations doivent être exactes, la présence se calcule à partir des marqueurs de scène, sans IA, une note plus ancienne que la dernière modification de son chapitre est signalée « à revoir ». Le tome I est verrouillé ; les pages à l’écran correspondent au PDF.",
    chip: "src/lib",
    source: "Dépôt de l’atelier : BRIEF.md, src/lib/proposals.ts, write.ts, book/lock.ts, univers/read.ts et leurs tests ; scripts univers:verifier et wysiwyg:verifier",
  },
};
