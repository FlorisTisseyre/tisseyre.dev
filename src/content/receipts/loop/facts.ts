// Receipts on supervised continuous improvement (observe, add the case, change, replay everything, compare, keep or revert): what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "loop-self-learning": { checked: "2026-10-29", strength: "artifact" },
  "ref-pdsa": { checked: "2026-10-29", strength: "artifact", href: "https://qi.elft.nhs.uk/wp-content/uploads/2026/02/ron-cliff-circling-back.pdf", access: "public" },
  "ref-evals": { checked: "2026-10-29", strength: "artifact", href: "https://hamel.dev/blog/posts/evals/", access: "public" },
  "tanpi-flag-circuit": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "tanpi-flag-day": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-gen-harness": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "tanpi-review-rules": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "recon-replay": { checked: "2026-10-29", strength: "artifact" },
  "recon-cases": { checked: "2026-10-29", strength: "measured" },
  "recon-ab": { checked: "2026-10-29", strength: "artifact" },
  "recon-moving-day": { checked: "2026-10-29", strength: "measured" },
  "recon-cadence": { checked: "2026-10-29", strength: "measured" },
  "recon-live": { checked: "2026-12-17", strength: "artifact", href: "https://www.linkedin.com/posts/victorlugger_at-1140pm-a-restaurant-manager-is-still-ugcPost-7535670839552180224-JCGE/", access: "public" },
  "atelier-observe-sources": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-compaction": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
  "atelier-delete": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-lock": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "atelier-no-eval": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "jarvis-retro": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "jarvis-harness-inbox": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "ref-judges": { checked: "2026-10-29", strength: "artifact", href: "https://arxiv.org/abs/2404.12272", access: "public" },
  "dictation-loop": { checked: "2026-10-29", strength: "artifact", access: "private-repo" },
  "dictation-scores": { checked: "2026-10-29", strength: "measured" },
  "tanpi-loop-gaps": { checked: "2026-10-29", strength: "measured", access: "private-repo" },
} satisfies Record<string, ProofFacts>;
