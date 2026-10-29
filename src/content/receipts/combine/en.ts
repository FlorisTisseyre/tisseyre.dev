// Receipts on combining the best of the leaders, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "combine-gunpowder": {
    claim: "16 Oct 2026, before going further: “I'm going to bed thinking we've just reinvented gunpowder. Can you do a full survey of what exists?”",
    chip: "session",
    source: "My Claude Code session of 16 Oct 2026 (translated from French)",
    ref: "session 429e8569",
    access: "Private · on request",
  },
  "combine-corrections": {
    claim: "The verifier's three corrections, each carried into the design: JetBrains' Split Mode recommends splitting plugins without imposing it; cmux has a replayable event stream but stays a GPL source and surface, not the bus; an App Intent reaches Spotlight and Siri only once promoted to an App Shortcut.",
    chip: "design doc",
    source: "Design document “Jarvis: an IDE above agents”, §2, 22 Oct 2026",
    ref: "jarvis d7ef364",
  },
  "combine-pinned": {
    claim: "About twenty open-source cockpits and agent runtimes read in their source, shallow-cloned and read-only, each claim linked to a file and line range at a pinned commit (Orca 74937b5, OpenCode 35a4a68, Codex 1cc3cf8, Happy ee5ccff, nimbalyst 031a6e6). Licence and activity recorded: one project with no code pushed for a year, another sunsetting.",
    chip: "studies",
    source: "Source studies behind the report “Jarvis combines reference tools” (orca.md, servers.md, guis.md, acp.md), 28 Oct 2026",
    ref: "jarvis 40ac8bf",
  },
  "combine-docs-vs-code": {
    claim: "At the commit studied (74937b5), Orca's documentation describes per-line AI/human attribution in the diff gutter; its source has no implementation of it. Treated as roadmap, not as a feature to copy.",
    chip: "study",
    source: "Orca source study, § review and trust, 28 Oct 2026",
    ref: "jarvis 40ac8bf (reports/jarvis-combine/etudes/orca.md)",
  },
  "combine-orca-trial": {
    claim: "Orca tried for real on my own work: set up in one night (22 Oct 2026, 01:11 to 02:16), planned for a week, dropped on 26 Oct. Orca runs one repository per task with a branch and a PR; my subjects span several repositories, trunk-based.",
    chip: "git log",
    source: "Git history and state file of the Jarvis repository",
    ref: "jarvis 2c5f9a6 … 35af0f7 (setup), 6a1a9c5 (drop)",
  },
  "combine-multirepo-gap": {
    claim: "Multi-repository tasks are a gap of the whole sector, not of Orca alone: a maintainer calls it “the honest gap”; Conductor, Vibe Kanban, Cursor 3.2, Copilot coding agent, Jules and the Codex app each stop short. Orca's users call it “already strong at one repo, many agents”.",
    chip: "study",
    source: "Study “Orca and multi-repo work”, with links to public issues",
    ref: "jarvis d7ef364",
    access: "Public issues; study on request",
  },
  "combine-taken": {
    claim: "What Jarvis took, each with its source: 60 ms delta coalescing and text flushed before any approval (Orca); a numbered event log, snapshot then tail, and first-answer-wins questions (OpenCode, Codex app-server); fold the turn once concluded (Happy); bracketed paste then a separate Enter (Orca, nimbalyst); git freshness from HEAD, refs and file stamps (Orca); rewrite then guard (Claude Code mods, Kubernetes admission).",
    chip: "report",
    source: "Report “Jarvis combines reference tools” §2–3, and the code that applies it",
    ref: "jarvis 40ac8bf (report), 481744f (bridge), d8d3ca9 (review cache)",
  },
  "combine-fold-measured": {
    claim: "In 25 of 2,498 real turns, the real answer sat in an intermediate message while the final text was under 300 characters. So the brain folds the chatter but keeps any long or structured intermediate message visible.",
    chip: "sessions study",
    source: "Agent-turn rendering study (sessions.md §0) and the brain's turn view",
    ref: "jarvis 4d95238; boards/cerveau/turn.js",
  },
  "combine-refused": {
    claim: "The design lists what to avoid and why: a UI described as JSON (against the requirement of typed React components), iframes everywhere (reloaded on every move), libraries abandoned or too heavy; cmux reached only through its socket and CLI (GPL), never forked; a three-week-old protocol taken as a model, not a dependency.",
    chip: "design doc",
    source: "Design document “Jarvis: an IDE above agents”, §5, 22 Oct 2026",
    ref: "jarvis d7ef364",
  },
};
