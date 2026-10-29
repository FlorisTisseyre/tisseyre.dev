// Receipts on software that bends to the mind (the Jarvis brain, my sessions): what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "tree-orca-square": { checked: "2026-10-29", strength: "artifact" },
  "tree-thinking": { checked: "2026-10-29", strength: "artifact" },
  "tree-conformist": { checked: "2026-10-29", strength: "artifact" },
  "tree-no-cogsci": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tree-rings": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tree-names": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tree-associations": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tree-heat": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tree-stable": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tree-mind-window": { checked: "2026-10-29", strength: "artifact" },
  "tree-veille": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tree-brief": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tree-ktlo-list": { checked: "2026-10-29", strength: "artifact" },
  "tree-latency-verdict": { checked: "2026-10-29", strength: "artifact" },
} satisfies Record<string, ProofFacts>;
