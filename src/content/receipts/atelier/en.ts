// Receipts on the writing studio, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "atelier-usage": {
    claim: "In 11 days (18–28 Oct 2026), 191 messages from the author became 1,250 versions of the manuscript, each one a commit on the book's repository. Only 2 sessions were typed by hand.",
    chip: "git log",
    source: "Git history of the book repository (git log --author)",
    method: "1,250 commits authored by the studio; 1,223 carry one of 191 distinct author messages (Message: trailer). The other 27: 2 hand-typed sessions, 3 reverts, imports",
  },
  "atelier-build": {
    claim: "The studio itself: 86 commits, about 14,000 lines of TypeScript and 32 test files, 18–28 Oct 2026. Undo is a git revert.",
    chip: "git log",
    source: "Git history of the studio repository",
    ref: "HEAD 962d337",
  },
  "atelier-brief": {
    claim: "The author was already revising her novel by talking to ChatGPT, with two gaps written in the brief: the chat regenerated the whole book at each exchange, and she could not see what had changed.",
    chip: "brief",
    source: "Studio repository, BRIEF.md",
    ref: "brief recentred on the conversation, 18 Oct 2026 (4890e2a)",
  },
  "atelier-pivot": {
    claim: "First guess, 18 Oct 2026: a classic proofreading tool (database, scene cards, structured review passes). The same day the brief was rewritten around the conversation: she does not type her text, she discusses it and lets the AI rewrite.",
    chip: "commits",
    source: "v0.3 commits (28afd59 … f82f142) and the rewritten brief (4890e2a), both 18 Oct 2026",
  },
  "atelier-engine": {
    claim: "19 Oct 2026: the ChatGPT Plus quota ran out right after the first real rewrite. The agent moved to Claude through the Agent SDK on a subscription: no API key, file tools only (no shell, no web), writes limited to the book.",
    chip: "commit",
    source: "Studio repository, BRIEF.md and the engine commit",
    ref: "e78ad1c (19 Oct 2026)",
  },
  "atelier-v1-archived": {
    claim: "The first version lived four days: code, database and source PDF archived on 22 Oct 2026. Only the v2 studio remains.",
    chip: "archive",
    source: "Archive v1-2026-10-22.tar.gz",
  },
  "atelier-peak": {
    claim: "568 versions of the manuscript in a single day (21 Oct 2026), each one a commit on the book's repository.",
    chip: "git log",
    source: "Git history of the book repository, commits by the studio counted per day",
  },
  "atelier-log": {
    claim: "Each feature answers something seen in a session: Claude engine after the quota (e78ad1c), character and plot pages (62ad0f4), compaction above 300k tokens (d0e352b), two volumes with volume I locked (d246669), same pages on screen and in the PDF (01fd6f7), a change placed by position (99733cc), a draft kept when the laptop sleeps (962d337).",
    chip: "commits",
    source: "Git history of the studio repository, 18–28 Oct 2026",
  },
  "atelier-pdf": {
    claim: "Importing the “corrected” PDF read hidden text: the pages had been recomposed from cut strips. Lesson kept: imported data is checked against the rendering, not against a second text extraction.",
    chip: "note",
    source: "Note “Interfaces temporaires et évolutives par dialogue”, state of 18 Oct 2026",
  },
  "atelier-mechanics": {
    claim: "Nothing enters the book without her: each group of rewritten paragraphs becomes a change to accept, refuse or retouch, and an accepted change becomes a commit titled with her message. The book's memory (summaries, character sheets, plot) is written by the agent and checked by code: quotes must be exact, presence is computed from scene markers without AI, a note older than the last edit of its chapter is flagged “to review”. Volume I is locked; pages on screen match the PDF.",
    chip: "src/lib",
    source: "Studio repository: BRIEF.md, src/lib/proposals.ts, write.ts, book/lock.ts, univers/read.ts and their tests; scripts univers:verifier and wysiwyg:verifier",
  },
};
