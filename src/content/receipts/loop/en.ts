// Receipts on supervised continuous improvement (tanpi, reconciliation, the studio, Jarvis, my dictation), in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site. Paris time. Nothing of the book's text, no customer names.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "loop-self-learning": {
    claim: "“Our system has to be self-learning”, written to an agent on 8 Oct 2026, about my agent tooling.",
    chip: "prompt",
    source: "History of my Claude Code prompts, Jarvis repository project, 8 Oct 2026, 20:06 (translated from French)",
    method: "Sentence found as typed in the history on 29 Oct 2026.",
    access: "Private history · on request",
  },
  "ref-pdsa": {
    claim: "The improvement cycle comes from Shewhart (1939); Deming introduced it in Japan in 1950 and, up to 1993, called it the “Shewhart cycle for learning and improvement” (PDSA). The Study step compares the observed data with the prediction: that's the step that produces learning.",
    chip: "PDSA",
    source: "R. D. Moen and C. L. Norman, “Circling Back”, Quality Progress, Nov 2010, p. 23",
    method: "The article's PDF read on 29 Oct 2026.",
  },
  "ref-evals": {
    claim: "For a model-based product, fast tests are rerun “every time your code changes”, and the set is updated “based on new failures we observe in the data”.",
    chip: "Husain 2024",
    source: "Hamel Husain, “Your AI Product Needs Evals”, 29 Mar 2024",
  },
  "tanpi-flag-circuit": {
    claim: "Until 20 Sep 2026, every student report came in with the same fixed text. The circuit was rebuilt that day (10 commits, 15:22 to 16:46): five categories written in the student's language (“I was right and it marked me wrong”), the screen they had in front of them, a screenshot. Each report takes 20 confidence points off the exercise; below 50, it goes to review. Once handled, the answer shows on the student's home page until they click “Seen”; that evening, a handled doubt stopped penalising the exercise.",
    chip: "code",
    source: "tanpi repository: report categories, confidence computation (−20 per doubt, threshold 50), the student's home page (“Your report”)",
    ref: "tanpi ddab886 … 0464da7 (20 Sep, 15:22–16:46), de908fd (20:49)",
  },
  "tanpi-flag-day": {
    claim: "On 20 Sep 2026, two reports (grader feedback shown with escape characters, a formula shown as raw code) were fixed at 17:13, each with a test that replays its symptom. After the day's four fixes, the grader's calibration was replayed on its 80 scripts: 61 exact, 19 one notch off, 0 two notches off, 8 under-marked and 11 over-marked, as before. “A prompt tweak that shifts the judgement without anyone knowing is exactly what this measurement exists to catch.”",
    chip: "calibration",
    source: "tanpi repository: the two fixes and their tests; the grader's doc, section on the 20 September 2026 measurement (translated from French)",
    method: "Expected × obtained matrix from the doc; the calibration remains an agreement between two AI judgements, a limit written in the doc.",
    ref: "tanpi 7fa6298, fbfee06 (17:13), 9837f62 (22:33)",
  },
  "tanpi-gen-harness": {
    claim: "The harness measuring the exercise-generation prompt took style errors from 19 to 2 (19, then 3, 4 and 2; schema errors 0, 3, 0, 0). An instruction added for a one-off incident (JSON escaping) made one correction in four unreadable; it was removed.",
    chip: "harness",
    source: "tanpi repository, prompts doc, sections on what the first measurement showed and on an instruction that made things worse",
    ref: "tanpi 8497844 (19 Sep 2026), 62d8723, 8fd14b7",
  },
  "tanpi-review-rules": {
    claim: "The teacher reviewed 40 generated exercises: 24 commented, 19 edited. Five minutes after the review tool's commit, a style guide was drawn from them, then rules checked by a script. In the next round, on 20 exercises prefilled by those rules: a single comment.",
    chip: "review",
    source: "tanpi repository: the two review rounds (JSON), the examples (“The comments are the teacher's”), the style script",
    method: "Counts over the JSON: non-empty comment; edited text different from the original.",
    ref: "tanpi cb2a911 (13 Sep, 23:39), bcfbcad (23:44), b92641f, 4d109fa",
  },
  "recon-replay": {
    claim: "On every change, all the frozen days and the whole non-regression set are replayed; the non-regression script fails as soon as a single line differs from what's expected. Cases to dig into come from three sources: human reports, the daily replay sorted by worst score, and an analysis written by an agent for each scope of the day.",
    chip: "scripts",
    source: "Work repository (2026): non-regression script, comparisons from 9 replays between 17 and 24 April, analysis procedure, 96 analyses written by an agent",
    access: "Private work repository",
  },
  "recon-cases": {
    claim: "Two case sets: 12 complete real days frozen locally, and a non-regression set of 21 operations, each with its expected result and the reason why, revised 20 times. A script extracts an operation from a day and adds it to the set (2 April 2026).",
    chip: "case set",
    source: "Work repository: manifest of the 12 cases, expected-results file (21 lines, 20 commits), extraction script, version history (v0.3.0: “a real shift toward an improvement loop driven by real-world cases”)",
    method: "wc -l, git log on each file, git log --diff-filter=A.",
    access: "Private work repository",
  },
  "recon-ab": {
    claim: "On 7 April at 18:17, a real case enters the set, failing; at 18:21, a fix (a guard). On 8 April at 10:56, a second real case, from another day, shows the guard is too broad: it blocked 6 legitimate matches. At 11:30, the guard is tightened: it protects the first case and unblocks the second; at 11:37, the expected results are updated.",
    chip: "commits",
    source: "Five commits in the work repository, including the fix's body: “This was too broad… preserves the original protection for cases like C01… Fixes case C06”",
    access: "Private work repository",
  },
  "recon-moving-day": {
    claim: "The reference day was read back from the live system, so its scope kept moving: the report for the same day covered 16, then 19, 23 and 27 scopes depending on the commit (9 to 24 April). Only the frozen cases gave an honest before/after.",
    chip: "git show",
    source: "The reference day's report at four commits of the work repository",
    method: "git show of the report at each commit, then the length of the list of scopes.",
    access: "Private work repository",
  },
  "recon-cadence": {
    claim: "47 tagged versions between 30 March and 24 April 2026 (v0.1.0 → v0.25.1).",
    chip: "git tag",
    source: "Git tags of the work repository",
    method: "git tag -l 'v0.*' --sort=creatordate.",
    access: "Private work repository",
  },
  "recon-live": {
    claim: "AI Reconciliation “finds the root cause of every gap between sunday payments and the POS”. “Launched in April on selected venues. Now live for every restaurant.” At Dishoom: “For the servers, they leave their shift happy, on time.”",
    chip: "sunday CEO",
    source: "Victor Lugger, CEO of sunday, LinkedIn post of 7 Dec 2026",
    method: "Public post read on 17 Dec 2026.",
  },
  "atelier-observe-sources": {
    claim: "To improve the novelist's agent, my development agent reads three things: the raw transcripts of her agent's sessions (19 from 21 to 28 Oct), the state of the studio's conversations, and the book's git history, where each version carries the message that asked for it (1,223 commits with that trailer).",
    chip: "sources",
    source: "The studio and book repositories; development sessions of 21 and 22 Oct 2026",
  },
  "atelier-compaction": {
    claim: "On 21 Oct, the novelist's conversation had been running since early afternoon; her agent had gone through an automatic compaction at 18:21, at 966,998 tokens. First try, compacting at 400,000: the compaction landed mid-turn, reverted 7 minutes later. Second try, at 21:46: the studio compacts by itself between two turns, above 300,000 tokens. Over the 19 sessions up to 28 Oct: no automatic compaction any more, 6 compactions triggered by the studio between 301,120 and 495,626 tokens; maximum context 492,766, against 962,341 on 21 Oct.",
    chip: "transcripts",
    source: "Commits in the studio repository; her agent's transcripts (compaction events, usage field)",
    method: "One Python pass over the 19 transcripts: trigger and size before each compaction; context = input + cache read + cache creation, maximum per day.",
    ref: "atelier a68acf1 (21:29), c66bfda (revert, 21:36), d0e352b (21:46)",
  },
  "atelier-delete": {
    claim: "Her agent told the novelist it was “unable” to delete a chapter: it had no tool for that. Nine minutes later, a delete tool and one line of instruction. The real trial surfaced a second defect (the chapter disappeared, then came back); it has its test, red without the fix.",
    chip: "commits",
    source: "Development session of 22 Oct 2026, 00:16; commits in the studio repository",
    ref: "atelier d6e421f (00:25), d6bd3ff (00:30, the test)",
  },
  "atelier-lock": {
    claim: "I wanted an instruction: “no more writing in volume 1 unless explicitly asked”. The development agent recommended a lock in the code instead of an instruction, which her agent “would follow almost always, but nothing would stop it from writing”. The explicit request became a gesture of the novelist's: a padlock she opens for a single message.",
    chip: "decision",
    source: "Development session of 24 Oct 2026, decision page, point 3 “The lock” (translated from French); commit of 25 Oct and its tests",
    method: "Quote reread in the transcript on 29 Oct 2026.",
    ref: "atelier d246669",
  },
  "atelier-no-eval": {
    claim: "Limit: the studio has no set of replayed conversations. Its tests check the mechanics around the model with a scripted fake agent, one test per incident; the model's own behaviour is only checked by one-off trials on a copy of the book, not kept.",
    chip: "tests",
    source: "Studio repository: the tests' fake agent; no evaluation file in the code, scripts or docs",
  },
  "jarvis-retro": {
    claim: "At the end of a session, the retro skill keeps only real events from the session (a breakage, a correction from me, a repeated friction, a wrong assumption), three lessons at most, and sends each one where it will be read: a mechanical check first (lint rule, CI step, hook), docs as a last resort. Its instruction: “a retro that produces three lines of docs has failed”. A mechanical check is only put in place with my approval.",
    chip: "SKILL.md",
    source: "The retro skill in the Jarvis repository (created 18 Sep 2026, 11 commits)",
    ref: "jarvis b074474",
  },
  "jarvis-harness-inbox": {
    claim: "When a session runs into the tooling itself, the command /harness <finding> writes the finding, dated, into an inbox in the Jarvis repository; a dedicated session handles it, then deletes the line.",
    chip: "code",
    source: "The handoff mod in the Jarvis repository (harness command) and the tooling's inbox",
    method: "Code read. Use not counted: the inbox empties as it's handled.",
  },
  "ref-judges": {
    claim: "A judge model can reach “over 80% agreement, the same level of agreement between humans” (Zheng et al., NeurIPS 2023); but criteria get built while grading: “users need criteria to grade outputs, but grading outputs helps users define criteria” (Shankar et al., UIST 2024, “criteria drift”).",
    chip: "arXiv",
    source: "L. Zheng et al., “Judging LLM-as-a-Judge”, arXiv:2306.05685; S. Shankar et al., “Who Validates the Validators?”, arXiv:2404.12272",
    method: "Abstracts reread on 29 Oct 2026.",
  },
  "dictation-loop": {
    claim: "Since 26 Oct 2026, a daily task tunes my voice dictation (local whisper). Every take is kept with its audio; an agent writes the reference text, taking as ground truth the corrections I made in the prompt I sent next; it proposes vocabulary and corrections, replays every take, and only keeps the change if it makes fewer errors overall and no take gets worse. Otherwise it changes nothing.",
    chip: "task",
    source: "Jarvis repository: the daily task's instructions and the comparison bench (it only succeeds if the result is better with no take worse)",
    ref: "jarvis 599b2d7, b1f2460 (26 Oct)",
  },
  "dictation-scores": {
    claim: "26 Oct: 1 reference take, word errors 14.0% → 9.6%. 27 Oct: 52 takes, 3.0% → 2.6%, exact takes 33 → 36; the vocabulary draft made 2 takes worse and was set aside. 28 Oct: 93 takes, 3.4% → 3.1%, exact 63 → 65; the vocabulary addition made things worse, left as it was. The score rises from one day to the next because the set grows; the before/after is always on the same set.",
    chip: "scores",
    source: "Local log of dictation scores; the daily task's results (before → after); vocabulary-tuning commits in the Jarvis repository",
    ref: "jarvis 0d56cf2, c30e05d, ecb3110",
    access: "Local files · on request",
  },
  "tanpi-loop-gaps": {
    claim: "Gaps in the loop as of 29 Oct 2026: no probe watches the report counter (tanpi's three probes cover the exercise stock, the grader and the site's pulse); the prompts' evaluation sets haven't moved since 20 Sep, and no case has entered them from a report; the grader's calibration with the teacher is still open.",
    chip: "status",
    source: "List of monitoring probes; git log of tanpi's evaluation sets (last commit 20 Sep 2026); a tanpi issue open since 22 Sep",
    ref: "tanpi 8198e50",
  },
};
