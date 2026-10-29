// Receipts on published research, cited across the essays, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "lit-zeigarnik-meta": {
    claim: "Meta-analysis of the Zeigarnik and Ovsiankina effects: “We found no memory advantage for unfinished tasks but found a general tendency to resume tasks”; “the Ovsiankina effect represents a general tendency, whereas the Zeigarnik effect lacks universal validity”.",
    chip: "meta-analysis",
    source: "R. Ghibellini and B. Meier (2025), “Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects”, Humanities and Social Sciences Communications 12",
    method: "Abstract read on RePEc (the publisher's page blocks automated reading).",
  },
  "lit-plan-making": {
    claim: "Unfulfilled goals cause intrusive thoughts and get in the way of an unrelated task; “allowing participants to formulate specific plans for their unfulfilled goals eliminated the various activation and interference effects”.",
    chip: "JPSP 2011",
    source: "E. J. Masicampo and R. F. Baumeister (2011), “Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals”, Journal of Personality and Social Psychology 101(4), 667–683",
    method: "Abstract read on PubMed.",
  },
  "lit-gate": {
    claim: "Having the model interview the user (GATE) yields answers “often more informative than user-written prompts or labels”, and “users report that interactive task elicitation requires less effort than prompting or example labeling”.",
    chip: "ICLR 2025",
    source: "B. Z. Li, A. Tamkin, N. Goodman and J. Andreas, “Eliciting Human Preferences with Language Models”, ICLR 2025 (arXiv:2310.11589)",
    method: "Abstract read on arXiv; publication at ICLR 2025 checked in the proceedings.",
  },
  "lit-ambig-swe": {
    claim: "On coding tasks, “models struggle to distinguish between well-specified and underspecified instructions”; interacting to obtain the missing information improves results “up to 74% over the non-interactive settings”.",
    chip: "ICLR 2026",
    source: "S. Vijayvargiya, X. Zhou, A. Yerukola, M. Sap and G. Neubig, “Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering”, ICLR 2026 (arXiv:2502.13069)",
    method: "Abstract read on arXiv.",
  },
  "lit-lost-multiturn": {
    claim: "Across six tasks, models lose 39% on average in an underspecified multi-turn conversation, compared with a complete single-turn instruction; they “often make assumptions in early turns” and hold on to them, without recovering from an early mistake.",
    chip: "arXiv 2025",
    source: "P. Laban, H. Hayashi, Y. Zhou and J. Neville, “LLMs Get Lost In Multi-Turn Conversation”, arXiv:2505.06120, May 2025",
    method: "Abstract read on arXiv; preprint.",
  },
  "lit-underspec": {
    claim: "On underspecified operations (DevOps) instructions, five agent × model configurations (OpenCode, Claude Code, Codex): “55.8-67.8% of runs violate at least one boundary”. The abstract does not give the figure per agent.",
    chip: "arXiv 2026",
    source: "Z. Ji et al., “Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions”, arXiv:2607.02294, 2 Jul 2026",
    method: "Abstract read on arXiv; preprint.",
  },
  "lit-code-review": {
    claim: "A study of code review in Microsoft teams (observation, interviews, surveys, comments classified by hand): “while finding defects remains the main motivation for review, reviews are less about defects than expected”; they mostly bring knowledge transfer, team awareness and alternative solutions.",
    chip: "ICSE 2013",
    source: "A. Bacchelli and C. Bird (2013), “Expectations, Outcomes, and Challenges of Modern Code Review”, ICSE 2013, 712–721",
    method: "Abstract read on the Microsoft Research page.",
  },
  "lit-ideo-dvf": {
    claim: "IDEO's design thinking “integrates the needs of people, the possibilities of technology, and the requirements for business success”; its three lenses: what is desirable for people, feasible with technology, viable for the organisation.",
    chip: "IDEO",
    source: "IDEO, “Design Thinking” page",
  },
  "lit-adjacent-possible": {
    claim: "The “adjacent possible”, a term coined by the complexity biologist Stuart Kauffman and taken up by Steven Johnson (Where Good Ideas Come From, 2010): at any moment a system has only a finite set of possible changes, “a map of all the ways in which the present can reinvent itself”.",
    chip: "Johnson",
    source: "Steven Johnson, “About” page of his newsletter Adjacent Possible",
    method: "The book itself was checked through summaries only.",
  },
  "lit-tukey-software": {
    claim: "The earliest known printed use of “software” in the computing sense is by John W. Tukey, in January 1958: routines and compilers are “at least as important to the modern electronic calculator as its ‘hardware’ of tubes, transistors, wires, tapes and the like”.",
    chip: "Tukey 1958",
    source: "J. W. Tukey, “The Teaching of Concrete Mathematics”, American Mathematical Monthly 65(1), 1958, pp. 1–9; found by Fred R. Shapiro (Yale); I. Peterson, “Software's Origin”, Science News, 11 Mar 2003",
    method: "Science News article read; Tukey's quote checked against several reproductions, not the original.",
  },
  "lit-bush-association": {
    claim: "“Our ineptitude in getting at the record is largely caused by the artificiality of systems of indexing. […] The human mind does not work that way. It operates by association.” Further on: “trails that are not frequently followed are prone to fade”.",
    chip: "Bush 1945",
    source: "Vannevar Bush, “As We May Think”, The Atlantic, July 1945, section 6",
  },
  "lit-working-spheres": {
    claim: "Analysts, developers and managers organise their work in “working spheres”, units much larger than tasks: about ten spheres on average, about 12 minutes in a sphere before switching, about three minutes per task. Tools stay designed around separate tasks; “it is left up to people to integrate their information into cohesive task structures”.",
    chip: "CHI 2004",
    source: "V. M. González and G. Mark, “‘Constant, Constant, Multi-tasking Craziness’: Managing Multiple Working Spheres”, CHI 2004",
    method: "Abstract and introduction read in the PDF.",
  },
  "lit-norman-machine": {
    claim: "According to Don Norman, society has unwittingly fallen into a “machine-centered” orientation, which puts the needs of technology ahead of those of people and relegates them to a supporting role “for which we are most unsuited”.",
    chip: "Norman",
    source: "D. A. Norman, Things That Make Us Smart: Defending Human Attributes in the Age of the Machine, Addison-Wesley, 1993, preface",
    method: "Wording checked against an online reproduction of the preface; no paper copy consulted. Some records date the book 1994.",
  },
  "lit-malleable": {
    claim: "“You're forced to adapt your workflow to fit your software, when it should be the other way around.”",
    chip: "Ink & Switch",
    source: "G. Litt, J. Horowitz, P. van Hardenberg and T. Matthews, “Malleable software: Restoring user agency in a world of locked-down apps”, Ink & Switch, June 2025",
  },
  "lit-arborescence": {
    claim: "“Pensée en arborescence” (tree-shaped thinking) is a term from clinical and popular writing on giftedness (attributed to Jeanne Siaud-Facchin); a child psychiatrist writes in 2023 that it “is not exclusive to gifted people”. No empirical study measuring it was found.",
    chip: "RMB 2023",
    source: "K. Ackerman, “Au-delà du génie : plongée dans le monde complexe du haut potentiel”, Revue Médicale de Bruxelles 44(4), 2023, pp. 301–304",
    method: "Article read in full; a web search on the concept's validation returned only podcasts and popular articles. Absence of evidence, not evidence of absence.",
  },
  "lit-bower-hierarchy": {
    claim: "Word lists presented as a hierarchy are recalled two to three times better than the same words in random order; the hierarchy serves as a “retrieval plan for cuing recall”.",
    chip: "Bower 1969",
    source: "G. H. Bower, M. C. Clark, A. M. Lesgold and D. Winzenz, “Hierarchical retrieval schemes in recall of categorized word lists”, Journal of Verbal Learning and Verbal Behavior 8(3), 1969, pp. 323–343",
    method: "Abstract read, through several indexes; full article not read.",
  },
  "lit-navigation-preference": {
    claim: "Even with better desktop search engines, users estimate that they find their files by navigating 56 to 68% of the time, and by searching only 4 to 15%; search is mostly a last resort, when the location is forgotten.",
    chip: "TOIS 2008",
    source: "O. Bergman, R. Beyth-Marom, R. Nachmias, N. Gradovitch and S. Whittaker, “Improved search engines and navigation preference in personal information management”, ACM Transactions on Information Systems 26(4), 2008",
    method: "Abstract read. Figures reported by the participants, not measured from logs.",
  },
  "lit-navigation-brain": {
    claim: "Under functional MRI, navigating folders activates posterior limbic regions (including the retrosplenial cortex) and parahippocampal regions, as real-world navigation does; search mostly activates the left inferior frontal gyrus, linked to language.",
    chip: "Sci. Rep. 2015",
    source: "Y. Benn, O. Bergman et al., “Navigating through digital folders uses the same brain structures as real world navigation”, Scientific Reports 5, 14719, 2015",
    method: "Abstract read.",
  },
  "lit-hierarchy-avoided": {
    claim: "The hierarchical model of semantic memory (Collins and Quillian, 1969) was challenged by familiarity effects (Conrad, 1972) and typicality effects; Collins and Loftus (1975) replaced it with a spreading-activation network of associations. A 2012 replication concludes that storing and retrieving by inference in a hierarchy is possible, but “difficult and avoided whenever possible”.",
    chip: "JML 2012",
    source: "G. L. Murphy, J. A. Hampton and G. S. Milovanovic, “Semantic memory redux: An experimental test of hierarchical category representation”, Journal of Memory and Language 67(4), 2012; A. M. Collins and M. R. Quillian (1969); C. Conrad (1972); A. M. Collins and E. F. Loftus (1975)",
    method: "Murphy et al.'s abstract read in full; the other three through their abstracts and citations.",
  },
  "lit-alexander-semilattice": {
    claim: "Cities designed by planners have a tree structure; cities that grew by themselves are semilattices, where one element belongs to several overlapping sets. The thesis has itself been debated (“A city is not a semilattice either”, 1976).",
    chip: "Alexander 1965",
    source: "C. Alexander, “A City is Not a Tree”, Architectural Forum 122(1) and 122(2), April and May 1965",
    method: "Read through its Wikipedia entry; the 1976 reply was not read.",
  },
  "lit-goal-cues": {
    claim: "In the “memory for goals” model, a suspended goal can only be retrieved with the help of a cue associated with it, present at suspension and at resumption (the priming constraint).",
    chip: "Cog. Sci. 2002",
    source: "E. M. Altmann and J. G. Trafton, “Memory for goals: an activation-based model”, Cognitive Science 26(1), 2002, pp. 39–83",
    method: "Abstract and summaries read; full article not read.",
  },
  "lit-information-scent": {
    claim: "Information foraging theory models information “scent”: nearby cues that let people judge the value of distant information and choose where to go.",
    chip: "Psych. Rev. 1999",
    source: "P. Pirolli and S. Card, “Information foraging”, Psychological Review 106(4), 1999, pp. 643–675",
    method: "Abstract read.",
  },
  "lit-static-menus": {
    claim: "With 27 participants, a static menu is significantly faster than a menu that reorganises itself according to use; the menu users adjust themselves is no slower than the static one, and most prefer it.",
    chip: "CHI 2004",
    source: "L. Findlater and J. McGrenere, “A comparison of static, adaptive, and adaptable menus”, CHI 2004",
    method: "Abstract read; effect sizes not noted.",
  },
  "lit-extended-mind": {
    claim: "Clark and Chalmers argue that Otto's notebook is part of his memory, because it is always to hand and Otto relies on it; Adams and Aizawa see a confusion between what is coupled to cognition and what constitutes it (the “coupling-constitution fallacy”). An open debate.",
    chip: "Analysis 1998",
    source: "A. Clark and D. Chalmers, “The extended mind”, Analysis 58(1), 1998, pp. 7–19; F. Adams and K. Aizawa, “The bounds of cognition”, Philosophical Psychology 14(1), 2001, pp. 43–64",
  },
};
