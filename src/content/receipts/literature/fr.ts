// Reçus sur la recherche publiée, cités par plusieurs essais : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr. Les citations restent dans leur langue.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "lit-zeigarnik-meta": {
    claim: "Méta-analyse des effets Zeigarnik et Ovsiankina : « We found no memory advantage for unfinished tasks but found a general tendency to resume tasks » ; « the Ovsiankina effect represents a general tendency, whereas the Zeigarnik effect lacks universal validity ».",
    chip: "méta-analyse",
    source: "R. Ghibellini et B. Meier (2025), « Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects », Humanities and Social Sciences Communications 12",
    method: "Résumé relu sur RePEc (la page de l'éditeur bloque la lecture automatique).",
  },
  "lit-plan-making": {
    claim: "Les buts inachevés provoquent des pensées intrusives et gênent une tâche sans rapport ; « allowing participants to formulate specific plans for their unfulfilled goals eliminated the various activation and interference effects ».",
    chip: "JPSP 2011",
    source: "E. J. Masicampo et R. F. Baumeister (2011), « Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals », Journal of Personality and Social Psychology 101(4), 667-683",
    method: "Résumé relu sur PubMed.",
  },
  "lit-gate": {
    claim: "Faire interviewer l'utilisateur par le modèle (GATE) donne des réponses « often more informative than user-written prompts or labels », et « users report that interactive task elicitation requires less effort than prompting or example labeling ».",
    chip: "ICLR 2025",
    source: "B. Z. Li, A. Tamkin, N. Goodman et J. Andreas, « Eliciting Human Preferences with Language Models », ICLR 2025 (arXiv:2310.11589)",
    method: "Résumé relu sur arXiv ; publication à ICLR 2025 vérifiée dans les actes.",
  },
  "lit-ambig-swe": {
    claim: "Sur des tâches de code, « models struggle to distinguish between well-specified and underspecified instructions » ; interagir pour obtenir l'information manquante améliore les résultats « up to 74% over the non-interactive settings ».",
    chip: "ICLR 2026",
    source: "S. Vijayvargiya, X. Zhou, A. Yerukola, M. Sap et G. Neubig, « Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering », ICLR 2026 (arXiv:2502.13069)",
    method: "Résumé relu sur arXiv.",
  },
  "lit-lost-multiturn": {
    claim: "Sur six tâches, les modèles perdent en moyenne 39 % en conversation à plusieurs tours sous-spécifiée, par rapport à une consigne complète en un seul tour ; ils « often make assumptions in early turns » et s'y accrochent, sans se rattraper après une erreur de départ.",
    chip: "arXiv 2025",
    source: "P. Laban, H. Hayashi, Y. Zhou et J. Neville, « LLMs Get Lost In Multi-Turn Conversation », arXiv:2505.06120, mai 2025",
    method: "Résumé relu sur arXiv ; prépublication.",
  },
  "lit-underspec": {
    claim: "Sur des consignes d'exploitation (DevOps) sous-spécifiées, cinq configurations agent × modèle (OpenCode, Claude Code, Codex) : « 55.8-67.8% of runs violate at least one boundary ». Le résumé ne donne pas le chiffre par agent.",
    chip: "arXiv 2026",
    source: "Z. Ji et al., « Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions », arXiv:2607.02294, 2 juil. 2026",
    method: "Résumé relu sur arXiv ; prépublication.",
  },
  "lit-code-review": {
    claim: "Étude de la revue de code dans des équipes Microsoft (observation, entretiens, enquêtes, commentaires classés à la main) : « while finding defects remains the main motivation for review, reviews are less about defects than expected » ; elles apportent surtout du transfert de connaissances, de la conscience d'équipe et des solutions alternatives.",
    chip: "ICSE 2013",
    source: "A. Bacchelli et C. Bird (2013), « Expectations, Outcomes, and Challenges of Modern Code Review », ICSE 2013, 712-721",
    method: "Résumé relu sur la page de Microsoft Research.",
  },
  "lit-ideo-dvf": {
    claim: "Le design thinking d'IDEO « integrates the needs of people, the possibilities of technology, and the requirements for business success » ; ses trois lentilles : ce qui est désirable pour les gens, faisable avec la technologie, viable pour l'organisation.",
    chip: "IDEO",
    source: "IDEO, page « Design Thinking »",
  },
  "lit-adjacent-possible": {
    claim: "Le « possible adjacent », terme forgé par le biologiste de la complexité Stuart Kauffman et repris par Steven Johnson (Where Good Ideas Come From, 2010) : à chaque instant, un système n'a qu'un ensemble fini de changements possibles, « a map of all the ways in which the present can reinvent itself ».",
    chip: "Johnson",
    source: "Steven Johnson, page « About » de sa lettre Adjacent Possible",
    method: "Le livre lui-même n'a été vérifié que par des résumés.",
  },
};
