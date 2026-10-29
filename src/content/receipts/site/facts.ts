// Receipts on this site: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "receipt-format": { checked: "2026-10-29", strength: "artifact", access: "site-repo" },
  "receipt-build-check": { checked: "2026-10-29", strength: "artifact", access: "site-repo" },
} satisfies Record<string, ProofFacts>;
