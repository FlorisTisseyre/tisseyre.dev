// Receipts on showing instead of writing, and temporary interfaces: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "survey-products": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "turns-measured": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "cards-not-text": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "ti-note": { checked: "2026-10-17", strength: "artifact", access: "private-repo" },
  "ti-board": { checked: "2026-09-27", strength: "measured", access: "private-repo" },
  "turns-volume": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "turns-decisions": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "turns-complaints": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "market-fold": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "cards-catalog": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "anthropic-autonomy": { checked: "2026-10-29", strength: "artifact", href: "https://www.anthropic.com/research/measuring-agent-autonomy", access: "public" },
  "genui-speed": { checked: "2026-10-29", strength: "artifact", href: "https://arxiv.org/abs/2604.09577", access: "public" },
  "convention-adoption": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
