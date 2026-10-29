// Receipts on how a discovery becomes a reflex, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site. Paris time.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "intake-routine": {
    claim: "“What's the best out there today? I can't be the only one in this situation.” Typed on 18 Oct 2026 about handing work from one agent to the next. On 29 Oct, the same reflex, spelled out: “As usual, […] look for the market's state of the art in October 2026 and for research work, to anchor the approach on the best that exists, or better still, on what nobody does yet.”",
    chip: "prompts",
    source: "History of my Claude Code prompts, 18 Oct 2026 (12:24) and 29 Oct 2026 (09:03) (translated from French)",
    method: "Prompts read verbatim.",
    access: "Private history · on request",
  },
  "intake-rtk-adopt": {
    claim: "On 14 Jun 2026 at 23:00 I asked sub-agents to install RTK for both my agent CLIs; at 23:16 I typed “commit”. Setup checked that night: rtk verify passing 145 of its 145 filter tests.",
    chip: "prompts",
    source: "History of my prompts of 14 Jun 2026; README of the rtk tool in the Jarvis repository, section on the checks made at setup",
  },
  "intake-grill-adopt": {
    claim: "On 12 Oct 2026 at 16:24, splitting a feature at work, I asked for Matt Pocock's grill-me skill by name. The agent fetched it from his repository and installed it within the minute; by 22:20 it had asked me 23 numbered questions, each with its recommended answer, and I had answered them in short lines (“Q10. yes”).",
    chip: "session",
    source: "History of my prompts and transcript of the session of 12 Oct 2026; date of the installed skill's file (16:25)",
    method: "Prompts listed from the transcript, recommendations counted.",
    access: "Private transcript · on request",
  },
  "ext-amp-handoff": {
    claim: "Amp removed compaction from its agent and replaced it with Handoff: you give the goal of the next thread; Amp drafts a starting prompt and the list of files that matter. “We have removed compaction from Amp and replaced it with something that we think works a lot better: Handoff.”",
    chip: "Amp",
    source: "Amp, “Handoff”, 23 Oct 2025",
  },
  "intake-handoff": {
    claim: "Question at 12:24 on 18 Oct 2026; the handoff mod committed at 13:14; my first real try at 13:28: “very rough”, written up in eight points. On 25 Oct the /handoff command was dropped: the end of a session now rewrites the subject's state file.",
    chip: "git log",
    source: "History of my prompts of 18 Oct 2026; the Jarvis repository's git log",
    ref: "jarvis 75da17f (18 Oct, 13:14), fb21b8e (25 Oct)",
  },
  "intake-evidence-first": {
    claim: "On 18 Jun 2026 an agent suggested ast-grep to cut what my agents read. My answer: “before we go there, find me serious articles or scientific publications showing a real impact on token consumption.” A deep-research run followed the same evening.",
    chip: "prompts",
    source: "History of my prompts of 18 Jun 2026 (20:48, then 21:05) (translated from French)",
    access: "Private history · on request",
  },
  "ext-token-research": {
    claim: "The research ruled out prompt compression (LLMLingua and its successors rely on a small local model that scores each token, a piece my agent setup did not have) and kept a code map built tool-side, without a model: the idea behind Aider's repo map.",
    chip: "README",
    source: "README of the smap tool in the Jarvis repository; public: Aider's repo map, LLMLingua (Microsoft, EMNLP 2023, “a compact, well-trained language model”)",
  },
  "intake-pup-idea": {
    claim: "14 Jun 2026, 21:18: “like Datadog's pup, detect Claude Code's environment variable to switch the output when an agent runs it”. 21:53: “I'd rather have exactly the same output as the sub-agent”, so I can see the noise, or the missing information, that the agent sees.",
    chip: "prompts",
    source: "History of my prompts of 14 Jun 2026 (translated from French); README of the compact Gradle output in the Jarvis repository (“Same output for me and for coding-agent CLIs”); pup's README (agents detected by their environment variables)",
    method: "The 21:18 prompt summarised; the 21:53 one verbatim.",
  },
  "intake-video-rule": {
    claim: "15 Jun 2026, 12:09: I gave an agent a YouTube video of Claude tips (Austin Marchese) to see what to take from it; 12:13: keep two of its ideas, plus a sentence so it switches to interviewing me as soon as a task starts. A rule in that sense is still in my instructions: for an ambiguous task, interview before coding.",
    chip: "prompts",
    source: "History of my prompts of 15 Jun 2026; my instructions, versioned since 25 Sep 2026",
    method: "The exact tips are no longer readable (transcript purged): the link from the video to the current rule is a lineage, not an identical text.",
    access: "Private history · on request",
  },
  "intake-grill-gate": {
    claim: "In my definition of a ticket an agent can take on alone, a mention of “grill” means it is not ready: something is still to be decided.",
    chip: "rule",
    source: "Prompt of 28 Oct 2026 and the “agent-ready” list in my working notes",
    access: "Private notes · on request",
  },
  "intake-retro-routing": {
    claim: "My retro skill routes each lesson to a durable place: mechanical check, hook, skill, repository doc, memory. Its rule: “Doc is the weakest support: when a lesson fits both a mechanical check and a doc, propose the check and write the doc line as the fallback.”",
    chip: "SKILL.md",
    source: "The retro skill in the Jarvis repository, sections Route and Gotchas",
  },
  "intake-form-scripts": {
    claim: "18 Jun 2026: “Actually, I don't want skills any more, but you can install scripts and reference them in the reading-and-search section of my personal CLAUDE.md (keep it minimal).”",
    chip: "prompt",
    source: "History of my prompts of 18 Jun 2026, 22:44 (translated from French)",
    method: "Verbatim, spelling corrected.",
    access: "Private history · on request",
  },
  "intake-rtk-form": {
    claim: "28 Oct 2026, 19:08: RTK's command rewrite moved from a settings hook (three programs per command, about 0.25 s each under the laptop's security agent) into my guard mod: one program per command.",
    chip: "commit",
    source: "Commit in the Jarvis repository; README of the rtk tool, section on the claude CLI integration",
    ref: "jarvis a0b83e6",
  },
  "intake-rtk-gain": {
    claim: "RTK's own counter: 80,950 commands, 738.5M tokens saved (84.2%). It's an estimate: it counts a token as four bytes, and 670M of the savings come from file search (grep) alone. I read it as an order of magnitude.",
    chip: "rtk gain",
    source: "rtk gain run on 29 Oct 2026; RTK's public README (tokens estimated as bytes ÷ 4)",
    method: "The tool's own counter, not recounted.",
  },
  "intake-rtk-gotcha": {
    claim: "On two one-line files of a few kB, the diff rewritten by RTK printed “Files are identical” while cmp found a difference at byte 474. The rule next to the tool: never conclude “no difference” from it; use cmp or a raw diff.",
    chip: "README",
    source: "README of the rtk tool in the Jarvis repository, section Caveats",
    ref: "jarvis 3743934 (7 Oct 2026 at the latest)",
  },
  "intake-grill-usage": {
    claim: "Before 12 Oct 2026, none of my prompts mentioned grilling. From 12 to 29 Oct, 11 sessions call it or refer to it, across 7 working folders, at work and on personal projects.",
    chip: "prompts",
    source: "History of my prompts, work and personal accounts",
    method: "A regular expression over the typed text, deduplicated by session; before 12 Oct, 2 matches set aside by hand (a “3x3 grid”, and the French verb used figuratively); after, 11 prompts in 11 sessions, 7 folders.",
    access: "Private history · on request",
  },
  "intake-counter-miss": {
    claim: "On 27 Oct 2026, reading the new usage counter, the agent proposed deleting grill-me with the dead skills: zero calls. I answered that I thought I used it. My prompt history shows at least three explicit calls before that day: /grill on 13 Oct, /grilling on 16 Oct, “Grille moi” on 22 Oct.",
    chip: "session",
    source: "Transcript of the session of 27 Oct 2026; history of my prompts; the usage counter in the Jarvis repository",
    method: "The cause of the miss is not established; the essay doesn't put one forward.",
    ref: "jarvis 5e9e52a (the counter, 27 Oct, 08:39)",
  },
  "popper-origin": {
    claim: "Popper was named after the philosopher of falsification; I wanted its pane to read “Popper the Refuter”.",
    chip: "prompt",
    source: "History of my prompts of 9 Oct 2026, 11:15",
    access: "Private history · on request",
  },
  "popper-plan-mode": {
    claim: "Among my reasons for deleting it, typed on 10 Oct 2026: many tasks did not need it at all, and it trod on the toes of Claude Code's own plan mode; I wondered whether to go back to “plan”, then “execute”.",
    chip: "prompt",
    source: "History of my prompts of 10 Oct 2026, 10:32",
    access: "Private history · on request",
  },
  "intake-cleanup": {
    claim: "27 Oct 2026: “I hadn't realised how many mods, tools and skills there were.” The usage counter was committed at 08:39; at 10:19 two commits took my skills from 20 to 15 (two deleted, three folded into their tool's README) and my mods from 13 to 11.",
    chip: "git log",
    source: "History of my prompts of 27 Oct 2026 (translated from French); the Jarvis repository's git log",
    method: "Folders counted before and after with git ls-tree; entries of the mods marketplace before and after.",
    ref: "jarvis 5e9e52a, 18c1ed8, 4803781",
  },
  "intake-orca-residue": {
    claim: "Two days after I dropped Orca, its 13 hooks were still installed on each of my four accounts, logged in a clean-up ticket.",
    chip: "ticket",
    source: "Tools clean-up ticket in the Jarvis repository, created on 28 Oct 2026",
  },
  "ext-egm": {
    claim: "EGM, open-source design skills published by Google: “Design with an elephant. Review with a goldfish.” The elephant drafts with the full context; the goldfish reviewers see only the document.",
    chip: "GitHub",
    source: "The google/elephant-goldfish-model repository, README read on 29 Oct 2026",
  },
  "intake-egm-trial": {
    claim: "Installed on 27 Oct 2026 after a video, tried on a real workstream the same day; the verdict, keep EGM or grilling, waits in a ticket.",
    chip: "ticket",
    source: "Transcript of the session of 27 Oct 2026; tools clean-up ticket in the Jarvis repository",
    method: "Checked on 29 Oct 2026: no verdict yet.",
  },
  "intake-vps-deferred": {
    claim: "29 Oct 2026: I saw people rent a server to reach their agents day and night. Written decision: not now; when one of my agents really has to run around the clock.",
    chip: "state file",
    source: "History of my prompts of 29 Oct 2026; the state file of a personal subject",
    access: "Private history · on request",
  },
};
