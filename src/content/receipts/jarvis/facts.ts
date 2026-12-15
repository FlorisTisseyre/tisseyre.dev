// Receipts on Jarvis, the system above the agents: what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "jarvis-commits": { checked: "2026-12-09", strength: "measured", access: "private-repo" },
  "jarvis-mods": { checked: "2026-12-09", strength: "measured", access: "private-repo" },
  "jarvis-clis": { checked: "2026-12-09", strength: "artifact", access: "private-repo" },
  "exec-storm": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "ui-latency": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "tokens-gradle": { checked: "2026-10", strength: "measured", access: "private-repo" },
  "ktlo-checks": { checked: "2026-12-09", strength: "measured", access: "private-repo" },
  "sota-verified": { checked: "2026-10-22", strength: "artifact", access: "private-repo" },
  "jarvis-text-volume": { checked: "2026-10-28", strength: "measured", access: "private-repo" },
  "jarvis-bottleneck": { checked: "2026-10-29", strength: "artifact" },
  "jarvis-gap": { checked: "2026-10-22", strength: "artifact", access: "private-repo" },
  "jarvis-daemon": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "jarvis-brain": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "jarvis-bridge": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "jarvis-board": { checked: "2026-09-27", strength: "measured", access: "private-repo" },
  "jarvis-state-file": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "jarvis-sdk-plan-b": { checked: "2026-10-28", strength: "artifact", access: "private-repo" },
  "jarvis-demo-data": { checked: "2026-10-29", strength: "artifact", href: "/demos/jarvis" },
  "jarvis-app": { checked: "2026-12-09", strength: "measured", access: "private-repo" },
  "jarvis-dream": { checked: "2026-12-15", strength: "measured", access: "private-repo" },
  "popper-killed": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "prodfix-rollback": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
