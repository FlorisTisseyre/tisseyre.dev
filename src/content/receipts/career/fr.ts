// Reçus sur le parcours, d'après le CV : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  career: {
    claim: "Vingt ans dans le logiciel : développeur, chef de projet, change leader, IT manager, coach, crafting lead, ingénieur senior.",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
  "arcelor-it": {
    claim: "Transformation du SI d’une aciérie : plus de 50 applications, 16 M€ de budget ; puis un plan d’amélioration Lean, avec 35 facilitateurs formés pour 4 000 participants.",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
  "method-crafting": {
    claim: "Software Crafting Lead dans un cabinet de conseil (2018–2021) : audits de code, ateliers et formations sur le TDD, le Clean Code et le design logiciel.",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
};
