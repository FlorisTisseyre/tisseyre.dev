// Receipts on tanpi, the maths tutor: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "tanpi-tutor": { checked: "2026-09-19", strength: "measured", access: "private-repo" },
  "tanpi-grader": { checked: "2026-10", strength: "measured", access: "private-repo" },
  "tanpi-content": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-build": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-problem": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-research": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-rules": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-badge-rule": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-interests": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-harness": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-grader-origin": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-models": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-autogen-incident": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-appreciation": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-outage": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-latency": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-agent-rules": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-content-tests": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-teacher-views": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-stack": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
