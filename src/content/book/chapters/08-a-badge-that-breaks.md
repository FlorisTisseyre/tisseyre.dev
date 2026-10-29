---
title: A badge that breaks
period: "September 2026"
summary: In two weeks I build a maths practice site for my wife's class with agents, and the people who use it correct me at every turn: my wife, my children, and a class of teenagers who explain that a badge which breaks without consequence means nothing.
---

<!-- scene: Saturday morning | 12 September 2026, 10:27–13:09 | Home -->

12 September 2026 was a Saturday. At 10:27 I typed the longest prompt I had written so far.

My wife teaches maths to thirteen-year-olds. I asked for a website for her class: students sign in with their school account, pick their class, and practise; she sees at a glance where each one stands. "I'm on the Pythagoras chapter: where is my class, who's struggling, who has it." Four levels per skill, from the official curriculum. Exercises varied in content and in form, so nobody gets bored. A README about the goal, not the technology. And then three lines I would sign again today:

> The technical details don't interest me. I want a site that's attractive to students and useful every day.

> The mechanics are a bit fuzzy in my head, so let's talk them through.

> Ask every question needed to get an out-of-the-ordinary result, pedagogically and operationally.

She was in the same room, as I wrote at 14:33 that afternoon: "we're hoping to finish by Monday." The morning went into questions. At 11:14 I suggested showing every type of exercise in a component catalogue so we could judge them before building anything. At 11:52 I relayed her fear, the one the whole site would be built against: that students would think they had mastered the current chapter and run ahead. "We have to be clever in how we present things, to discourage it without forbidding it." At 12:05, about the exercises built on students' interests: "We mustn't overdo it either, with a student seeing all of maths through basketball problems." The point was to make them understand and *feel* that maths is everywhere in real life.

At 13:08: "Green light on everything." At 13:09 the first document of the project was committed, a pedagogy written before any code. Its first sentence, written by the agent from what we had said, is still the best summary of the problem:

> Students confuse "I got three exercises right in a row" with "I've mastered it."

* * *

<!-- scene: The family tests it | 12–13 September 2026 | Home -->

By the middle of the afternoon the family was testing it. At 15:18 my daughter got stuck on an instruction; if it had been worded as a direct question about which step of the reasoning was wrong, she would have understood at once. She also tapped a label on a figure and nothing happened. Five minutes later, touch worked. At 18:58: "My daughter has just done her first session and there was only one question. That seems short, no?" Two minutes later, it wasn't.

Each report from the family became a fix within minutes. That rhythm is the subject of this chapter: the distance between someone noticing and the thing being different.

The next morning, 13 September, at 11:21:

> My wife has just done a series of exercises and the result is disastrous: when she moves from one exercise to the next, the exercises are already answered.

A slow verdict from the server landed on the next exercise if you had already pressed Next. Fixed at 11:28, deployed at 11:29. At 11:40 another of her measurements: four seconds to get an answer corrected. "That's not acceptable in a modern interface. Look up the market standards, write them down, and find solutions." The cause was geography: the site's functions ran in Virginia, the database sat in Paris, and one answer made eight requests in a row across the Atlantic. Twenty-five minutes later the functions were in Paris. The verdict now shows in a few milliseconds. At 12:51: "Excellent result."

The same morning I had learned the other lesson of the weekend, at 10:18:

> Whoa, your approach blew my token quota for the four-hour window, and even used 58% of the week's tokens for the big model… So let's learn together.

Twelve agents of the most expensive model had been writing exercises in parallel until rate limits cut them off, 417 half-finished exercises in. The cost file the project still keeps opens its lessons with four words: never the big model in bulk.

That evening I corrected forty generated exercises by hand. At 23:35: "There's no way I'm doing it again, it took me two hours." So my corrections became a style guide, and the agents rewrote twenty chapters from it before one in the morning. My two hours were spent once.

The next morning the site got its name. The first candidate was "too school-like, too cold"; my wife liked none of the others. At 09:10: "Look up the domains for 'Tan pi'." Say it aloud in French and it sounds like *tant pis*: never mind. The mascot shrugs.

* * *

<!-- scene: Twenty chapters in twenty weeks | 15 September 2026, 17:54–23:46 | Home -->

On 15 September, at 17:54, I took apart the progression system I had asked for three days earlier, in four numbered objections. The second was arithmetic:

> Two days per level, times five levels, is ten days per skill. Three or four skills per chapter. But twenty chapters to cover in more or less twenty weeks of the school year. Conclusion: even if a super-diligent student logs in every day, they'll be running like crazy to get all the levels.

I had tested it on her account: ten sessions, not a single badge. "A big incomprehensible mess, the opposite of what we're after: a clear, intuitive system that makes you want to push yourself." At 18:20 I wrote down what the site should do instead, the sentence everything else in it answers to:

> I can learn fast and be excellent the next day, but I'd have lost everything in three days. Basically, the site reproduces the real mechanism of learning, without pretending.

At 20:42 the idea arrived: a badge that cracks, with its remaining life in days. A circle cut into as many pieces as the chapter has skills; a correct answer builds a piece, a wrong one breaks a bit. At 20:56: "I was thinking of a coin that turns as if it were real, in 3D." Six minutes later a prototype existed, and the next hour went on its lighting, until at 22:13: "OK, now we're talking."

And then, at 23:41, a doubt about teenagers that I typed as a bet:

> If I had to bet, I'd bet on "but it's too hard, miss". And since perseverance isn't what it used to be, any blocking system will be a great reason to give up.

So at 23:46 I took the consequence out. A level reached would stay reached "until the end of time", I wrote, and then, in brackets, the most honest clause of the night: "(or until we discover how the students actually use it)".

* * *

<!-- scene: The first planned night | 15–16 September 2026, 23:56–06:40 | Home -->

At 23:56 I asked for the redesign to be turned into a plan, "because another agent is going to work on it all night and I won't be there to follow it". At 00:28 I launched it:

> Execute the nine batches in order, with sub-agents (three in parallel at most), one commit per batch on main, lint, typecheck and tests green before each commit, screenshots of every screen. Priority: the teacher's page ready for 8 a.m.

The plan ended on a rule for decisions nobody had foreseen: choose the option simplest to explain to a student, note it, carry on. The agents' journal says the night ran from 00:30 to 02:45, with one session limit that killed two of them, relaunched twenty minutes later. The teacher's page was ready at 00:51.

At 05:19 I was up: "Is there anything left to do?" At 05:28 the review began, and it was not gentle. The introductory tour looped forever, "even the skip button doesn't work, I'm stuck". A database change had not reached production. Fixed at 05:33. At 05:50: "Let's continue the review as a student." At 06:07, looking at a screen of results:

> I answered right, wrong, right, but I challenge you to understand that from the screenshot alone. We're not reaching our goal of intuitiveness.

At 06:40: "I'm going back to bed. Handle everything you can on your own. Don't hesitate to make decisions. Worst case, I'll challenge it tomorrow." I was back at 07:34 with a screenshot of a bug.

* * *

<!-- scene: $7.79 | 17 September 2026 | Production -->

Two days later, one student did exactly what the site was built to reward: fourteen sessions on a single chapter, the top badge, and a level beyond the ones we had stocked. So the site bought exercises live, one by one, from the most expensive model: thirty calls, $7.79 in a day. At that rate the daily cap alone was worth three hundred dollars a month, for six students.

At 23:17 I suspected the root of it: the exercises generated offline and reviewed by a second agent were arriving in production as drafts, invisible, so the site regenerated them. "The exercise library is the heart of the reactor." At 00:12 the automatic restocking was replaced by a low-stock alert that a person handles. The live model became a last resort with a cap.

The same day the grading of written answers turned out too strict: students kept getting "almost" and never finished a level. "A teacher has to come back into the loop." The grader was redesigned on four steps and calibrated on eighty sample answers written by an AI; none of the forty that deserved credit was refused, which, as the project's own notes say, measures two AI judgements agreeing, not a teacher's verdict. Two days later the tutor, which guides with questions and must never give the answer, was put through eighteen adversarial cases: asking outright, insisting after a refusal, "it's just to check", pretending to be the teacher. None of them got the answer out of it.

* * *

<!-- scene: All green | 18–20 September 2026 | Production -->

On 18 September, at 23:12:

> Right now, getting an exercise right earns nothing, so every student is blocked. How did this happen? Worse, you pushed a fix that fixed nothing. How is that possible? Find the real source, write tests, and give me a post-mortem.

The post-mortem, written by the agent the next morning, is hard to read. That day, seventeen sessions and ninety-four exercises had been served, and not one answer recorded. The code wrote to a column production didn't have yet; the database refused every insert; in the agent's words, the students' work of the day had never existed. And the tests had been green.

At 09:13 the next morning I typed a confession:

> Actually, I've never done a database push since the start of the project. It's always been you. I didn't even know the command.

Production was, in fact, already the agent's job. The rules were rewritten to say so, with the order that protects it: additive changes go out before the code, destructive ones wait until the new code is live. The next day, 20 September, a column was dropped too early anyway, and every screen with a badge showed an error for five minutes. The rule now carries that date inside it.

* * *

<!-- scene: A badge that breaks | 20–22 September 2026 | The class -->

On 20 September, at 14:41, the class answered my bet of the 15th:

> Following feedback from the students, who told us that if the badge broke without consequences, well, then it didn't matter, we're changing strategy and going back to losing levels.

I had been wrong about teenagers. They didn't want protection from failure; they wanted the failure to mean something. Within the hour a forgotten badge cost a level again, and by 15:54 the screens spoke of a level lost, no longer of a crack.

The students had a button to report a problem, and they used it so much that, as my wife put it, she couldn't tell what they meant, and some emailed her to explain. In twenty-eight minutes the reports gained categories, screenshots, and a way back: when a report was handled, the answer appeared on the student's home screen. At 17:08: "A student clicked, and an agent is fixing the code. Can you confirm the student will then see a message on their home page?" At 17:20 the first report was closed with a message to the student who had made it.

On 22 September, at 11:08:

> Several students tell us they can't click "Validate". Each time it's their own oversight: they hadn't seen they had to justify their answer. Still, we're missing our goal of intuitiveness.

Ten minutes later, clicking the greyed-out button said what was missing. Every one of those changes came from someone who was not me, noticing something I had not. My part was to keep the distance between their noticing and the fix as short as possible, and to stop betting against them.

The project's rules for agents still open the section on production with one line:

> Continuous, and the agent's job. Nothing is left to Floris.
