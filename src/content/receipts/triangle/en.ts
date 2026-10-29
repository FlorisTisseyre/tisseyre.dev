// Receipts on the idea triangle (literature, market, 2026 possible), in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site. Paris time.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "triangle-origin": {
    claim: "“literature vs the current market vs what we could do in 2026 with AI. A nice triangle we could draw.” Written to an agent on 29 Oct 2026, while asking for an essay on how ideas are born.",
    chip: "prompt",
    source: "History of my Claude Code prompts (personal account), 29 Oct 2026, 09:37 (translated from French)",
    method: "Sentence found as typed in the history.",
    access: "Private history · on request",
  },
  "triangle-ten-minutes": {
    claim: "9 min 53 s between the idea typed and the report committed. Idea typed at 09:03:53; the agent starts two sub-agents at 09:05:20 (market) and 09:05:31 (research); they return at 09:08:43 (202 s, 59 tool calls) and 09:09:19 (228 s, 73 tool calls); report committed at 09:13:46.",
    chip: "transcript + git log",
    source: "Transcript of the Claude Code session (timestamp of every entry; duration and tool calls of each sub-agent) and the Jarvis repository's git log",
    method: "Timestamps read from the transcript on 29 Oct 2026 by a script, no model call.",
    ref: "jarvis 133f5b0",
  },
  "triangle-mockup": {
    claim: "At 08:51 I ask another agent to rework the launch form: “The form before launching an agent is fine, but it's a worse Linear when it should be a better one.” At 08:55 I pick “HTML mockup”; at 09:02:43 the mockup is open: three clickable steps (Rough out · Confront · Ready), the form on the left, the agent on the right. Full path checked in Playwright (step 2, two cards, two validations, “Launch” lights up). The agent's answers in it are written by hand.",
    chip: "mockup",
    source: "Transcript of the session; the HTML mockup in the Jarvis repository",
    method: "Timestamps read from the transcript; Playwright check described in the session (clicks, then the Launch button's state read back). The mockup is built on a real work ticket: no public screenshot.",
    ref: "reports/fiche-raffinage/ (not committed as of 29 Oct 2026)",
  },
  "triangle-peers": {
    claim: "At 09:07–09:08, five messages between the idea's agent and the mockup's agent, through the peers tool (agents working in the same repository). The mockup's vocabulary (form, fields, Rough out · Confront · Ready, states empty · proposed · in debate · validated) is taken as is and framed by Seed and Compost; one correction: “To decide” is a single field holding a list of questions, so the gauge counts open questions.",
    chip: "peers",
    source: "Transcripts of both sessions (3 messages sent one way, 2 the other)",
    access: "Private transcripts · on request",
  },
  "triangle-zeigarnik": {
    claim: "The report's first draft (09:08:40) read: “An idea not written down is an open loop: it keeps coming back until it is dealt with (Zeigarnik effect).” The research agent hands in its work at 09:09:19: a 2025 meta-analysis, “Don't lean on ‘Zeigarnik’”. Report rewritten at 09:10:41: the support becomes Masicampo and Baumeister (2011), and the committed version says not to rely on Zeigarnik.",
    chip: "transcript",
    source: "Transcript of the session (two writes of the report, at 09:08:40 and 09:10:41, and the sub-agent's report); the “ideas that ripen” report in the Jarvis repository, section on why it lowers mental load",
    ref: "jarvis 133f5b0",
  },
  "market-plan-first": {
    claim: "The leading tools plan before acting, within one session. Kiro: requirements, then design, then tasks, with a review at each phase. Spec Kit: specify, plan, tasks, implement. Claude Code: in plan mode, the agent explores the code and asks its multiple-choice questions (AskUserQuestion) before proposing a plan. Codex: a Plan mode in its CLI.",
    chip: "docs",
    source: "Kiro documentation, “Specs”; README of github/spec-kit; Claude Agent SDK documentation, “Handle approvals and user input”; Codex changelog (CLI 0.165.0, 27 Oct 2026, which mentions Plan mode)",
  },
  "market-devin-linear": {
    claim: "Assigned to a Linear issue, Devin comments on it within minutes with a summary of the code, an implementation plan, “any edge cases or questions that need your attention” and 🔴/🟠/🟢 confidence estimates; you keep refining the plan in Linear, then a link drafts the PR in a Devin session.",
    chip: "Linear",
    source: "Linear's Devin integration page",
  },
  "triangle-market-scan": {
    claim: "Market scan as of 29 Oct 2026 by a sub-agent (web search, primary sources and inferences marked). Kiro, Spec Kit, Claude Code, Cursor, Codex, Devin and Windsurf all do “plan, validate, go” in a single session; “Slow refinement over days: none found”. No product found incubates a specific idea between two conversations, or shows a maturity built up over several sessions. Limits written down: US-only web search, mostly secondary sources, “Absence of evidence is not proof”.",
    chip: "market scan",
    source: "The market sub-agent's report (transcript, 09:08); summary in the “ideas that ripen” report in the Jarvis repository, sections on the state of the art and on what nobody does",
    ref: "jarvis 133f5b0",
  },
  "grill-brick": {
    claim: "29 Oct 2026, 09:03: “In the end, Matt Pocock's grilling is an interesting inverted-interview part, but it's only one brick in refining an idea.” The skill that came out of it, for ripening an idea over several days, reuses its decision tree as one of its steps.",
    chip: "prompt",
    source: "First message of the session of 29 Oct 2026 (translated from French); the ripen skill in the Jarvis repository (“Inverted interview: the decision tree of the grilling skill”)",
    method: "Verbatim quote, spelling corrected.",
    ref: "jarvis 8f4a68f (the skill, 29 Oct 2026, 09:55)",
  },
  "triangle-frame": {
    claim: "The frame committed on 29 Oct 2026 makes “Ready” a counting rule, not the model's opinion: the 4 required fields (Problem, Expected, Where, Done when) validated by me, and no “To decide” question left, shown as “3/4 · 2 to decide” on the idea's line. On Launch, execution restarts from a fresh context fed by the form. While refining, a mod refuses Edit and Write outside the form.",
    chip: "report",
    source: "The “ideas that ripen” report in the Jarvis repository, sections on what the research imposes on the design and on skill versus interface",
    ref: "jarvis 133f5b0",
  },
  "triangle-guard": {
    claim: "The ripen-guard mod, committed on 29 Oct 2026 at 09:58: while a session ripens an idea with the ripen skill, Edit, Write and NotebookEdit can only reach the ticket and its form; execution starts in a fresh session with Launch, and /ripen-off lifts the guard if I insist. Its README gives the reason: on underspecified instructions, Claude Code, Codex and OpenCode cross an action boundary in 56 to 68% of runs.",
    chip: "mod",
    source: "README and tests of the ripen-guard mod, Jarvis repository",
    ref: "jarvis 1822223",
  },
  "triangle-name": {
    claim: "To three names proposed for the concept (“Ideas that ripen”, “Late commitment”, “Idea partner”), I answer on 29 Oct 2026 at 09:19: “You'll have to think a bit harder and find a name that's punchier, more memorable and easier to sell. If I were a recruiter, I'd dismiss this concept on the name alone.” In the same answer: “Skill first” and, at launch, “Fresh context, same agent”.",
    chip: "answer",
    source: "Transcript of the session, my answer to the 09:19 questionnaire (translated from French)",
    access: "Private transcript · on request",
  },
  "triangle-research-gaps": {
    claim: "The research agent (29 Oct 2026, 73 tool calls, checking at the level of abstracts and metadata, no full text) concludes: “Multi-day refinement with one persistent agent: I found nothing”; “Your mental-load thesis itself: no direct test against writing a spec first or prompting immediately”.",
    chip: "research scan",
    source: "The research sub-agent's report (transcript, 09:09), section Open research gaps; summary in the “ideas that ripen” report in the Jarvis repository, section on what nobody does",
    ref: "jarvis 133f5b0",
  },
};
