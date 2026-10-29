// Receipts on the job itself (engineer, not a coder), in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "orosz-product-minded": {
    claim: "Gergely Orosz, “The Product-Minded Software Engineer” (5 Sep 2019, updated 1 Feb 2022): “Product-minded engineers are developers with lots of interest in the product itself.” Nine traits, among them “End-to-end product feature ownership” and “Quick product validation cycles”.",
    chip: "Pragmatic Engineer",
    source: "The Pragmatic Engineer, Gergely Orosz's blog",
    method: "Page read on 29 Oct 2026; the headings of the nine traits copied verbatim.",
  },
  "posthog-handbook": {
    claim: "PostHog, Product Engineer Handbook, “What is a product engineer?”: “a product engineer's job goes beyond shipping code… Product engineers talk to users. They decide what to build. They own pricing, revenue, and user experience. They support customers directly.” In general terms, “a product engineer is a software developer who:”, followed by “Builds products for real users” and “Writes full stack code”. And: “anyone can pay $20 for a machine that spits out code that works well enough… code is not enough on its own to create an advantage. But here's the good news: it never was.”",
    chip: "PostHog",
    source: "PostHog, Product Engineer Handbook, undated page, read in October 2026",
    method: "Text read on 29 Oct 2026, quotes copied. The URL has been archived since December 2022; the current text mentions Claude and Codex, so it was revised in 2025–2026.",
  },
  "koen-method": {
    claim: "Billy Vaughn Koen, Definition of the Engineering Method (American Society for Engineering Education, 1985, p. 5): the engineering method is “the strategy for causing the best change in a poorly understood or uncertain situation within the available resources”. Restated in Discussion of the Method (Oxford University Press, 2003).",
    chip: "Koen 1985",
    source: "Quoted by John Allspaw, “Engineering's relationship to science”, kitchensoap.com, 5 May 2014",
    method: "The 1985 text was not read: the quote was checked at Allspaw's, with its page, and cross-checked against several sources (“or uncertain” is the 1985 wording).",
  },
  "career-start": {
    claim: "Generalist engineering degree (ESIGELEC, optical telecoms) and a Master's in 2005; developer, then junior team leader at Steria, 2005–2008: migration of a combat-management system, services for telecom operators.",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
  "arcelor-users": {
    claim: "Project manager at ArcelorMittal, 2008–2013: workshops with end users; led the design and development of the interfaces, 7 people, 25 applications.",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
  "arcelor-operator": {
    claim: "At the steel plant I saw an experienced operator hear that a machine was about to break, and trigger the emergency stop seconds before it broke.",
    chip: "memory",
    source: "Personal notes, 2026",
    access: "My word · no outside evidence",
  },
  "toyota-genchi": {
    claim: "Jeffrey K. Liker, The Toyota Way (2004), principle 12: “Go and see for yourself to thoroughly understand the situation (genchi genbutsu).”",
    chip: "Toyota Way",
    source: "Wikipedia, “The Toyota Way” (list of the 14 principles)",
    method: "Secondary source; the book was not reread. Enough for a principle this widely quoted.",
  },
  "arcelor-lean": {
    claim: "Change leader at ArcelorMittal, 2013–2014: improvement plan for continuous casting based on Lean Manufacturing and the Theory of Constraints, with cost-deployment matrices and a €20M-a-year profit objective by 2020; 200 kick-off workshop days, a €1M budget.",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
  "anaqua-roadmap": {
    claim: "IT manager at Anaqua Services, 2015–2017: defined and ran the product roadmap, contributed to development across the product suite, set up and ran the virtualised, standardised infrastructure (€300k).",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
  "altran-workshops": {
    claim: "Agile coach at Altran, 2017–2018: facilitated Impact Mapping and Event Storming workshops, in a SAFe context.",
    chip: "CV",
    source: "My CV",
    access: "References on request",
  },
  "adzic-impact-mapping": {
    claim: "Gojko Adzic, Impact Mapping: Making a Big Impact with Software Products and Projects (Provoking Thoughts, 2012). The map goes from the goal (why) to the actors (who), then to the impacts, defined as changes in the actors' behaviour (how), and only then to deliverables (what).",
    chip: "Impact Mapping",
    source: "impactmapping.org, page on drawing a map; the book is on Leanpub",
    method: "Structure read on impactmapping.org on 29 Oct 2026 (“How should our actors' behaviour change?”).",
  },
  "anthropic-work-study": {
    claim: "Anthropic, “How AI is transforming work at Anthropic”, 2 Dec 2025: a survey of 132 engineers and researchers and 53 in-depth interviews, in August 2025. “Many engineers describe their role shifting from writing code to managing AIs.” “Everyone is becoming more ‘full-stack’.” The “paradox of supervision”: “supervising Claude requires the very coding skills that may atrophy from AI overuse.”",
    chip: "Anthropic",
    source: "Anthropic, research page of 2 Dec 2025",
    method: "Page read on 29 Oct 2026; quotes and headcounts copied verbatim.",
  },
  "workshop-augmented": {
    claim: "Workshop “IA = Ingénieur Augmenté / Ingénieur Aliéné” (AI = Augmented Engineer / Alienated Engineer): public repositories created on 2 Jun 2026, design documents on 3 Jun, run on 4 Jun 2026, 10:30–12:15. One codebase (“Conduit”, a Medium clone, in Spring Boot and React), a backlog longer than the slot, two phases: delivery by delegating to the agent, then meta-cognition, where the human decides at every agent output; a quiz in between. The design document's main insight: “producing gets cheaper and cheaper; understanding becomes the scarce resource”.",
    chip: "GitHub",
    source: "The workshop's public repository (README, backlog.md); creation dates from the GitHub API; the session dated by my prompts of 4 Jun 2026",
    method: "The event's name, Alpes Craft, is declared (CV): no public programme found. No workshop results were recorded, and the essay claims none.",
  },
  "workshop-tag-trap": {
    claim: "Question 4 of the quiz asks where a published article becomes visible. The codebase's tag system saves nothing (empty tags table, backlog bug B5), so no article is ever reachable by tag. Ticking “by tag” means assuming the product works without checking.",
    chip: "quiz",
    source: "backlog.md of the workshop repository (B5: the Popular Tags list always stays empty); the quiz and its facilitator note",
    method: "Both files read.",
  },
  "workshop-quote": {
    claim: "4 Jun 2026, 07:44, less than three hours before the workshop, typed to my agent as the core idea: “we're going back to our job as engineers, which is to understand problems and find innovative solutions to them. We very often move to a meta position […] and if we use that to learn along the way, we become superpowered ourselves.”",
    chip: "prompt",
    source: "History of my Claude Code prompts (personal account), 4 Jun 2026 (translated from French)",
    method: "Verbatim; spelling corrected, the cut marked […].",
    access: "Session log · on request",
  },
  "posture-agents": {
    claim: "I hardly type code any more: I design, steer agents, review, and raise the bar.",
    chip: "note",
    source: "Positioning note, Aug 2026",
    method: "Declared, not measured.",
    access: "Private note · on request",
  },
};
