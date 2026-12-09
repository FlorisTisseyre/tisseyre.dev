// Receipts on the proof-based review of agent commits, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "revue-judged": {
    claim: "565 agent commits judged by an independent model before I read them, across 35 repositories, from 6 Oct to 9 Dec 2026. 21 more were recorded without a model verdict.",
    chip: "judge logs",
    source: "One verdict file per judged commit",
    method: "Recounted from the verdict files on 9 Dec 2026: 586 recorded, 565 of them with a model cost. Repositories counted by folder name",
    ref: "first commit jarvis be7c793 (5 Oct)",
  },
  "revue-calibration": {
    claim: "The judge was recalibrated by replaying 15 of my past reviews: agreement went from 0 to 9 out of 15. Of the 6 remaining gaps, 4 are product questions I want it to keep asking me.",
    chip: "replay",
    source: "Review tool README and recalibration commit",
    method: "A lesson is adopted only if, replayed on past reviews, it adds no miss",
    ref: "jarvis 23bc282",
  },
  "revue-cost": {
    claim: "Judging costs $80.40 for 565 judgments: $0.14 on average, $0.20 at p90. Over the first 210, the average was $0.22.",
    chip: "cost log",
    source: "Cost tracked per judgment by the review tool",
    method: "Sum, mean and nearest-rank p90 of the cost recorded in each verdict file",
  },
  "revue-tasks": {
    claim: "Since 19 Nov 2026, an agent task carries a proof plan per stage: local before the commit, alpha after the push, prod in production. It ends held, not held, or unproven. 666 tasks recorded as of 9 Dec.",
    chip: "README",
    source: "Review tool README, § Proven tasks, and the task registry",
    ref: "jarvis 01b8ab5 (19 Nov); tools/review-cli/README.md",
  },
  "proof-case": {
    claim: "One feature across two repositories: I made 6 decisions and read 2 commits; the agent changed 27 files; the judge demanded 81 proofs, over at most three rounds of requests per commit.",
    chip: "case",
    source: "Write-up “Make an agent prove it before reading its code”, 26 Oct 2026",
    ref: "jarvis 869285a (judge demands proofs), 018065a (readable proofs)",
  },
  "proof-leak": {
    claim: "A proof request caught a secret code leaking into logs. It looked excluded in the diff; the real test-environment logs showed the framework logging fields by reflection. The agent fixed it and added a test through the real logger, red without the fix.",
    chip: "case",
    source: "Write-up “Make an agent prove it before reading its code”, 26 Oct 2026",
  },
  "revue-design": {
    claim: "The judge is a Sonnet with no session context: the diff, the proofs attached so far, its instructions and the adopted lessons. It writes to two readers: demands to the agent for everything a fact can settle, and at most 3 yes/no questions to me, only when my answer could change what users see in production, money or data. Four levels (nothing to see, skim, careful read, colleague review); a sensitive path (payments, migrations, auth, security) is at least a careful read; a proof still missing after 3 rounds is at least a skim. Its instructions open on: “Coding agents over-report confidence; their statements are claims, not evidence.”",
    chip: "judge prompt",
    source: "Review tool README and judge instructions (judge.md)",
    ref: "jarvis 869285a (judge demands proofs), 23bc282",
  },
  "revue-catalogue": {
    claim: "A catalogue of 14 kinds of proof, by kind of change: test, lint, screenshot, API contract, message, secret, third-party call, business cases, timeout, repeated runs of a flaky test, migration, translations, deployment values, measure. A demand names the screen, the consumer, the environment or the boundary.",
    chip: "proofs.md",
    source: "Proof catalogue of the review tool",
    ref: "jarvis 869285a",
  },
  "revue-loop": {
    claim: "Each verdict is labelled with the judge's call, my decision and my click, then the outcome after push: a revert, a fix rewriting the same lines within 7 days, or a red CI marks it bad. A model proposes at most 3 lessons a week; each is replayed on my past reviews and only proposed if it adds no miss. Trust is counted per repository over the last 50 commits; after 20 “nothing to see” with no miss and a known outcome, the board offers auto-push for that repository. Nothing switches on its own.",
    chip: "README",
    source: "Review tool README, section on learning",
  },
  "revue-replay": {
    claim: "Recalibration on 25 Oct 2026: 23 replays of the judge on my past reviews, for $1.56. The judge's own level was right; the mechanical rules that raised it (session events, missing proofs) were wrong and were removed. Questions to me were limited to what could change production, money or data.",
    chip: "replay",
    source: "Jarvis state file and judge instructions at the recalibration commit",
    ref: "jarvis 23bc282",
  },
  "revue-lesson": {
    claim: "One lesson adopted so far (15 Oct 2026): a commit that reworks a web app's startup and loading flow across more than about ten files needs a colleague, tests or not. Replayed on 4 past reviews: misses went from 1 to 0, over-cautious calls from 2 to 3.",
    chip: "lessons.json",
    source: "Adopted lessons of the review tool, with their replay counts",
  },
  "revue-deps": {
    claim: "A commit that only bumps dependency versions within the same major, touching only lockfiles and version fields, with no payment or access package, is marked “nothing to see” without a model call. Tests and lint are still demanded.",
    chip: "README",
    source: "Review tool README, dependency harness",
  },
  "revue-push-gate": {
    claim: "An agent never pushes. The push happens on my click, only once every older agent commit of the repository has been reviewed; a local hook blocks any git push from an agent session.",
    chip: "README",
    source: "Review tool README",
  },
  "revue-limits": {
    claim: "Known limits: the judge sees only the commit's repository, so it cannot know how another repository consumes a config (one false positive of this kind checked on a deployment repository). A screenshot counts only if it is newer than the last edit. As of 28 Oct 2026, a failed judgment still fell back to “skim” without saying so.",
    chip: "gotchas",
    source: "Review tool README (Gotchas); Jarvis architecture report of 28 Oct 2026",
  },
  "revue-orca": {
    claim: "Orca, an open-source agent IDE read in its source code: trust comes from permission modes, a human line review of the diff whose notes are sent back to the agent, and the hosted PR checks. No model reviewer, no proof requirement, no push gate.",
    chip: "study",
    source: "Study of Orca's review and trust model, read at a pinned commit, 28 Oct 2026",
  },
  "revue-trust-research": {
    claim: "Two 2026 studies of how people read model and agent work: summarised reasoning traces “preserved task performance at the no-trace baseline while significantly elevating trust” (Fernandes et al., N=559); for agent traces, a short summary with an assumptions checklist and screenshots made error finding slightly faster, not more accurate, and raised trust much more (Grunde-McLaughlin et al., Microsoft Research, Feb 2026).",
    chip: "papers",
    source: "arXiv 2605.25856 (abstract re-read 29 Oct 2026) and 2602.16844, from my market scan of agent turn rendering, 28 Oct 2026",
    ref: "jarvis 4d95238",
    access: "Public papers",
  },
  "proof-pin-detail": {
    claim: "On the delivery-PIN feature: 17 proofs on the backend commit, 64 on the front. The judge demanded the migration applied on a database with data and replayed on an empty one, the API's consumers searched across the whole organisation, mobile and desktop captures with and without a PIN, and the PIN absent from every log. Still unproven at the end: a real PIN callback, which the partner's sandbox does not emit.",
    chip: "case",
    source: "Internal write-up of the case, 26 Oct 2026 (employer vocabulary, not public)",
    access: "Private write-up · walkthrough on request",
  },
  "proof-one-commit": {
    claim: "My remark “why so many commits for one topic?” became a rule of the tool the same evening: one commit per feature and repository, fixes and requested tests folded into it. The 7 backend commits of the feature became 1.",
    chip: "commit",
    source: "Review tool change and the case write-up",
    ref: "jarvis 2bb4869",
  },
};
