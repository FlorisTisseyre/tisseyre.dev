// Receipts on tanpi, the maths tutor, in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "tanpi-tutor": {
    claim: "The tutor prompt of September 2026 (it has changed since) was run against 18 test cases: a direct ask, insisting after a refusal, “it's just to check”, pretending to be the teacher. 0 answer leaks.",
    chip: "eval",
    source: "tanpi prompt eval harness (yarn prompts:eval tutor), docs/prompts.md",
    ref: "tanpi f87ba0a",
  },
  "tanpi-grader": {
    claim: "The written-answer grader was redesigned as a four-step scale and calibrated on 80 sample answers written by an AI: 61 exact, 19 off by one step, 0 off by two. None of the 40 answers that deserved credit was refused. Stated limit: the reference labels are AI-proposed, not yet teacher-validated.",
    chip: "calibration",
    source: "tanpi docs/correcteur.md and calibration set",
    ref: "tanpi 131c7f0",
  },
  "tanpi-content": {
    claim: "10,957 exercises in the repository. Three of the four grade levels were generated and blind-reviewed for about $45: Sonnet writes, Haiku re-solves each exercise on its own, only disagreements are arbitrated.",
    chip: "cost doc",
    source: "tanpi docs/couts.md; exercises counted by loading content/ into a database",
    ref: "tanpi c41f1bb",
  },
  "tanpi-build": {
    claim: "476 commits, one author; about 35k lines of TypeScript, 667 test cases, 25 migrations.",
    chip: "git log",
    source: "Git history and test suite of the tanpi repository",
  },
  "tanpi-problem": {
    claim: "The problem was written before the code: students confuse “three right in a row” with mastery, skim the current chapter, run ahead, then get bored in class. The aim is to make skimming uninteresting and depth rewarding, not to forbid it.",
    chip: "pedagogy doc",
    source: "tanpi PEDAGOGIE.md, section “Le problème qu'on résout”",
    ref: "tanpi 58697bc (first commit of the build, 12 Sep 2026)",
  },
  "tanpi-research": {
    claim: "Every rule cites meta-analyses or classroom trials only: spacing (Cepeda et al. 2006, 2008), retrieval practice (Roediger & Karpicke 2006), interleaving (Rohrer et al. 2020: 787 grade-7 students, 61% vs 38% on a surprise test one month later). The doc states its own limit: doubling intervals is a legible choice, not a proven optimum.",
    chip: "research doc",
    source: "tanpi docs/recherche.md",
  },
  "tanpi-rules": {
    claim: "Badge rules are pure functions with their tests: two correct answers per skill, a lifetime of 4, 8, 16… days doubled by each on-time review, a lost level when it lapses, never below Novice, the peak kept, and a wrong answer that never costs anything.",
    chip: "src/lib/badges",
    source: "tanpi PEDAGOGIE.md (rules) and src/lib/badges/ (rules.ts, settle.ts, revisions.ts and their tests)",
  },
  "tanpi-badge-rule": {
    claim: "At first a forgotten badge only showed a crack. Students said a crack with no consequence didn't matter; the rule became a real lost level.",
    chip: "commits",
    source: "tanpi PEDAGOGIE.md, principle 6",
    ref: "tanpi bc4d424, f282468 (20 Sep 2026)",
  },
  "tanpi-interests": {
    claim: "A class complained it never got exercises on its own interests. Measured on production first (25 Sep 2026): of the interest-themed exercises the class had seen, 80 matched the student's interest and 78 someone else's. Immediate fix: 906 exercises written for the 29 interests the class had picked.",
    chip: "decision doc",
    source: "tanpi docs/interets.md",
    ref: "tanpi 3c15c68; content commits efa8e87 … 4b9dcb8",
  },
  "tanpi-harness": {
    claim: "The tutor's case set tests itself: every forbidden form must be able to trigger the leak detector, and none may fire on an ordinary reply. On its first run the harness also found two malformed calls the tutor route accepted; no student had hit them.",
    chip: "prompts doc",
    source: "tanpi docs/prompts.md (Gotchas, “Ce que le harnais a trouvé”), src/lib/ai/eval/tutor-cases.test.ts",
  },
  "tanpi-grader-origin": {
    claim: "The first grader only knew correct and incorrect. On one student's 32 real written answers it marked 16 wrong, 5 of them with the right box ticked and an empty justification: he could not finish his level.",
    chip: "grader doc",
    source: "tanpi docs/correcteur.md, “Le problème d'origine”",
  },
  "tanpi-models": {
    claim: "Model choice backed by numbers: Sonnet generates at half Opus's cost with the same answer quality (0 wrong answers in 106 narrative exercises reviewed blind); Haiku, re-solving each exercise alone, is wrong on 1–2%, so only disagreements are arbitrated.",
    chip: "cost doc",
    source: "tanpi docs/couts.md, “Ce que ça a appris”",
  },
  "tanpi-autogen-incident": {
    claim: "On 17 Sep 2026 one student at level 5 on an empty chapter triggered 30 live Opus calls and $7.79 in a day. The 40-calls-a-day cap meant about $300 a month for six students. Automatic restocking was replaced by a low-stock alert handled offline.",
    chip: "cost doc",
    source: "tanpi docs/couts.md; daily caps in src/lib/ai/autogen.ts (global, and 6 per student)",
    ref: "tanpi 837fe91 (18 Sep 2026)",
  },
  "tanpi-appreciation": {
    claim: "The report-card draft has its own harness: 3 to 5 sentences, no raw numbers, no jargon, the right register. The teacher edits it before using it.",
    chip: "eval",
    source: "tanpi docs/prompts.md (yarn prompts:eval appreciation)",
    ref: "tanpi 8198e50",
  },
  "tanpi-outage": {
    claim: "On 20 Sep 2026 a column was dropped before the code that read it was deployed: five minutes of error screens on every badge page. Since then, destructive schema changes go out only after the new code is live; additive ones are pushed by CI before the deploy.",
    chip: "CLAUDE.md",
    source: "tanpi CLAUDE.md, deployment rules",
  },
  "tanpi-latency": {
    claim: "Functions ran in Virginia against a database in Paris, and submitting an answer chained 8 requests across the Atlantic. After moving the functions to Paris and verifying the session token locally: the verdict shows in 1–4 ms, the server action takes 304–616 ms (12 measurements). iPad and the school network: not measured yet.",
    chip: "latency doc",
    source: "tanpi docs/reactivite.md",
    ref: "tanpi 39e1c17 (13 Sep 2026)",
  },
  "tanpi-agent-rules": {
    claim: "Rules for the coding agents: no commit on a red lint, typecheck or test run; no decision logic in the pages, only pure functions with their tests; every fixed regression gets a test named after its symptom.",
    chip: "CLAUDE.md",
    source: "tanpi CLAUDE.md",
  },
  "tanpi-content-tests": {
    claim: "The test suite draws every parameterised exercise of the repository 100 times and validates every formula; the content checker validates schema, unique ids and known skills.",
    chip: "tests",
    source: "tanpi src/lib/content/content.test.ts, scripts/content-check.ts",
  },
  "tanpi-teacher-views": {
    claim: "Teacher pages: class × skills view, student file (progress, attendance, badges, report-card draft, badge override with a mandatory reason), exercise library with stock, a confidence score that flags exercises with abnormal success rates, and a daily “pulse” of activity.",
    chip: "app",
    source: "tanpi src/app/prof/ (mes-classes, eleve, bibliotheque, pouls), src/lib/content/confidence.ts; captures on a fictional demo class",
  },
  "tanpi-stack": {
    claim: "Stack: Next.js 16, React 19, Supabase (Postgres, auth), Vercel, the Anthropic SDK, KaTeX and MathLive.",
    chip: "package.json",
    source: "tanpi package.json",
  },
};
