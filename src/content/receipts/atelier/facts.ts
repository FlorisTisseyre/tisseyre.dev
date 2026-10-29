// Receipts on the writing studio: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "atelier-usage": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "atelier-build": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "atelier-brief": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-pivot": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-engine": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-v1-archived": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-peak": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "atelier-log": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-pdf": { checked: "2026-10-18", strength: "artifact", access: "private-repo" },
  "atelier-mechanics": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
