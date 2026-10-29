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
  /** The employment contract allows showing Jarvis (built on the job) and the proof-review case. */
  "employer-contract": false,
  /** The person tanpi and the writing studio were built for agrees to show them. */
  "user-consent": false,
} satisfies Record<string, boolean>;

export type Flag = keyof typeof clearance;
type Gate = Flag | null;

/** Demos: the route /demos/<slug> and its files in public/demos/<slug>/. */
export const demoGates = {
  jarvis: "employer-contract",
  tanpi: "user-consent",
  // The book is only shown inside this clone of her studio.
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
} satisfies Record<ProofId, Gate>;

/**
 * Case studies and articles, by "cases/<slug>" or "articles/<slug>". An entry is also held back
 * when its demo or any receipt it cites is (see src/lib/published.ts), so list here only what
 * those don't already say.
 */
export const entryGates: Record<string, Gate> = {
  "cases/jarvis": "employer-contract",
  "cases/tanpi": "user-consent",
  "cases/atelier": "user-consent",
};

export type DemoSlug = keyof typeof demoGates;

/** Uncleared items show too: in dev, and in a production build made with SHOW_UNCLEARED=1. */
export function showUncleared() {
  return process.env.NODE_ENV !== "production" || process.env.SHOW_UNCLEARED === "1";
}

export function isCleared(gate: Gate | undefined) {
  return !gate || clearance[gate] || showUncleared();
}

export const demoCleared = (slug: string) => isCleared(demoGates[slug as DemoSlug]);

/** Ad-hoc receipts (no id) belong to their entry, which is gated as a whole. */
export const receiptCleared = (id: string | undefined) =>
  !id || isCleared(receiptGates[id as ProofId]);

/** Demo slugs a production build must answer 404 for, files included. */
export function unclearedDemos() {
  return (Object.keys(demoGates) as DemoSlug[]).filter((slug) => !demoCleared(slug));
}
