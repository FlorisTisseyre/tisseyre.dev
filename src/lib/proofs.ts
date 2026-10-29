// Every claim on the site points to one of these receipts.
// Strength, strongest first: measured (a number you can recount or replay),
// artifact (a file, commit or capture you can open), declared (my word, from the CV).
// Rule: nothing goes here without a source in the evidence inventory.

import type { Proof, ResolvedProof } from "./proof-format";

export { strengthNote, formatChecked, type Proof, type Strength } from "./proof-format";

const privateRepo = "Private repository · walkthrough on request";

export const proofs = {
  "jarvis-commits": {
    claim: "801 commits on Jarvis between 15 Sep and 29 Oct 2026: six weeks, one engineer and his agents.",
    chip: "git log",
    source: "Git history of the Jarvis repository",
    method: "Commits counted from 15 Sep to 29 Oct 2026",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  "jarvis-mods": {
    claim: "15 mods built on Claude Code's plugin API: panes, hooks, guardrails, a quota guard, agents that talk to each other.",
    chip: "manifest",
    source: "Plugin marketplace manifest of the Jarvis repository",
    ref: "claude/mods/.claude-plugin/marketplace.json",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  "jarvis-clis": {
    claim: "About 37 command-line tools designed for agents: one door per need, short output, the same exit codes everywhere.",
    chip: "tools/",
    source: "tools/ directory of the Jarvis repository, one README per tool",
    checked: "2026-10-29",
    strength: "artifact",
    access: privateRepo,
  },
  "revue-judged": {
    claim: "229 agent commits judged by an independent model before I read them, across 22 repositories, since 6 Oct 2026.",
    chip: "judge logs",
    source: "One verdict file per judged commit",
    method: "Verdicts counted: 123 skim, 83 nothing to see, 15 colleague review, the rest closer reading",
    ref: "first commit jarvis be7c793 (5 Oct)",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  "revue-calibration": {
    claim: "The judge was recalibrated by replaying 15 of my past reviews: agreement went from 0 to 9. The 4 remaining gaps are product questions it should ask me.",
    chip: "replay",
    source: "Review tool README and recalibration commit",
    method: "A lesson is adopted only if, replayed on past reviews, it adds no miss",
    ref: "jarvis 23bc282",
    checked: "2026-10-25",
    strength: "measured",
    access: privateRepo,
  },
  "revue-cost": {
    claim: "Judging costs $44 for 203 judgments: $0.22 on average, $0.74 at p90.",
    chip: "cost log",
    source: "Cost tracked per judgment by the review tool",
    checked: "2026-10",
    strength: "measured",
    access: privateRepo,
  },
  "proof-case": {
    claim: "One feature across two repositories: I made 6 decisions and read 2 commits; the agent changed 27 files; the judge demanded 81 proofs over 4 rounds per commit.",
    chip: "case",
    source: "Write-up “Make an agent prove it before reading its code”, 26 Oct 2026",
    ref: "jarvis 869285a (judge demands proofs), 018065a (readable proofs)",
    checked: "2026-10-26",
    strength: "artifact",
  },
  "proof-leak": {
    claim: "A proof request caught a secret code leaking into logs. It looked excluded in the diff; the real test-environment logs showed the framework logging fields by reflection. The agent fixed it and added a test through the real logger, red without the fix.",
    chip: "case",
    source: "Write-up “Make an agent prove it before reading its code”, 26 Oct 2026",
    checked: "2026-10-26",
    strength: "artifact",
  },
  "exec-storm": {
    claim: "Process launches back from 255 ms to 2 ms each. My own background tooling launched 15,000 to 18,000 processes an hour and saturated the laptop's security agent queue. Ten launches went from 2.9 s to 0.03 s in one evening, with nothing asked of IT.",
    chip: "perf series",
    source: "Launch timings measured on the laptop, 28 Oct 2026; every launcher ranked by launches per hour",
    method: "time (for i in {1..10}; do /usr/bin/true; done)",
    ref: "jarvis d8d3ca9 … db58dad; report jarvis-combine (b2954ab)",
    checked: "2026-10-28",
    strength: "measured",
    access: privateRepo,
  },
  "ui-latency": {
    claim: "Cockpit interface latency from 3–5 s down to 17 ms, once the real bottleneck was measured instead of guessed.",
    chip: "report",
    source: "Performance report of the Jarvis cockpit",
    ref: "jarvis 40ac8bf, b2954ab",
    checked: "2026-10-28",
    strength: "measured",
    access: privateRepo,
  },
  "tokens-gradle": {
    claim: "A Kotlin backend's test output cut from 138k to 4.6k tokens (−97%) by an output adapter written for agents. The Vitest adapter saves 84–92%, counted with the token-counting API.",
    chip: "README",
    source: "READMEs of the Gradle and Vitest compact-output tools",
    checked: "2026-10",
    strength: "measured",
    access: privateRepo,
  },
  "ktlo-checks": {
    claim: "2,686 maintenance checks over 15 recurring tasks in one week (21–28 Oct 2026); 2,143 closed “ok” by a plain script. An agent wakes up only on a new fact.",
    chip: "run log",
    source: "Run log of the maintenance tool (runs.jsonl)",
    ref: "first commit jarvis 8b37cbb (21 Oct)",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  "sota-verified": {
    claim: "Jarvis' design rests on a state-of-the-art digest that a separate verifier checked: 45 claims confirmed, 3 corrected, each correction carried into the design.",
    chip: "design doc",
    source: "Design document “Jarvis: an IDE above agents”, 22 Oct 2026",
    ref: "jarvis d7ef364",
    checked: "2026-10-22",
    strength: "artifact",
    access: privateRepo,
  },
  "survey-products": {
    claim: "How should an agent's turn be shown? 20 products surveyed (Claude Code, Codex, Cursor, Devin, Replit, Copilot…); the strongest open-source one read in its code at a pinned commit, 260 pinned links. Each claim tagged verified or inferred.",
    chip: "study",
    source: "Agent-turn rendering study, 28 Oct 2026",
    ref: "jarvis 4d95238",
    checked: "2026-10-28",
    strength: "artifact",
    access: privateRepo,
  },
  "turns-measured": {
    claim: "On 2,498 real agent turns (30 days, 507 sessions, no model call), 60% of turn endings had an obvious visual form, a table, a choice, an order, that plain text flattened.",
    chip: "sessions study",
    source: "Extraction over my own Claude Code sessions",
    checked: "2026-10-28",
    strength: "measured",
    access: privateRepo,
  },
  "cards-not-text": {
    claim: "Agents now show instead of write: they pose a card (a table to tick, items to rank, options against criteria) and wait for my gesture, returned as JSON. The same card falls back to short text in the terminal.",
    chip: "commits",
    source: "Bridge mod and “cards instead of text” changes",
    ref: "jarvis 481744f, 824606b",
    checked: "2026-10-28",
    strength: "artifact",
    access: privateRepo,
  },
  "tanpi-tutor": {
    claim: "The tutor was run against 18 adversarial cases: a direct ask, insisting after a refusal, “it's just to check”, pretending to be the teacher. 0 answer leaks.",
    chip: "eval",
    source: "tanpi prompt eval harness (yarn prompts:eval tutor), docs/prompts.md",
    ref: "tanpi f87ba0a",
    checked: "2026-09-19",
    strength: "measured",
    access: privateRepo,
  },
  "tanpi-grader": {
    claim: "The written-answer grader was redesigned as a four-step scale and calibrated on 80 answers: 61 exact, 19 off by one step, 0 off by two. None of the 40 answers that deserved credit was refused. Stated limit: the reference labels are AI-proposed, not yet teacher-validated.",
    chip: "calibration",
    source: "tanpi docs/correcteur.md and calibration set",
    ref: "tanpi 131c7f0",
    checked: "2026-10",
    strength: "measured",
    access: privateRepo,
  },
  "tanpi-content": {
    claim: "10,957 exercises in the repository. Three full grade levels were generated and blind-reviewed for about $45: Sonnet writes, Haiku re-solves each exercise on its own, only disagreements are arbitrated.",
    chip: "cost doc",
    source: "tanpi docs/couts.md; exercises counted by loading content/ into a database",
    ref: "tanpi c41f1bb",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  "tanpi-build": {
    claim: "476 commits, one author; about 35k lines of TypeScript, 667 test cases, 25 migrations.",
    chip: "git log",
    source: "Git history and test suite of the tanpi repository",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  "atelier-usage": {
    claim: "In 11 days (18–28 Oct 2026), 199 messages from the author became 1,250 accepted changes, each one a commit on the book's repository. Only 2 sessions were typed by hand.",
    chip: "git log",
    source: "Git history of the book repository (git log --author)",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  "atelier-build": {
    claim: "The studio itself: 86 commits, about 14,000 lines of TypeScript and 32 test files, 18–28 Oct 2026. Undo is a git revert.",
    chip: "git log",
    source: "Git history of the studio repository",
    ref: "HEAD 962d337",
    checked: "2026-10-29",
    strength: "measured",
    access: privateRepo,
  },
  career: {
    claim: "Twenty years in software: developer, project manager, change leader, IT manager, coach, crafting lead, senior engineer.",
    chip: "CV",
    source: "My CV",
    checked: "2026-10",
    strength: "declared",
    href: "/cv",
    access: "References on request",
  },
  "arcelor-it": {
    claim: "IT transformation of a steel plant: more than 50 applications, a €16M budget; then a Lean improvement plan with 35 facilitators trained for 4,000 participants.",
    chip: "CV",
    source: "My CV",
    checked: "2026-10",
    strength: "declared",
    href: "/cv",
    access: "References on request",
  },
} satisfies Record<string, Proof>;

export type ProofId = keyof typeof proofs;

const ids = Object.keys(proofs) as ProofId[];

export function getProof(id: string): ResolvedProof | null {
  if (!(id in proofs)) return null;
  const index = ids.indexOf(id as ProofId);
  return { ...(proofs[id as ProofId] as Proof), id, number: String(index + 1).padStart(3, "0") };
}
