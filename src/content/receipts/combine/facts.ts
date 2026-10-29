// Receipts on combining the best of the leaders: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "combine-gunpowder": { checked: "2026-10-29", strength: "artifact" },
  "combine-corrections": { checked: "2026-10-22", strength: "artifact", access: "private-repo" },
  "combine-pinned": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "combine-docs-vs-code": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "combine-orca-trial": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "combine-multirepo-gap": { checked: "2026-10-24", strength: "artifact", href: "https://github.com/stablyai/orca/issues/5379" },
  "combine-taken": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "combine-fold-measured": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "combine-refused": { checked: "2026-10-22", strength: "artifact", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
