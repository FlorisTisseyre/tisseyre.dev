// Receipts on the career, from the CV: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "career": { checked: "2026-10", strength: "declared", href: "/cv" },
  "arcelor-it": { checked: "2026-10", strength: "declared", href: "/cv" },
  "method-crafting": { checked: "2026-10", strength: "declared", href: "/cv" },
} satisfies Record<string, ProofFacts>;
