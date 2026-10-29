// Receipts on deterministic first: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "det-formula": { checked: "2026-10-29", strength: "artifact" },
  "det-ktlo-cycle": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "det-ktlo-sessions": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "det-adapters-range": { checked: "2026-10", strength: "measured", access: "private-repo" },
  "det-maps": { checked: "2026-10", strength: "measured", access: "private-repo" },
  "det-quota": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
