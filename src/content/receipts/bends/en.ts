// Receipts on software that bends to the mind (the Jarvis brain, my sessions), in English: translated from fr.ts by the translator agent (`yarn i18n:status`).
// Same ids as facts.ts. A receipt missing here shows its French text on the English site. Paris time; my prompts translated from French.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const en: Partial<Record<keyof typeof facts, ProofText>> = {
  "tree-orca-square": {
    claim: "While trying Orca, on the night of 21 to 22 Oct 2026: at 01:49, “why is Orca hooked on one repo”; at 02:03, proposing to reorganise everything “to fit Orca, if that gets the square pegs into round holes”; at 02:12, “I feel I'm tying my head in knots with Orca when it was supposed to make my life simpler”.",
    chip: "prompts",
    source: "Claude Code session of 22 Oct 2026 in the Jarvis repository: my prompts at 01:49, 02:03 and 02:12 (translated from French)",
    access: "Private transcript · on request",
  },
  "tree-thinking": {
    claim: "3 Oct 2026, 16:51: “Some humans, like me, think in trees. The key point is being able to share with the agent a mental picture of progress […] and of current or coming obstacles.”",
    chip: "prompt",
    source: "Work session of 3 Oct 2026 (translated from French); the cut part names an employer goal",
    access: "Private transcript · on request",
  },
  "tree-conformist": {
    claim: "Three mockups turned down on 3 Oct 2026 (“very conformist”; “each of your 3 proposals looks like a project-management course”), three more on 4 Oct at 08:57: “we still have that feeling of a hyper-complex dashboard, when what I'm after is the opposite, an ultra-simplified, ultra-striking picture”.",
    chip: "prompts",
    source: "The same session, prompts of 3 Oct (16:51) and 4 Oct 2026 (08:57) (translated from French)",
    access: "Private transcript · on request",
  },
  "tree-no-cogsci": {
    claim: "The brain was not designed from the literature cited in the essay: neither its code nor its design document of 22 Oct cite Bush, Quillian, Pirolli, Chalmers, Norman, Miller, Cowan, Zeigarnik, Ovsiankina or Masicampo, nor the notions of activation, working spheres, extended mind or cognitive load.",
    chip: "git grep",
    source: "Jarvis repository at commit 133f5b0 (29 Oct 2026): the brain's code and the design document “Jarvis, an IDE above agents”",
    method: "Case-insensitive git grep for these terms: 0 results. Positive control: “charge mentale” (mental load) appears in 5 files of the repository. Two later reports, outside the brain, do cite this literature (Cowan in the cards catalogue of 28 Oct, Masicampo and Ovsiankina on 29 Oct).",
  },
  "tree-rings": {
    claim: "The brain draws the tree in rings: the daemon at the centre; each visible space gets a sector of the circle sized by what it holds (weight 1.5 plus its subjects and agents); its subjects spread over the next ring, within that sector; each agent sits just outside its subject. A hidden space gives its sector back. The left column lists agents by space, then by subject.",
    chip: "code",
    source: "The brain's code (ring layout function) and its README, section on panels",
    ref: "jarvis 7fd2772 (26 Oct, the brain), 6df0fab and b088ad1 (27 Oct)",
  },
  "tree-names": {
    claim: "29 Oct 2026, 03:03: juggling “obscure refs” of tickets “all the time” is “pretty poor for mental load”; I ask for “names that carry meaning for the human I am, with his limited mental load”. At 03:22, file tickets take a name instead of a number; at 08:41, each agent takes its ticket's title.",
    chip: "commits",
    source: "My 03:03 prompt (translated from French; the two example references, employer tickets, removed); commits in the Jarvis repository",
    ref: "jarvis 4f56af6, 63f4fa3",
  },
  "tree-associations": {
    claim: "On the brain, two agents are joined by a line: dotted if they share a repository, solid if they have written to each other. Mods, skills, tools and triggers form a belt that lights up when an agent uses them, read from the transcripts, and fades within 30 minutes; the ones in use turn towards the agents calling them (circular mean of their angles, recent use weighing more, then the rotation that moves them least).",
    chip: "code",
    source: "The brain's README, section on the graph's grammar; code of the links between agents and of the belt (30-minute window); my request of 27 Oct 2026, 08:30",
    ref: "jarvis 3d5ad49 (27 Oct)",
  },
  "tree-heat": {
    claim: "A subject grows and beats with its “heat”: a request I type or a question I answer weighs 1, an agent's tool call 0.05; each event loses half its weight in 6 hours (48-hour window, capped logarithmic scale). The code deliberately ignores the state file's modification date: “agents rewrite them all in one go, it says nothing of who worked where”.",
    chip: "code",
    source: "The brain's heat module (6-hour half-life, weights 1 and 0.05) and its tests",
    ref: "jarvis d90faf0 (27 Oct)",
  },
  "tree-stable": {
    claim: "27 Oct 2026, 20:28: “I'd like the graph to move a bit”. 28 Oct, 10:38: the graph “is great but the graphical glitches make it painful to use and add to the mental load”. 10:44: commit “one focus, hover as preview, no glitches”, with the rule “nodes never move on a pick … only the picked one grows”. 11:19: “there should be just a normal mode and a Highlight mode”; 11:21: commit “normal and highlight only, nothing fades”.",
    chip: "commits",
    source: "My prompts of 27 and 28 Oct 2026 (translated from French); commits in the Jarvis repository and the brain's code",
    ref: "jarvis 3edcdec, 62dc57a",
  },
  "tree-mind-window": {
    claim: "28 Oct 2026, 10:52: “giving something my attention necessarily means it takes room in my mind, and so in the window. Don't forget that Jarvis's one and only goal is to limit mental load […] as soon as I trust the agent is launched, on track and autonomous, I close the subject in my mind and in the interface”.",
    chip: "prompt",
    source: "Claude Code session of 28 Oct 2026 in the Jarvis repository, my 10:52 prompt (translated from French)",
    access: "Private transcript · on request",
  },
  "tree-veille": {
    claim: "20 Oct 2026, 08:50, about a subject waiting for a discussion: “until then, I don't want to keep being reminded of this subject”. 09:10: first commit of veille, whose README says: “Subjects put to sleep: off the screen and out of the head, with a handover and what wakes them.”",
    chip: "commit",
    source: "My 08:50 prompt (translated from French; people's names removed); README of the veille tool in the Jarvis repository",
    ref: "jarvis c0ebff3",
  },
  "tree-brief": {
    claim: "27 Oct 2026, 09:07: “What I'd expect from a system like Jarvis is that a subject's next steps are kept up to date all the time, and that on opening it presents only the result of a process that ran well before.” 09:53: the subject's brief arrives in the brain, labelled “old”, with what moved, when the subject has changed since.",
    chip: "commit",
    source: "My prompts of 27 Oct 2026 (translated from French); commit in the Jarvis repository, the brain's code and its test",
    ref: "jarvis 17ebcd1",
  },
  "tree-ktlo-list": {
    claim: "21 Oct 2026, 23:59, on the first version of my recurring-maintenance tool: “the whole point is to reduce my mental load, and you're giving me a task list and a log where all I do is load useless information into my head”.",
    chip: "prompt",
    source: "Claude Code session of 21 Oct 2026, my 23:59 prompt (translated from French); the tool's first commit the same day (jarvis 8b37cbb)",
    access: "Private transcript · on request",
  },
  "tree-latency-verdict": {
    claim: "28 Oct 2026, 16:31: “the result of the last sessions is a disaster: the interface that was supposed to lighten the mental load by getting out of cmux is a catastrophe, with a latency that drives you mad”.",
    chip: "prompt",
    source: "Claude Code session of 28 Oct 2026, my 16:31 prompt (translated from French); the measurement that followed has its own receipt",
    access: "Private transcript · on request",
  },
};
