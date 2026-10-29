// Receipts on the idea triangle (one idea placed on literature, market, 2026 possible): what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "triangle-origin": { checked: "2026-10-29", strength: "artifact" },
  "triangle-ten-minutes": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "triangle-mockup": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "triangle-peers": { checked: "2026-10-29", strength: "artifact" },
  "triangle-zeigarnik": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "market-plan-first": { checked: "2026-10-29", strength: "artifact", href: "https://kiro.dev/docs/specs/", access: "public" },
  "market-devin-linear": { checked: "2026-10-29", strength: "artifact", href: "https://linear.app/integrations/devin", access: "public" },
  "triangle-market-scan": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "grill-brick": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "triangle-frame": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "triangle-guard": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "triangle-name": { checked: "2026-10-29", strength: "artifact" },
  "triangle-research-gaps": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
