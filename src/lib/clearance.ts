// Safe to merge: what a production build may show.
//
// main deploys itself on every commit, so anything still waiting on an agreement is built out of
// production: no link to it anywhere, its route and its files answer 404, its receipts and the
// sections built on them disappear. Flip a flag to true once the agreement is in hand; nothing else
// to change. Everything shows in `next dev`, and in a review build:
//
//   SHOW_UNCLEARED=1 yarn build && yarn start
//
// Plain module, relative imports only: next.config.ts reads it too (404 rewrites for public/ files).

import type { ProofId } from "./proofs";

export const clearance = {
  /** Jarvis and the proof-review case: cleared by Floris on 13 Nov 2026 (fictional data, no employer data). */
  "employer-contract": true,
  /** The person tanpi and the writing studio were built for agrees to show them (given 3 Nov 2026). */
  "user-consent": true,
} satisfies Record<string, boolean>;

export type Flag = keyof typeof clearance;
/** One flag, several (all must be open), or null = public. */
type Gate = Flag | readonly Flag[] | null;

const flagsOf = (gate: Gate | undefined): readonly Flag[] => (!gate ? [] : typeof gate === "string" ? [gate] : gate);

/** Demos: the route /demos/<slug> and its files in public/demos/<slug>/. */
export const demoGates = {
  jarvis: "employer-contract",
  tanpi: "user-consent",
  // The book inside tells of work done on the job: read for confidential data and published as is (3 Nov 2026).
  atelier: "user-consent",
} satisfies Record<string, Gate>;

/** Every receipt of proofs.ts, classified (a new id fails the typecheck until it is listed). null = public. */
export const receiptGates = {
  "jarvis-commits": "employer-contract",
  "jarvis-mods": "employer-contract",
  "jarvis-clis": "employer-contract",
  "revue-judged": "employer-contract",
  "revue-calibration": "employer-contract",
  "revue-cost": "employer-contract",
  "revue-tasks": "employer-contract",
  "proof-case": "employer-contract",
  "proof-leak": "employer-contract",
  "exec-storm": "employer-contract",
  "ui-latency": "employer-contract",
  "tokens-gradle": "employer-contract",
  "ktlo-checks": "employer-contract",
  "sota-verified": "employer-contract",
  "survey-products": "employer-contract",
  "turns-measured": "employer-contract",
  "cards-not-text": "employer-contract",
  "tanpi-tutor": "user-consent",
  "tanpi-grader": "user-consent",
  "tanpi-content": "user-consent",
  "tanpi-build": "user-consent",
  "atelier-usage": "user-consent",
  "atelier-build": "user-consent",
  career: null,
  "arcelor-it": null,
  "jarvis-text-volume": "employer-contract",
  "jarvis-bottleneck": "employer-contract",
  "jarvis-gap": "employer-contract",
  "jarvis-daemon": "employer-contract",
  "jarvis-brain": "employer-contract",
  "jarvis-bridge": "employer-contract",
  "jarvis-board": "employer-contract",
  "jarvis-state-file": "employer-contract",
  "jarvis-sdk-plan-b": "employer-contract",
  "jarvis-app": "employer-contract",
  "jarvis-demo-data": "employer-contract",
  "jarvis-dream": "employer-contract",
  "combine-gunpowder": "employer-contract",
  "combine-corrections": "employer-contract",
  "combine-pinned": "employer-contract",
  "combine-docs-vs-code": "employer-contract",
  "combine-orca-trial": "employer-contract",
  "combine-multirepo-gap": "employer-contract",
  "combine-taken": "employer-contract",
  "combine-fold-measured": "employer-contract",
  "combine-refused": "employer-contract",
  "method-crafting": null,
  "revue-design": "employer-contract",
  "revue-catalogue": "employer-contract",
  "revue-loop": "employer-contract",
  "revue-replay": "employer-contract",
  "revue-lesson": "employer-contract",
  "revue-deps": "employer-contract",
  "revue-push-gate": "employer-contract",
  "revue-limits": "employer-contract",
  "revue-orca": "employer-contract",
  "revue-trust-research": null,
  "proof-pin-detail": "employer-contract",
  "proof-one-commit": "employer-contract",
  "det-formula": "employer-contract",
  "det-ktlo-cycle": "employer-contract",
  "det-ktlo-sessions": "employer-contract",
  "det-adapters-range": "employer-contract",
  "det-maps": "employer-contract",
  "det-quota": "employer-contract",
  "tanpi-problem": "user-consent",
  "tanpi-research": "user-consent",
  "tanpi-rules": "user-consent",
  "tanpi-badge-rule": "user-consent",
  "tanpi-interests": "user-consent",
  "tanpi-harness": "user-consent",
  "tanpi-grader-origin": "user-consent",
  "tanpi-models": "user-consent",
  "tanpi-autogen-incident": "user-consent",
  "tanpi-appreciation": "user-consent",
  "tanpi-outage": "user-consent",
  "tanpi-latency": "user-consent",
  "tanpi-agent-rules": "user-consent",
  "atelier-brief": "user-consent",
  "atelier-pivot": "user-consent",
  "atelier-engine": "user-consent",
  "atelier-v1-archived": "user-consent",
  "atelier-peak": "user-consent",
  "atelier-log": "user-consent",
  "atelier-pdf": "user-consent",
  "ti-note": "user-consent",
  "ti-board": "employer-contract",
  "tanpi-content-tests": "user-consent",
  "tanpi-teacher-views": "user-consent",
  "tanpi-stack": "user-consent",
  "atelier-mechanics": "user-consent",
  "turns-volume": "employer-contract",
  "turns-decisions": "employer-contract",
  "turns-complaints": "employer-contract",
  "market-fold": "employer-contract",
  "cards-catalog": "employer-contract",
  "anthropic-autonomy": null,
  "genui-speed": null,
  "convention-adoption": "employer-contract",
  "popper-killed": "employer-contract",
  "prodfix-rollback": "employer-contract",
  "receipt-format": null,
  "receipt-build-check": null,
  // Essay “engineer, not a coder”: public sources, the CV and the public workshop.
  "orosz-product-minded": null,
  "posthog-handbook": null,
  "koen-method": null,
  "career-start": null,
  "arcelor-users": null,
  "arcelor-operator": null,
  "toyota-genchi": null,
  "arcelor-lean": null,
  "anaqua-roadmap": null,
  "altran-workshops": null,
  "adzic-impact-mapping": null,
  "anthropic-work-study": null,
  "workshop-augmented": null,
  "workshop-tag-trap": null,
  "workshop-quote": null,
  "posture-agents": null,
  // Essay on the idea triangle: Jarvis sessions and reports under the contract; my own prompts, products' docs and research are public.
  "triangle-ten-minutes": "employer-contract",
  "triangle-mockup": "employer-contract",
  "triangle-peers": "employer-contract",
  "triangle-zeigarnik": "employer-contract",
  "triangle-market-scan": "employer-contract",
  "grill-brick": "employer-contract",
  "triangle-frame": "employer-contract",
  "triangle-guard": "employer-contract",
  "triangle-research-gaps": "employer-contract",
  "triangle-origin": null,
  "triangle-name": null,
  "market-plan-first": null,
  "market-devin-linear": null,
  "lit-zeigarnik-meta": null,
  "lit-plan-making": null,
  "lit-gate": null,
  "lit-ambig-swe": null,
  "lit-lost-multiturn": null,
  "lit-underspec": null,
  "lit-code-review": null,
  "lit-ideo-dvf": null,
  "lit-adjacent-possible": null,
  // Essay on turning discoveries into reflexes: my sessions and the Jarvis repository under the contract; Amp's and Google's pages are public.
  "intake-routine": "employer-contract",
  "intake-rtk-adopt": "employer-contract",
  "intake-grill-adopt": "employer-contract",
  "ext-amp-handoff": null,
  "intake-handoff": "employer-contract",
  "intake-evidence-first": "employer-contract",
  "ext-token-research": "employer-contract",
  "intake-pup-idea": "employer-contract",
  "intake-video-rule": "employer-contract",
  "intake-grill-gate": "employer-contract",
  "intake-retro-routing": "employer-contract",
  "intake-form-scripts": "employer-contract",
  "intake-rtk-form": "employer-contract",
  "intake-rtk-gain": "employer-contract",
  "intake-rtk-gotcha": "employer-contract",
  "intake-grill-usage": "employer-contract",
  "intake-counter-miss": "employer-contract",
  "popper-origin": "employer-contract",
  "popper-plan-mode": "employer-contract",
  "intake-cleanup": "employer-contract",
  "intake-orca-residue": "employer-contract",
  "ext-egm": null,
  "intake-egm-trial": "employer-contract",
  "intake-vps-deferred": "employer-contract",
  // Essay on software that bends: the brain and my sessions under the contract; the research is public.
  "tree-orca-square": "employer-contract",
  "tree-thinking": "employer-contract",
  "tree-conformist": "employer-contract",
  "tree-no-cogsci": "employer-contract",
  "tree-rings": "employer-contract",
  "tree-names": "employer-contract",
  "tree-associations": "employer-contract",
  "tree-heat": "employer-contract",
  "tree-stable": "employer-contract",
  "tree-mind-window": "employer-contract",
  "tree-veille": "employer-contract",
  "tree-brief": "employer-contract",
  "tree-ktlo-list": "employer-contract",
  "tree-latency-verdict": "employer-contract",
  "lit-tukey-software": null,
  "lit-bush-association": null,
  "lit-working-spheres": null,
  "lit-norman-machine": null,
  "lit-malleable": null,
  "lit-arborescence": null,
  "lit-bower-hierarchy": null,
  "lit-navigation-preference": null,
  "lit-navigation-brain": null,
  "lit-hierarchy-avoided": null,
  "lit-alexander-semilattice": null,
  "lit-goal-cues": null,
  "lit-information-scent": null,
  "lit-static-menus": null,
  "lit-extended-mind": null,
  // Essay on supervised improvement: tanpi and the studio wait for user consent; reconciliation, Jarvis and dictation for the contract; references are public.
  "loop-self-learning": "employer-contract",
  "ref-pdsa": null,
  "ref-evals": null,
  "tanpi-flag-circuit": "user-consent",
  "tanpi-flag-day": "user-consent",
  "tanpi-gen-harness": "user-consent",
  "tanpi-review-rules": "user-consent",
  "recon-replay": "employer-contract",
  "recon-cases": "employer-contract",
  "recon-ab": "employer-contract",
  "recon-moving-day": "employer-contract",
  "recon-cadence": "employer-contract",
  "recon-live": "employer-contract",
  "atelier-observe-sources": "user-consent",
  "atelier-compaction": "user-consent",
  "atelier-delete": "user-consent",
  "atelier-lock": "user-consent",
  "atelier-no-eval": "user-consent",
  "jarvis-retro": "employer-contract",
  "jarvis-harness-inbox": "employer-contract",
  "ref-judges": null,
  "dictation-loop": "employer-contract",
  "dictation-scores": "employer-contract",
  "tanpi-loop-gaps": "user-consent",
} satisfies Record<ProofId, Gate>;

/**
 * Case studies and articles, by "cases/<slug>" or "articles/<slug>". An entry is also held back by
 * the flags in its own `clearance` metadata, its demo, and any receipt it cites (src/lib/published.ts),
 * so list here only what those don't already say.
 */
export const entryGates: Record<string, Gate> = {};

/**
 * Folders of public/images/, each with its gate (null = public). next.config.ts refuses to build
 * while an image sits outside them, so a new one cannot ship ungated by accident.
 */
export const assetGates: Record<string, Gate> = {
  "/images/cases/jarvis": "employer-contract",
  "/images/cases/tanpi": "user-consent",
  "/images/cases/atelier": "user-consent",
  "/images/writing/show-dont-write": "employer-contract",
};

export type DemoSlug = keyof typeof demoGates;

/** Uncleared items show too: in dev, and in a production build made with SHOW_UNCLEARED=1. */
export function showUncleared() {
  return process.env.NODE_ENV !== "production" || process.env.SHOW_UNCLEARED === "1";
}

export function isCleared(gate: Gate | undefined) {
  return flagsOf(gate).every((flag) => clearance[flag]) || showUncleared();
}

/** Flags among these that are still closed (whatever this build shows): for "not public yet" marks. */
export const closedFlags = (gates: (Gate | undefined)[]) =>
  [...new Set(gates.flatMap(flagsOf).filter((flag) => !clearance[flag]))];

export const demoCleared = (slug: string) => isCleared(demoGates[slug as DemoSlug]);

/** Ad-hoc receipts (no id) belong to their entry, which is gated as a whole. */
export const receiptCleared = (id: string | undefined) =>
  !id || isCleared(receiptGates[id as ProofId]);

/** Path prefixes a production build must answer 404 for: uncleared demos (page and files) and assets. */
export function unclearedPaths() {
  const demos = (Object.keys(demoGates) as DemoSlug[]).filter((slug) => !demoCleared(slug)).map((slug) => `/demos/${slug}`);
  const assets = Object.entries(assetGates).filter(([, flag]) => !isCleared(flag)).map(([path]) => path);
  return [...demos, ...assets];
}
