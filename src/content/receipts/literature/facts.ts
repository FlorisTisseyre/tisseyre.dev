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
  "lit-tukey-software": { checked: "2026-10-29", strength: "artifact", href: "https://www.sciencenews.org/article/softwares-origin", access: "public" },
  "lit-bush-association": { checked: "2026-10-29", strength: "artifact", href: "https://ics.uci.edu/~ics1c/doc/VBush/section6.html", access: "public" },
  "lit-working-spheres": { checked: "2026-10-29", strength: "artifact", href: "https://www.ics.uci.edu/~gmark/CHI2004.pdf", access: "public" },
  "lit-norman-machine": { checked: "2026-10-29", strength: "artifact", href: "https://www.nngroup.com/books/things-that-make-us-smart/", access: "public" },
  "lit-malleable": { checked: "2026-10-29", strength: "artifact", href: "https://www.inkandswitch.com/essay/malleable-software/", access: "public" },
  "lit-arborescence": { checked: "2026-10-29", strength: "artifact", href: "https://www.amub-ulb.be/system/files/rmb/publications/2023-09/RMB2023-44-4_ACKERMAN.pdf", access: "public" },
  "lit-bower-hierarchy": { checked: "2026-10-29", strength: "artifact", href: "https://doi.org/10.1016/S0022-5371(69)80124-6", access: "public" },
  "lit-navigation-preference": { checked: "2026-10-29", strength: "artifact", href: "https://cris.openu.ac.il/en/publications/improved-search-engines-and-navigation-preference-in-personal-inf-2/", access: "public" },
  "lit-navigation-brain": { checked: "2026-10-29", strength: "artifact", href: "https://eprints.whiterose.ac.uk/id/eprint/106624/", access: "public" },
  "lit-hierarchy-avoided": { checked: "2026-10-29", strength: "artifact", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3519438", access: "public" },
  "lit-alexander-semilattice": { checked: "2026-10-29", strength: "artifact", href: "https://en.wikipedia.org/wiki/A_City_Is_Not_a_Tree", access: "public" },
  "lit-goal-cues": { checked: "2026-10-29", strength: "artifact", href: "https://www.interruptions.net/literature/Altmann-CogSci02.pdf", access: "public" },
  "lit-information-scent": { checked: "2026-10-29", strength: "artifact", href: "https://doi.org/10.1037/0033-295X.106.4.643", access: "public" },
  "lit-static-menus": { checked: "2026-10-29", strength: "artifact", href: "https://www.cs.ubc.ca/labs/edapt/papers/findlater2004.pdf", access: "public" },
  "lit-extended-mind": { checked: "2026-10-29", strength: "artifact", href: "https://doi.org/10.1093/analys/58.1.7", access: "public" },
} satisfies Record<string, ProofFacts>;
