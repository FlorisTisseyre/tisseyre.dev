// Receipts on the job itself (engineer, not a coder): what does not change with the language. Texts: fr.ts (source), en.ts (translation).
// Only `import type` here: scripts/i18n.mjs loads these files with Node's type stripping.

import type { ProofFacts } from "@/lib/proof-format";

export const facts = {
  "orosz-product-minded": { checked: "2026-10-29", strength: "artifact", href: "https://blog.pragmaticengineer.com/the-product-minded-engineer/", access: "public" },
  "posthog-handbook": { checked: "2026-10-29", strength: "artifact", href: "https://posthog.com/blog/what-is-a-product-engineer", access: "public" },
  "koen-method": { checked: "2026-10-29", strength: "artifact", href: "https://www.kitchensoap.com/2014/05/05/engineerings-relationship-to-science/", access: "public" },
  "career-start": { checked: "2026-10", strength: "declared", href: "/cv" },
  "arcelor-users": { checked: "2026-10", strength: "declared", href: "/cv" },
  "arcelor-operator": { checked: "2026-10", strength: "declared" },
  "toyota-genchi": { checked: "2026-10-29", strength: "artifact", href: "https://en.wikipedia.org/wiki/The_Toyota_Way", access: "public" },
  "arcelor-lean": { checked: "2026-10", strength: "declared", href: "/cv" },
  "anaqua-roadmap": { checked: "2026-10", strength: "declared", href: "/cv" },
  "altran-workshops": { checked: "2026-10", strength: "declared", href: "/cv" },
  "adzic-impact-mapping": { checked: "2026-10-29", strength: "artifact", href: "https://www.impactmapping.org/drawing.html", access: "public" },
  "anthropic-work-study": { checked: "2026-10-29", strength: "artifact", href: "https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic", access: "public" },
  "workshop-augmented": { checked: "2026-10-29", strength: "artifact", href: "https://github.com/FlorisTisseyre/atelier", access: "public" },
  "workshop-tag-trap": { checked: "2026-10-29", strength: "artifact", href: "https://github.com/FlorisTisseyre/atelier/blob/main/backlog.md", access: "public" },
  "workshop-quote": { checked: "2026-10-29", strength: "artifact" },
  "posture-agents": { checked: "2026-10", strength: "declared" },
} satisfies Record<string, ProofFacts>;
