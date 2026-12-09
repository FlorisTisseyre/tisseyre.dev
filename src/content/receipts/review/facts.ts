// Receipts on the proof-based review of agent commits: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "revue-judged": { checked: "2026-12-09", strength: "measured", access: "private-repo" },
  "revue-calibration": { checked: "2026-10-25", strength: "measured", access: "private-repo" },
  "revue-cost": { checked: "2026-12-09", strength: "measured", access: "private-repo" },
  "revue-tasks": { checked: "2026-12-09", strength: "artifact", access: "private-repo" },
  "proof-case": { checked: "2026-10-26", strength: "artifact" },
  "proof-leak": { checked: "2026-10-26", strength: "artifact" },
  "revue-design": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "revue-catalogue": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "revue-loop": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "revue-replay": { checked: "2026-10-25", strength: "measured", access: "private-repo" },
  "revue-lesson": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "revue-deps": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "revue-push-gate": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "revue-limits": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "revue-orca": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "revue-trust-research": { checked: "2026-10-28", strength: "artifact", href: "https://arxiv.org/abs/2605.25856" },
  "proof-pin-detail": { checked: "2026-10-26", strength: "artifact" },
  "proof-one-commit": { checked: "2026-10-26", strength: "artifact", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
