---
title: The judge after the judge
period: "18 – 28 October 2026"
summary: The system gets its name, a gate that wakes agents only on a fact, and a judge that harasses them for proof so that I only judge what's left. On the last day it is disastrous, then fast, and I find that the slowest thing on my laptop was my own tooling.
---

<!-- scene: The world has changed | 18–19 October 2026 | Home office -->

18 October, 19:23, a few hours after the studio had found its shape:

> Since then the world has changed, and I want to put this notion of spaces and projects at the heart of my system.

My work, my wife's book, my daughter's studies and the tooling itself would each get a space of their own. At 19:41 I typed the sentence I quoted in chapter two, about a system above all the tools and tied to none of them. At 19:46 I asked for its memory to become "a capacity, like a human brain, to step in at the right moment". At 23:38: "I'm struggling to tell the harness from Jarvis, in the end." The agent: "The distinction is artificial, and that's my fault… One name: Jarvis." At 23:39: "Yes, please."

The next morning, at 08:54, the smallest and most useful idea of the week. Every agent would update the state of its subject as soon as it finished a step, "so that reading the state at start-up is enough… no calls, just reading the log". One short file per subject, rewritten each time, read first by whoever opens it next, human or agent. That evening an agent told me a new terminal now opened in under a second, down from five. I answered: "No, it's still much slower than you say. Measure." And I gave it the protocol: click, type, time it.

* * *

<!-- scene: Wake only on a fact | 21 October 2026, 19:58–21:59 | Home office -->

On 21 October I wanted the recurring maintenance of my work to be handled without me, "to unload my mind while staying impeccable on keeping production running". At 21:17: "I don't want to reinvent gunpowder if open-source projects have already got far on this, even if it means paying for something not too expensive." And at 21:39 I set the architecture in one line:

> The trigger is a cron job, and scripts decide, without calling an LLM, whether there's any reason to wake an agent.

The agent: "The deterministic gate is the right architecture: the cost is zero as long as nothing moves, the agent only wakes on a fact, and each pass leaves a proof." Each check prints a fingerprint. Empty: nothing to do. Unchanged: already handled. New: wake someone. And one safeguard that I would have forgotten: a check that fails to run must light up as blind, because "silence must never mean it's stopped running".

In its first week it ran 2,686 checks. 2,143 of them ended with "ok" and no model called at all. The idea of 11 June, a predictable script before any token, had become the shape of the whole system.

* * *

<!-- scene: A night with Orca | 22 October 2026, 01:13–08:47 | Home office -->

The next night I tried Orca, the strongest open-source product I had found for running many agents at once. At 01:28 it was "more visual than my set-up". At 01:49: "Wait, why does it cling to one repository? So much for changes across several repos." At 02:12:

> I feel like I'm tying myself in knots with it, when it was supposed to make my life simpler.

The agent's verdict at 01:56 was structural: the product assumed one task, one repository, and my subjects span several; "no setting will give that back". At 02:55 it recommended customising the terminal I already had. At 08:47, awake again, I named the real enemy:

> This endless stream of raw text in the terminal is the number-one cause of the problem.

A night spent trying the best of the market, and dropping it, cost me less than a week of building the wrong thing. I would go back to it six days later, to read its code rather than use it.

* * *

<!-- scene: The judge after the judge | 25 October 2026, 19:24–20:55 | Home office -->

By 25 October the judge from the bottleneck chapter had been running for three weeks, and its output had become unreadable to me. At 19:24:

> Today the proof system needs rethinking, because it's totally unusable for a human: it's LLM gibberish… The judge could harass the model until it gets all the proofs it needs, without involving me. That way I only act as a judge after the judge.

I listed the proofs by kind of change. A screenshot for anything a person sees. For any change to an interface between systems, evidence that the other side won't break. For any email or message, a check of tone, language and form.

The agent answered with measurements of its own judge. Its lightest level of attention agreed with my own verdicts in only 68% of cases, and it was eight times too cautious; most of what it flagged for me were questions it could have asked the agent instead. The principle it proposed became the rule: "Everything that can be verified, the judge demands from the agent, in a loop, until it has it. Only the choices come up to you." At 19:47 the new judge was committed, with fourteen kinds of proof. Nineteen cents a judgement. That same day, replayed on fifteen of my past reviews, the judge went from agreeing with me on none of them to agreeing on nine; the gaps that remained were product questions it should ask me.

An hour later, in another window, I wrote the sentence that explains why it mattered so much:

> Above all, I want to stop forbidding myself to do things, because that is today the limiting factor of my productivity with agents.

* * *

<!-- scene: The PIN | 26 October 2026, 12:01–20:44 | Two repositories -->

The next day the new judge earned its keep. The feature was a delivery: when the courier requires a PIN at handover, the customer must see it on their order page. Two repositories, a back end and a front end, one day.

At 12:01:45 four proof requests arrived in the same second, round one of three. One of them asked for a real call to the partner's test environment, because the agent's test only checked a local JSON file. At 14:46, while checking the real logs of the test environment as the judge had demanded, the agent found that the framework wrote every field of an order to the logs by reflection. Its own careful protection of the PIN did nothing.

> Checking the logs revealed a real bug… the PIN, which would have been written in clear in the logs.

By 14:57 it had fixed it and written a test that goes through the real logging component, red without the fix. No reading of the diff would have caught it; the diff looked right. That evening, at 20:43, I asked: "Why so many commits? There's only one thread here, no?" A minute later seven commits were one, and before the night was out "one commit per feature, fixes folded in" was a rule of the tool.

On my side, the whole feature cost six decisions and two commits read. The agent changed twenty-seven files and was asked for eighty-one proofs.

* * *

<!-- scene: I come alive | 27 October 2026, 20:36–20:39 | Home office -->

27 October was the busiest day the repository has had: 143 commits. At 20:36, in the dark view where I watch all my agents at once:

> In this very dark interface, the white hurts my eyes quite a bit. Isn't there a way to soften it a little?

A minute later the main text had gone from one grey to a slightly darker one, the contrast from seventeen to one down to twelve to one, "still very readable", with a screenshot before and after. At 20:39:

> No, it's magnificent. I come alive all at once. Subject closed.

Three minutes, out of a hundred and forty-three commits. I keep it because the record of my year is full of big claims, and this is a small, true one: what I was building was for my eyes and my head, and when it got easier on them, I felt it.

* * *

<!-- scene: Disastrous | 28 October 2026, 10:52–18:23 | Home office -->

On the morning of 28 October I reminded an agent what all of it was for:

> Don't forget that the one and only purpose of Jarvis is to limit the mental load of my engineering work, so that I can go faster without losing my mental health along the way.

And how I wanted it to feel: "As soon as I'm confident the agent is on track and autonomous, I close the subject, in my mind and in the interface."

At 16:31:

> The result of the last sessions is disastrous: the interface that was supposed to lighten the mental load by getting me out of the terminal is catastrophic, with a latency that drives me mad.

The agent agreed. About forty of the last fifty commits had been on appearance, and the one loop that mattered, I answer and I see the answer, had never been measured. It proposed going back to the terminal. At 16:44:

> I'd be sorry to give up… If in the end all the action happens in the terminal, then it's a complete failure. I'd like to know how others do it, without sacrificing responsiveness.

At 16:45 the agent found the real cause: the interface read the agents' text off the screen and typed on the keyboard in their place. "It doesn't come from the idea of the interface… we can do the same without giving up." By 17:21 a new line appeared in seventeen milliseconds instead of up to four seconds. When its research rested on summaries, I told it to read the source of the projects it cited, and three agents went and did. At 18:23 I wrote down what the whole exercise had become:

> It's no longer "Floris rebuilds the market's tools", but "Floris combines the market's reference tools into a super tool".

* * *

<!-- scene: Two milliseconds | 28 October 2026, 17:32–19:57 | The laptop -->

The other slowness was older. For days, starting anything on my laptop had felt heavy. At 17:32 on the 28th, launching the most trivial program took half a second. The laptop's security agent checks every program launched, one at a time, for the whole machine, and at 18:05 the agent measured about 255 milliseconds per launch, whatever the program. It looked like a fixed tax.

At 18:26 it counted:

> Jarvis launches 15,000 to 18,000 processes an hour. The queue tops out at about four launches a second, about 14,400 an hour. So it's permanently saturated.

The tax was mine. My own tools, polling, checking, refreshing, were flooding the queue every other program had to wait in. Four agents went through every launcher in parallel, ranked by launches per hour, and fixed them from the top: one strip on the screen alone had been launching 7,200 processes an hour; one tool call had been starting eighteen programs where one would do. At 19:57:

> Measured after your restart: ten launches take 0.03 to 0.16 seconds, against 2.9 to 3.3 seconds this evening at 18:27… A single launch takes about 2 ms instead of 255.

I had almost written to the people who run the laptop to complain about their software. The draft was never sent: its premise, a fixed cost, was false. What went into my rules instead was a check anyone can run, and a number it must stay under:

> `time (for i in {1..10}; do /usr/bin/true; done)` must stay under 0.2 s.
