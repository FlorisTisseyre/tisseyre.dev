// Receipts on how a discovery becomes a reflex (spot, try, filter, choose the form, measure, keep or drop): what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "intake-routine": { checked: "2026-10-29", strength: "artifact" },
  "intake-rtk-adopt": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "intake-grill-adopt": { checked: "2026-10-29", strength: "artifact" },
  "ext-amp-handoff": { checked: "2026-10-29", strength: "artifact", href: "https://ampcode.com/news/handoff", access: "public" },
  "intake-handoff": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "intake-evidence-first": { checked: "2026-10-29", strength: "artifact" },
  "ext-token-research": { checked: "2026-10-29", strength: "artifact", href: "https://aider.chat/docs/repomap.html", access: "private-repo" },
  "intake-pup-idea": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "intake-video-rule": { checked: "2026-10-29", strength: "artifact" },
  "intake-grill-gate": { checked: "2026-10-29", strength: "artifact" },
  "intake-retro-routing": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "intake-form-scripts": { checked: "2026-10-29", strength: "artifact" },
  "intake-rtk-form": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "intake-rtk-gain": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "intake-rtk-gotcha": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "intake-grill-usage": { checked: "2026-10-29", strength: "measured" },
  "intake-counter-miss": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "popper-origin": { checked: "2026-10-29", strength: "artifact" },
  "popper-plan-mode": { checked: "2026-10-29", strength: "artifact" },
  "intake-cleanup": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "intake-orca-residue": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "ext-egm": { checked: "2026-10-29", strength: "artifact", href: "https://github.com/google/elephant-goldfish-model", access: "public" },
  "intake-egm-trial": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "intake-vps-deferred": { checked: "2026-10-29", strength: "artifact" },
} satisfies Record<string, ProofFacts>;
