// Receipts on the career, from the CV, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "career": {
    claim: "Twenty years in software: developer, project manager, change leader, IT manager, coach, crafting lead, senior engineer.",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
  "arcelor-it": {
    claim: "IT transformation of a steel plant: more than 50 applications, a €16M budget; then a Lean improvement plan with 35 facilitators trained for 4,000 participants.",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
  "method-crafting": {
    claim: "Software Crafting Lead at a consultancy (2018–2021): code audits, workshops and training on TDD, Clean Code and software design.",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
};
