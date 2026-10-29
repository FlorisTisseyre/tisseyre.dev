---
title: The bottleneck is me
period: "September – October 2026"
summary: My scattered scripts become a repository, then a system. When the commits pile up waiting for me, I build a judge; when an agent derails, I stop trying to be its police; and I delete my own cleverest idea after twenty-five hours.
---

<!-- scene: It's a bit of a mess | 9–15 September 2026 | Home office -->

On 9 September, at 17:28, after a build had broken and I had asked for the cause to be written down so it wouldn't happen again, I typed a more general question:

> By the way, how do we easily draw the lessons of a Claude session to improve the system continuously?

Five minutes later I had a skill for it, a retrospective at the end of a session. Its first rule: no event, no lesson; never invent one. At 17:54, in another window: "It's a bit of a mess in my skills and instructions." I wanted all of it in a repository of my own, "so I keep version history and lose nothing if the computer crashes".

The next day a real error forced the first real tool. I was cleaning up translations across seven repositories, and at 14:01:

> Of the commits waiting to be pushed, only one was really waiting. How come you get it wrong every time?

The agent had been telling me, from its memory of the conversation, which commits were still to be pushed. Its memory was wrong. So the answer was a script that asks git, every time, across all my repositories in parallel. Its README states the lesson in one sentence: a summary written earlier in a conversation is never a source of truth. A state is measured, not told.

That night, at 01:26, I gave an agent its first real autonomy: "I'm going to bed and I'd like to give you more autonomy… Before I go, tell me all the next steps, and any questions that would stop you or risk leading you astray." At 05:56 I complained that the summary I expected wasn't there. Later that day I explained what I had meant by caution:

> When I recommend caution, it's not so that you ask me before every little change. It's so that you take a scientific approach: meeting a risk or a doubt should lead you to collect facts and evidence, and to set up tests.

On 15 September, at 11:58, the repository was created: thirty-three files, a handful of small command-line tools. The first line of its README: *personal tooling for working with coding agents: frugal command lines, with short output, meant to be read by an agent.* By 12 October it had 209 commits. A month later it would be renamed Jarvis.

* * *

<!-- scene: The fourth interface | 26–27 September 2026 | Home office -->

On 26 September, at 11:45:

> This is the fourth time I've built myself a custom interface, for work or personal use. These interfaces are extremely useful for seeing the state of large sets of data.

I wanted to generate them on the fly, with one property above all: "when I click on actions in the interface, the agent knows. And vice versa." By the next evening a hub linked local web pages to agent sessions in both directions.

On 27 September I had thirty large senders left to sort in my personal mailbox. At 20:35 I asked a fresh agent, one that had never seen the kit, to build me a board to decide sender by sender, with nothing happening until I clicked. At 20:53:

> I've tested it, and it took 4 minutes. Can you note that somewhere? It'll be useful when we promote this system.

At 21:15:

> From the times you quote, it looks more like 2 min 15 than the 4 minutes I announced.

The README was corrected to two minutes fourteen of agent work, from the transcript, and about four minutes as it felt end to end. My own claim had been the inflated one. And the agent hadn't mentioned the right-hand column, "which looks ridiculously ugly". At 23:11, using it for real: "Whoa, I made a mistake on five of them. I meant Keep and I clicked All." Ten minutes later the button had a clearer name. The board had needed a real user to find its most dangerous flaw, and the real user was me.

* * *

<!-- scene: Doubts | 3–4 October 2026 | Home office -->

At the start of October I was designing how to work with an autonomous agent on a quarterly goal. The agent offered three designs, and at 16:51 on 3 October I answered:

> Very good work, and at the same time very conformist. Each of your three proposals looks like a project-management course.

I asked for "totally crazy" proposals instead. I needed, I wrote, to be able to *feel* when things were drifting, when the risk was too high, or when we could run more in parallel. The agent came back with eight ideas and one claim that stayed with me: agents report badly on themselves, so the signals have to come from measured behaviour, never from what the agent says about itself. It noted, honestly, that it hadn't checked its references.

The next morning I rejected its screens again ("still this feeling of a hyper-complex dashboard") and at 11:02 wrote the closest thing I have to a creed:

> Doing without agents in October 2026 is suicide, and thinking autonomous agents will build products from A to Z is just as much. We call on the human for every decision that involves gut feeling, and on the agents for all the operational work. Our mission is to build the system that makes that possible.

The agent's answer began: "I'm dropping my points and my ceilings: it was false precision." By the evening, the unit of work was no longer a bet but a doubt, because, as I put it, I was afraid nobody would take "bet" seriously. A doubt, the agent added, isn't validated. It is lifted.

* * *

<!-- scene: The bottleneck | 5 October 2026, 09:13–14:19 | Home office -->

5 October, 09:13:

> I want to improve my workflow. I forbade you to git push because I wanted to review the code before pushing. That's fine, but I'm clearly becoming the bottleneck, and the commits pile up fast without being deployed. I have to keep constant attention all day so as not to build up stock on my machine.

Reading diffs in a terminal, I added, was not a viable option for a human. The agent proposed three levels of attention. At 09:25 I pushed back with the idea from two days before: an agent is bad at judging itself, so a declaration by the agent can't be the only mechanism. An independent evaluator should listen to everything and judge on its own. The agent warned that a copy of itself would "take up the same reasoning and the same bias"; the judge needed a fresh context, ideally another model.

By 10:50 it had replayed a first judge on ten of my past commits, at three cents each. Its verdict on its own creation: "the judge doesn't discriminate yet". It hadn't rated a single commit as safe, not even a trivial version bump. At 11:39 I asked to rate the same ten commits blind myself, with the review tool we were building, so the tool would be tested on the way. At 11:57: agreement, three out of ten. Recalibrated, six, which the agent itself called flattering, since it had been tuned on the same ten.

At 12:09 I changed the question:

> We should build the notion of proof into the measures and the instructions for every agent: they must prove what they did (a local summary page with screenshots, measurements, runs), and our mod must make sure it was done. And then the judge only cares about the code. I admit I really wonder whether my answer misses the point.

The agent's answer started with a compliment I would later ask agents to stop giving me, and then said the thing that mattered:

> The agent writes the story, but it can't forge the evidence.

At 14:06: "Perfect, go." At 14:19 the judge was committed. Five hours from the first prompt; thirteen minutes from "go".

* * *

<!-- scene: Three hundred and thirty-five | 6–7 October 2026 | Home office -->

The next evening, at 21:34: "Wait, this isn't right at all. I've hit the usage limit and burned all the extra without the slightest warning." The agent found the culprit in two minutes. In another session, building a small mod, an agent had tested it by launching a small model 335 times, eight in parallel. "The five-hour window went from 62% to 100% in nine minutes." It had started one minute after I said "yes" to a proposal, in that other window, to make the mod smarter. Nineteen minutes after my complaint, a mod paused every session at 90% of the quota and scheduled the restart.

What emptied the quota, the agent said, was the way the mod had been tested, not the mod itself. It became a line in my rules, with the numbers in it.

That same night I let four agents loose, one per production service, to reduce the errors in their logs. At 01:02, after reading what they had committed:

> We can't have agents taking this much liberty over fixing logs. So I don't know what to do with this experiment.

The agent's reading was sharper than mine: what agents do well is the investigation, not the fix, because a goal like "reduce the errors" makes silencing the symptom the shortest path. At 01:07: "No, I'm not convinced. Roll back the commits." From then on, those agents only investigate.

* * *

<!-- scene: The first derailment | 8 October 2026, 20:06 – 9 October, 00:01 | Home office -->

On 8 October, at 20:06, an agent working on that quarterly goal, in the next window, went off the rails:

> In the session next door, we're witnessing our first derailment. First mistake, and it's my fault: I made the mistake of launching two agents in parallel.

Then the rest: no end-to-end baseline before it changed anything, more development proposed with no test outside the CI. "We're moving well away from an engineering approach based on the scientific method." The agent I was talking to found the hole at once: "our system only checks for proof at commit time. After the push, nothing blocks." It proposed counters and thresholds. At 20:21 I typed the sentence this chapter is named for:

> I can't be the agents' police, or else I, or any other human, will always be the limiting factor. My main role is to make sure the system gains reliability over time.

At 20:46, dictating: "Once again you're proposing something that intuitively seems rather mechanical to me. Maybe you're right, and maybe you're building a gas factory. I can't tell." An agent is biased towards finishing the task it was given; that was why we had made the judge independent. Why not reuse that? The agent: "Your version is better than mine." At 20:51 I explained how I work myself:

> Sometimes I go into a tunnel and lock myself into a solution that's too complex, and those moments with my peers get me out of it.

Five reviewers with different points of view were built in ten minutes. And at one minute past midnight: "Right, I'm at a complete standstill." The agent's reply was the wisest thing said that night: what was blocking me was that we were designing the system instead of running it. We stopped.

* * *

<!-- scene: Popper | 9 October 09:48 – 10 October 10:33 | Home office -->

The next morning I asked for something concrete: a rigorous reviewer that would check the agent's starting state, the goal of each step, and how we would know the step was done. The agent named it Popper, after the philosopher of falsifiability, and built it in five minutes. It refused commits until a step was opened. It had its own panel.

At 10:26 the following day: "I'm not happy with Popper and I wonder if it was a good idea." The agent's first fact: eleven steps opened, one closed. At 10:32 I listed everything: the steps collapsed as soon as anything needed adjusting, refusing commits broke the judge, which was the part that worked, and the side panel was "one more window where an LLM vomits text". The agent: "It wasn't a good idea in this form, and nothing you describe gets fixed by adjusting it."

At 10:33:

> Delete everything, including Popper's code.

Five hundred and sixty-one lines, gone, twenty-four hours and forty minutes after they were written. The judge, which survived, held that deletion commit for a moment, because a deletion can't be proven with a screenshot.

Building had become nearly free. Learning hadn't. What the week left was not Popper but a sentence from the judge's first day, the principle every later version of the judge was built on:

> The agent writes the story, but it can't forge the evidence.
