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
  "lit-tukey-software": {
    claim: "La plus ancienne trace imprimée connue de « software » au sens informatique est de John W. Tukey, en janvier 1958 : les routines et les compilateurs sont « at least as important to the modern electronic calculator as its “hardware” of tubes, transistors, wires, tapes and the like ».",
    chip: "Tukey 1958",
    source: "J. W. Tukey, « The Teaching of Concrete Mathematics », American Mathematical Monthly 65(1), 1958, p. 1-9 ; trouvé par Fred R. Shapiro (Yale) ; I. Peterson, « Software's Origin », Science News, 11 mars 2003",
    method: "Article de Science News lu ; citation de Tukey vérifiée sur plusieurs reproductions, pas sur l'original.",
  },
  "lit-bush-association": {
    claim: "« Our ineptitude in getting at the record is largely caused by the artificiality of systems of indexing. […] The human mind does not work that way. It operates by association. » Plus loin : « trails that are not frequently followed are prone to fade ».",
    chip: "Bush 1945",
    source: "Vannevar Bush, « As We May Think », The Atlantic, juillet 1945, section 6",
  },
  "lit-working-spheres": {
    claim: "Des analystes, des développeurs et des managers organisent leur travail en « working spheres », des unités bien plus larges que les tâches : une dizaine de sphères en moyenne, environ 12 minutes dans une sphère avant d'en changer, environ trois minutes par tâche. Les outils restent conçus par tâche distincte ; « it is left up to people to integrate their information into cohesive task structures ».",
    chip: "CHI 2004",
    source: "V. M. González et G. Mark, « “Constant, Constant, Multi-tasking Craziness”: Managing Multiple Working Spheres », CHI 2004",
    method: "Résumé et introduction lus dans le PDF.",
  },
  "lit-norman-machine": {
    claim: "Selon Don Norman, la société est tombée sans le vouloir dans une orientation « centrée sur la machine », qui fait passer les besoins de la technologie avant ceux des gens et les relègue à un rôle de soutien « for which we are most unsuited ».",
    chip: "Norman",
    source: "D. A. Norman, Things That Make Us Smart: Defending Human Attributes in the Age of the Machine, Addison-Wesley, 1993, préface",
    method: "Formulation vérifiée sur une reproduction en ligne de la préface ; exemplaire papier non consulté. Certaines fiches datent l'ouvrage de 1994.",
  },
  "lit-malleable": {
    claim: "« You're forced to adapt your workflow to fit your software, when it should be the other way around. »",
    chip: "Ink & Switch",
    source: "G. Litt, J. Horowitz, P. van Hardenberg et T. Matthews, « Malleable software: Restoring user agency in a world of locked-down apps », Ink & Switch, juin 2025",
  },
  "lit-arborescence": {
    claim: "« Pensée en arborescence » est un terme des écrits cliniques et grand public sur le haut potentiel (attribué à Jeanne Siaud-Facchin) ; une pédopsychiatre écrit en 2023 qu'elle « n'est pas une exclusivité des personnes HP ». Aucune étude empirique trouvée qui la mesure.",
    chip: "RMB 2023",
    source: "K. Ackerman, « Au-delà du génie : plongée dans le monde complexe du haut potentiel », Revue Médicale de Bruxelles 44(4), 2023, p. 301-304",
    method: "Article lu en entier ; une recherche web sur la validation du concept n'a rendu que des podcasts et des articles grand public. Absence de preuve, pas preuve d'absence.",
  },
  "lit-bower-hierarchy": {
    claim: "Des listes de mots présentées en hiérarchie sont rappelées deux à trois fois mieux que les mêmes mots en désordre ; la hiérarchie sert de plan de récupération (« retrieval plan for cuing recall »).",
    chip: "Bower 1969",
    source: "G. H. Bower, M. C. Clark, A. M. Lesgold et D. Winzenz, « Hierarchical retrieval schemes in recall of categorized word lists », Journal of Verbal Learning and Verbal Behavior 8(3), 1969, p. 323-343",
    method: "Résumé lu, par plusieurs index ; article complet non lu.",
  },
  "lit-navigation-preference": {
    claim: "Même avec de meilleurs moteurs de recherche de bureau, les utilisateurs estiment retrouver leurs fichiers en naviguant dans 56 à 68 % des cas, et en cherchant dans 4 à 15 % seulement ; la recherche sert surtout en dernier recours, quand l'emplacement est oublié.",
    chip: "TOIS 2008",
    source: "O. Bergman, R. Beyth-Marom, R. Nachmias, N. Gradovitch et S. Whittaker, « Improved search engines and navigation preference in personal information management », ACM Transactions on Information Systems 26(4), 2008",
    method: "Résumé lu. Chiffres déclarés par les participants, pas mesurés dans des journaux.",
  },
  "lit-navigation-brain": {
    claim: "En IRM fonctionnelle, naviguer dans des dossiers active des régions limbiques postérieures (dont le cortex rétrosplénial) et parahippocampiques, comme la navigation dans l'espace réel ; la recherche active surtout le gyrus frontal inférieur gauche, lié au langage.",
    chip: "Sci. Rep. 2015",
    source: "Y. Benn, O. Bergman et al., « Navigating through digital folders uses the same brain structures as real world navigation », Scientific Reports 5, 14719, 2015",
    method: "Résumé lu.",
  },
  "lit-hierarchy-avoided": {
    claim: "Le modèle hiérarchique de la mémoire sémantique (Collins et Quillian, 1969) a été contesté par les effets de familiarité (Conrad, 1972) et de typicité ; Collins et Loftus (1975) lui substituent un réseau d'associations à activation diffuse. Une réplication de 2012 conclut que stocker et retrouver par inférence dans une hiérarchie est possible, mais « difficult and avoided whenever possible ».",
    chip: "JML 2012",
    source: "G. L. Murphy, J. A. Hampton et G. S. Milovanovic, « Semantic memory redux: An experimental test of hierarchical category representation », Journal of Memory and Language 67(4), 2012 ; A. M. Collins et M. R. Quillian (1969) ; C. Conrad (1972) ; A. M. Collins et E. F. Loftus (1975)",
    method: "Résumé de Murphy et al. lu en entier ; les trois autres par leurs résumés et leurs citations.",
  },
  "lit-alexander-semilattice": {
    claim: "Les villes conçues par des planificateurs ont une structure d'arbre ; les villes nées spontanément sont des semi-treillis, où un élément appartient à plusieurs ensembles qui se recouvrent. Thèse elle-même discutée (« A city is not a semilattice either », 1976).",
    chip: "Alexander 1965",
    source: "C. Alexander, « A City is Not a Tree », Architectural Forum 122(1) et 122(2), avril et mai 1965",
    method: "Lu par sa fiche Wikipédia ; la réponse de 1976 n'a pas été lue.",
  },
  "lit-goal-cues": {
    claim: "Dans le modèle « memory for goals », un but suspendu ne se retrouve qu'avec l'aide d'un indice qui lui est associé, présent à la suspension et à la reprise (contrainte d'amorçage).",
    chip: "Cog. Sci. 2002",
    source: "E. M. Altmann et J. G. Trafton, « Memory for goals: an activation-based model », Cognitive Science 26(1), 2002, p. 39-83",
    method: "Résumé et synthèses lus ; article complet non lu.",
  },
  "lit-information-scent": {
    claim: "La théorie de la recherche d'information (« information foraging ») modélise l'« odeur » de l'information : des indices proches qui permettent de juger la valeur d'une information distante et de choisir où aller.",
    chip: "Psych. Rev. 1999",
    source: "P. Pirolli et S. Card, « Information foraging », Psychological Review 106(4), 1999, p. 643-675",
    method: "Résumé lu.",
  },
  "lit-static-menus": {
    claim: "Sur 27 participants, un menu fixe est significativement plus rapide qu'un menu qui se réorganise seul selon l'usage ; le menu que l'utilisateur règle lui-même n'est pas plus lent que le fixe, et la majorité le préfère.",
    chip: "CHI 2004",
    source: "L. Findlater et J. McGrenere, « A comparison of static, adaptive, and adaptable menus », CHI 2004",
    method: "Résumé lu ; tailles d'effet non relevées.",
  },
  "lit-extended-mind": {
    claim: "Clark et Chalmers soutiennent que le carnet d'Otto fait partie de sa mémoire, parce qu'il est toujours accessible et qu'Otto s'y fie ; Adams et Aizawa y voient une confusion entre ce qui est couplé à la cognition et ce qui la constitue (« coupling-constitution fallacy »). Débat ouvert.",
    chip: "Analysis 1998",
    source: "A. Clark et D. Chalmers, « The extended mind », Analysis 58(1), 1998, p. 7-19 ; F. Adams et K. Aizawa, « The bounds of cognition », Philosophical Psychology 14(1), 2001, p. 43-64",
  },
};
