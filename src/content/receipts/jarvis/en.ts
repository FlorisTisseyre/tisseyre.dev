// Receipts on Jarvis, the system above the agents, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "jarvis-commits": {
    claim: "1,006 commits on Jarvis between 17 Nov and 9 Dec 2026: three weeks, one engineer and his agents. On 17 Nov, Jarvis got its own repository; before that, 801 commits from 15 Sep to 29 Oct.",
    chip: "git log",
    source: "Git history of the Jarvis repository",
    method: "Commits counted in the Jarvis repository on 9 Dec 2026: git log | wc -l",
  },
  "jarvis-mods": {
    claim: "23 mods built on Claude Code's plugin API: panes, hooks, guardrails, a quota guard, agents that talk to each other.",
    chip: "manifest",
    source: "Plugin marketplace manifest of the Jarvis repository",
    ref: "claude/mods/.claude-plugin/marketplace.json",
  },
  "jarvis-clis": {
    claim: "56 command-line tools designed for agents: one door per need, short output, the same exit codes everywhere.",
    chip: "tools/",
    source: "tools/ directory of the Jarvis repository, one README per tool",
  },
  "exec-storm": {
    claim: "Process launches back from 255 ms to 2 ms each. My own background tooling launched 15,000 to 18,000 processes an hour and saturated the laptop's security agent queue. Ten launches went from 2.9–3.3 s to 0.03–0.16 s in one evening, with nothing asked of IT.",
    chip: "perf series",
    source: "Launch timings measured on the laptop, 28 Oct 2026; every launcher ranked by launches per hour",
    method: "time (for i in {1..10}; do /usr/bin/true; done)",
    ref: "jarvis d8d3ca9 … db58dad; report jarvis-combine (b2954ab)",
  },
  "ui-latency": {
    claim: "Cockpit interface latency from 3–5 s down to 17 ms, once the real bottleneck was measured instead of guessed.",
    chip: "report",
    source: "Performance report of the Jarvis cockpit",
    ref: "jarvis 40ac8bf, b2954ab",
  },
  "tokens-gradle": {
    claim: "A Kotlin backend's test output cut from 138k to 4.6k tokens (−97%) by an output adapter written for agents. The Vitest adapter saves 84–92%, counted with the token-counting API.",
    chip: "README",
    source: "READMEs of the Gradle and Vitest compact-output tools",
  },
  "ktlo-checks": {
    claim: "15,102 maintenance checks over 26 recurring tasks, from 21 Oct to 9 Dec 2026; 11,269 closed “ok” by a plain script. An agent wakes up only on a new fact.",
    chip: "run log",
    source: "Run log of the maintenance tool (runs.jsonl)",
    ref: "first commit jarvis 8b37cbb (21 Oct)",
  },
  "sota-verified": {
    claim: "Jarvis' design rests on a state-of-the-art digest that a separate verifier checked: 45 claims confirmed, 3 corrected, each correction carried into the design.",
    chip: "design doc",
    source: "Design document “Jarvis: an IDE above agents”, 22 Oct 2026",
    ref: "jarvis d7ef364",
  },
  "jarvis-text-volume": {
    claim: "Over 30 days (28 Sep–28 Oct 2026), the endings of my agents' turns alone came to 3.48 million characters: about 65 pages of 2,000 characters per working day.",
    chip: "sessions study",
    source: "Extraction over my own Claude Code sessions (2,438 turn endings), agent-turn rendering study",
    method: "One extraction over the session transcripts, no model call",
    ref: "jarvis 4d95238 (reports/rendu-agent/etudes/sessions.md §0)",
  },
  "jarvis-bottleneck": {
    claim: "5 Oct 2026, in a working session: “I'm clearly becoming the bottleneck.”",
    chip: "session",
    source: "My Claude Code session of 5 Oct 2026 (translated from French)",
    ref: "session 8f0ae1f6",
    access: "Private · on request",
  },
  "jarvis-gap": {
    claim: "No product surveyed models the work as spaces, subjects, tickets and the agents on them; only Claude Code mods (inside one session) and Theia (by dependency injection) let one module intercept another's work.",
    chip: "design doc",
    source: "Design document “Jarvis: an IDE above agents”, §1, 22 Oct 2026",
    ref: "jarvis d7ef364",
  },
  "jarvis-daemon": {
    claim: "jarvisd routes every action through one door: a typed command with one owner. Each dispatch can be rewritten, then guarded (deny beats ask beats allow). The transport stamps the origin, so an agent can read everything but cannot launch another agent. The kernel landed on 26 Oct 2026, four days after the design document.",
    chip: "README",
    source: "jarvisd README and git history",
    ref: "tools/jarvisd/README.md; first commit jarvis cf16b5a (26 Oct)",
  },
  "jarvis-brain": {
    claim: "The brain is one live graph of spaces, subjects, agents and services. Only two signs pulse: a question for me, and commits to review. A finished turn folds into one line, “worked N · M tools”, with its conclusion underneath.",
    chip: "README",
    source: "Brain board README and turn view",
    ref: "boards/cerveau/README.md, turn.js; first commit jarvis 7fd2772 (26 Oct)",
  },
  "jarvis-bridge": {
    claim: "A mod in each interactive session streams the turn to the daemon over its socket, with no process launched: deltas coalesced in at most 60 ms, flushed before any question, permission or turn end. A question shows in the browser and in the terminal; the first answer wins.",
    chip: "mod",
    source: "Bridge mod README and code",
    ref: "claude/mods/bridge (hooks/logic.ts: GAP_MS = 60); jarvis 481744f",
  },
  "jarvis-board": {
    claim: "A board is a local web page over CLI data, linked to an agent session in both directions. The first one built by an agent that did not know the kit took 4 minutes, from loading the skill to a page tested in Playwright.",
    chip: "README",
    source: "Board hub README, § Measures",
    ref: "tools/board-cli/README.md; jarvis ef212b7",
  },
  "jarvis-state-file": {
    claim: "Each subject is a folder whose state file (4 KB at most, refused above by a pre-commit check) is rewritten whenever a step closes; a new session opens from that file alone.",
    chip: "README",
    source: "Subjects README of the Jarvis repository",
    ref: "claude/subjects/README.md, check-state-size.sh",
  },
  "jarvis-sdk-plan-b": {
    claim: "A headless engine on the Agent SDK was built and measured (+34 ms over the model), then kept as plan B on a branch: under it, mods blocked up to 60 s per message and a session lived in the terminal or the browser, not both. The bridge inside the real interactive session kept both.",
    chip: "report",
    source: "Report “Jarvis combines reference tools”, §3, 28 Oct 2026",
    ref: "jarvis 40ac8bf",
  },
  "jarvis-demo-data": {
    claim: "The demo serves the real brain and subject boards of Jarvis on a made-up world (four spaces, twelve subjects, ten agents, a fictional online grocery shop). Only the data is swapped; actions are inert.",
    chip: "demo",
    source: "Demo build notes and dataset (demo/serve.mjs, demo/data.mjs)",
    access: "Public demo",
  },
  "jarvis-app": {
    claim: "On 23 Nov 2026, Jarvis became a Mac app: its own terminals, the agents bar, a commit's review in the tab of the agent that wrote it, websites opened inside the app. 99 features shipped on the app in 17 days.",
    chip: "git log",
    source: "Git history of the Jarvis repository",
    method: "feat(app) commits counted from 23 Nov to 9 Dec 2026",
    ref: "first commit jarvis dad3461 (23 Nov)",
  },
  "jarvis-dream": {
    claim: "Since 24 Nov 2026, every night, an agent rereads the frictions of the day's sessions (my corrections, hook blocks, repeated errors) and proposes 3 changes at most: a rule, or a ticket when code is needed. Each records how many times its friction appeared. Seven days later, it recounts: fewer than before, the change held; otherwise it is withdrawn or rewritten. As of 15 Dec: 35 changes, 22 rejudged; 9 of the 11 rule changes brought their friction down, against 3 of the 11 tickets, which are still waiting for their code.",
    chip: "register",
    source: "Jarvis repository: the night task's instruction and the register of changes, with their starting count and their seven-day verdict",
    method: "Register lines as of 15 Dec 2026, counted by verdict and by target (rule or ticket).",
    ref: "jarvis f5492e1 (23 Nov)",
  },
  "popper-killed": {
    claim: "Popper, a mod where a reviewer model judged each step of an agent's work in a side panel, was built in 5 commits on 9 Oct 2026 from 09:53 and deleted on 10 Oct at 10:33: about 25 hours. My reasons, typed that morning: steps collapsed as soon as they needed adjusting; refusing commits broke the reviewer that did add value; the panel was mostly noise, “one more window where an LLM spills text”; and it burned my quota.",
    chip: "git log",
    source: "Git history of the Jarvis repository and my prompt of 10 Oct 2026",
    ref: "jarvis 9d57a0a … a9a6cd4",
  },
  "prodfix-rollback": {
    claim: "One agent per production service, every day, from the top error source of the last 24 hours to a triage issue. The fixes of the first night were all rolled back: they changed behaviour to silence errors. Since then the tool investigates only and never edits the product code.",
    chip: "README",
    source: "README of the prod-fix tool",
  },
};
