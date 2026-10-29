// Receipts on showing instead of writing, and temporary interfaces, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "survey-products": {
    claim: "How should an agent's turn be shown? 20 products surveyed (Claude Code, Codex, Cursor, Devin, Replit, Copilot…); the strongest open-source one read in its code at a pinned commit, 260 pinned links. Each claim tagged verified or inferred.",
    chip: "study",
    source: "Agent-turn rendering study, 28 Oct 2026",
    ref: "jarvis 4d95238",
  },
  "turns-measured": {
    claim: "On 2,498 real agent turns (30 days, 507 sessions, no model call), 60% of turn endings had an obvious visual form, a table, a choice, an order, that plain text flattened.",
    chip: "sessions study",
    source: "Extraction over my own Claude Code sessions",
  },
  "cards-not-text": {
    claim: "Agents now show instead of write: they pose a card (a table to tick, items to rank, options against criteria) and wait for my gesture, returned as JSON. The same card falls back to short text in the terminal.",
    chip: "commits",
    source: "Bridge mod and “cards instead of text” changes",
    ref: "jarvis 481744f, 824606b",
  },
  "ti-note": {
    claim: "The working note behind the idea: an interface with a limited scope, useful while one book is being written; the target flow is ask, the agent adapts, try, keep or undo. Stated in the note itself as a design direction, not an implemented feature.",
    chip: "note",
    source: "Note “Interfaces temporaires et évolutives par dialogue”, 17 Oct 2026",
  },
  "ti-board": {
    claim: "A decision board (local SQLite sources, decision buttons, an apply job with confirmation) built by an agent that had never seen the kit, in 2 min 14 s of agent work, about 4 minutes end to end, timed from the session transcript.",
    chip: "README",
    source: "Board tool README, section “Mesures”, 27 Sep 2026",
    ref: "jarvis 715c0fa (timing corrected from 4 min to 2 min 14 s)",
  },
  "turns-volume": {
    claim: "In 30 days my agents wrote me about 3.5 million characters of turn endings: roughly 65 pages of 2,000 characters per working day.",
    chip: "sessions study",
    source: "Extraction over my own Claude Code sessions, 28 Sep – 28 Oct 2026 (2,438 turn endings, 23 working days)",
    method: "One script over the session transcripts, no model call",
  },
  "turns-decisions": {
    claim: "469 turn endings (19.2%) closed on a decision written as text; the native question tool appeared in 244 turns (9.8%). Of the 1,454 options it offered, 26 had a preview, all plain text.",
    chip: "sessions study",
    source: "Same extraction, section on the question tool",
  },
  "turns-complaints": {
    claim: "My prompts complaining about text or noise rose from 1.9% to 4.3% between the first and the fourth week of October 2026; requests for a visual rose from 1.7% to 5.4%. The same study records the opposite failure: an answer so terse it referred to tickets that no longer existed.",
    chip: "sessions study",
    source: "Same extraction, user signals section (keyword counts over 2,498 prompts)",
  },
  "market-fold": {
    claim: "By October 2026, folding a finished agent turn into one line is mainstream: Cursor “Worked for Ns”, Amp “Ran 5 commands, read 2 files…”, Replit, Devin, VS Code Copilot, Claude Code's grouped “Read 3 files”.",
    chip: "market scan",
    source: "Agent-turn rendering study, market scan of 20 products, each claim tagged verified or inferred",
    ref: "jarvis 4d95238",
  },
  "cards-catalog": {
    claim: "A catalog of 25 agent-to-human representations, each with its sources, reduced to a fixed set: 7 cards that collect an answer (question, mockups, graph, table, matrix, rank, form) and 8 read-only ones (delivery, metrics, timeline, flow, before/after, tree, bars, table). Raw HTML only for mockups, in a sandboxed frame with no script.",
    chip: "catalog",
    source: "Representation catalog (28 Oct 2026) and the cockpit's cards module",
    ref: "jarvis 824606b",
  },
  "anthropic-autonomy": {
    claim: "The most common reason Claude Code stops by itself is “to present the user with a choice between proposed approaches”: 35% of its pauses.",
    chip: "Anthropic",
    source: "Anthropic, “Measuring AI agent autonomy in practice”, 18 Feb 2026, table 1",
  },
  "genui-speed": {
    claim: "Generated interfaces are “overwhelmingly preferred by humans over the standard LLM markdown output”, in a comparison made “when ignoring generation speed”.",
    chip: "arXiv",
    source: "“Generative UI: LLMs are Effective UI Generators”, arXiv 2604.09577, abstract",
  },
  "convention-adoption": {
    claim: "Share of options offered by my agents in the shape “subtitle · cost · gain”: 1%, 0%, 0% in the first three weeks of October 2026, then 72% the week the rule entered my shared instructions (22–28 Oct).",
    chip: "sessions study",
    source: "Same extraction, question-tool section (options with three or more segments)",
  },
};
