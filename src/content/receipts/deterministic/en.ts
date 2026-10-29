// Receipts on deterministic first, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "det-formula": {
    claim: "“Why burn tokens when a predictable script will do?” Written to an agent on 11 Jun 2026; on 21 Oct the upkeep runner was specified the same way: a cron and scripts decide, without a model call, whether to wake an agent.",
    chip: "prompt log",
    source: "My Claude Code prompt history",
    access: "Private history · on request",
  },
  "det-ktlo-cycle": {
    claim: "Each upkeep task has a check script that prints one line per fact and nothing when all is well. The fingerprint is the sorted lines: empty means ok and forgets what was handled, the same as last time wakes nothing, new wakes the agent. A broken check marks the task blind; silence never means ok. Four levels: observe (no agent, facts to my radar), propose (investigate, no edit), fix (commit locally, judged by the review tool), act (no agent, one action script per new fact, some verbs wait for my click). Agents never push or merge: they hand back actions that a script runs with its own checks. Default budget: $10 per task.",
    chip: "README",
    source: "README of the upkeep runner",
    ref: "first commit jarvis 8b37cbb (21 Oct)",
  },
  "det-ktlo-sessions": {
    claim: "Over the same week (21–28 Oct 2026, 2,686 checks), agents ran in 20 distinct sessions.",
    chip: "run log",
    source: "Run log of the upkeep runner (runs.jsonl)",
    method: "Distinct session ids among the 2,686 check records",
  },
  "det-adapters-range": {
    claim: "Savings scale with how chatty the tool is: Gradle tests of a terse Kotlin backend went from 4,306 to 1,768 tokens (−59%), a chatty one from 138,264 to 4,571 (−97%). Vitest: a 30-test cascade from one root cause from 7,018 to 584 tokens (−92%), a passing file from 113 to 17 (−85%). Exact counts from the token-counting API.",
    chip: "README",
    source: "READMEs of the Gradle and Vitest compact-output tools (measured tables)",
  },
  "det-maps": {
    claim: "Static maps for agents, no model call: a backend's request-flow map in about 3k tokens instead of about 89k to read the sources (~29×), 5k instead of 252k on a Java-heavy module (~50×). A file's signatures alone: about 3× fewer characters on a concise package.",
    chip: "README",
    source: "READMEs of the flow-map and symbol-map tools",
  },
  "det-quota": {
    claim: "On 6 Oct 2026, testing a prompt case by case, 335 Haiku runs launched 8 at a time took the 5-hour subscription window from 62% to 100% in 9 minutes, and the extra-usage allowance with it: each headless run loads the whole configuration. The same day, a mod started blocking such fan-outs and pausing sessions at 90%.",
    chip: "rule + commits",
    source: "Rules file of the Jarvis repository (section Mods); quota mod",
    ref: "jarvis 6932558, 16b8e06, dcabc3d (6 Oct)",
  },
};
