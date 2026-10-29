// Receipts on this site, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "receipt-format": {
    claim: "Every receipt on this site has the same fields: the claim, its source, the method when it matters, a reference, the date it was checked, its strength (measured, artifact, declared) and who can see the evidence.",
    chip: "source",
    source: "This site's receipt type and the receipts file",
    ref: "src/lib/proof-format.ts, src/content/receipts/",
  },
  "receipt-build-check": {
    claim: "Pages reference receipts by id; an unknown id throws during rendering, so the static build fails and the site does not deploy.",
    chip: "source",
    source: "This site's Receipt component",
    ref: "src/components/Receipt.tsx",
  },
};
