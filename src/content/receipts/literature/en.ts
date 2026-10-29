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
};
