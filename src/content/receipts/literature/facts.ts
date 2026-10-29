// Receipts on published research, cited across the essays: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "lit-zeigarnik-meta": { checked: "2026-10-29", strength: "artifact", href: "https://doi.org/10.1057/s41599-025-05000-w", access: "public" },
  "lit-plan-making": { checked: "2026-10-29", strength: "artifact", href: "https://pubmed.ncbi.nlm.nih.gov/21688924/", access: "public" },
  "lit-gate": { checked: "2026-10-29", strength: "artifact", href: "https://arxiv.org/abs/2310.11589", access: "public" },
  "lit-ambig-swe": { checked: "2026-10-29", strength: "artifact", href: "https://arxiv.org/abs/2502.13069", access: "public" },
  "lit-lost-multiturn": { checked: "2026-10-29", strength: "artifact", href: "https://arxiv.org/abs/2505.06120", access: "public" },
  "lit-underspec": { checked: "2026-10-29", strength: "artifact", href: "https://arxiv.org/abs/2607.02294", access: "public" },
  "lit-code-review": { checked: "2026-10-29", strength: "artifact", href: "https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/", access: "public" },
  "lit-ideo-dvf": { checked: "2026-10-29", strength: "artifact", href: "https://designthinking.ideo.com/", access: "public" },
  "lit-adjacent-possible": { checked: "2026-10-29", strength: "artifact", href: "https://adjacentpossible.substack.com/about", access: "public" },
} satisfies Record<string, ProofFacts>;
