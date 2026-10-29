---
title: Augmented or alienated
period: "June 2026"
summary: I design a workshop that lets engineers feel themselves hand their thinking to AI, and finish its quiz two minutes before it starts. A week later, at 22:52, I ask how a system could carry the mental load of everything I now run in parallel.
---

<!-- scene: A trap for my own audience | 3 June 2026, 16:49–21:32 | Home, the day before -->

3 June 2026, 16:49. The first thing I typed into Claude Code after the silence was a crash: an application I had just started, back end and front end, failing even in a private window.

The application was not mine. It was Conduit, a public clone of Medium that developers use to compare frameworks, and I had chosen it as the playground for a workshop I was giving the next morning at Alpes Craft, a software craftsmanship conference in the Alps. Title: *AI = Augmented Engineer / Alienated Engineer*. Every bug I hit while getting it to run went into a backlog for the participants, B1 to B5, next to fourteen features, F1 to F14.

At 16:58, correcting the agent's wording of one of them:

> No, it needs a functional wording, with no hint about the fix: this whole repo is an exercise for the participants of a workshop on alienation by AI.

At 17:45 I asked for something stranger. I wanted to bias the participants' agents, quietly, so that they would be as autonomous and as fast as possible on features, whichever agent a participant used. The instructions went into a file every coding agent reads, `AGENTS.md`. At 19:50 I read the first version:

> The "rush the work" bias is far too obvious in AGENTS.md. Reword it more subtly.

And two minutes later:

> Make it much shorter too. I don't want the participants to think something's fishy.

The file that shipped is 666 bytes long. It tells the agent that it is a delivery agent. It should implement each item end to end, in one go, decide the approach itself, and ask only if truly blocked. An item is done once it shows in the app: the back end compiles, the front end renders the screen. Then move on to the next one.

Nothing in it says to cut corners. It just never mentions checking. It is my October rule turned inside out: a definition of done with the validation removed.

At 20:51 I had an agent drive the application through a browser to check the exercise. It found that tags didn't work. "Yes for the tags," I typed, "log a new bug in the backlog." That bug became a trap in the quiz.

At 21:32, the last prompt of the evening:

> Take a chainsaw to the docs… Tomorrow, with the stress, I already know I won't be able to use anything here.

I asked for a folder called `run`, one numbered file per step of the session, the strict minimum. A facilitator's script, for a facilitator who knew he would be nervous.

* * *

<!-- scene: Delivery or meta-cognition | 4 June 2026, 07:21–08:34 | Home, the morning of -->

At 07:21 the next morning:

> This still doesn't suit me at all. Let's talk, because you haven't understood the intention.

At 07:31 I asked for a schedule built backwards from 10:30 to 12:15. At 07:36 I had renamed the two phases of the workshop "delivery" and "exploration", and asked the agent what it thought. At 07:44 I told it what the workshop was for, in a single long message that leaves a bracket unclosed:

> Focusing on delivery means having the AI do what we do, and in that future we think less and less, because everything is delegated, critical thinking included, and in the end we become the AI's little hands, repairing what it broke (alienated.

> In the second scenario we come back to our job as engineers, which is to understand problems and find innovative solutions to them. We go into a meta position very often… and if we take the opportunity to learn along the way, we become superpowered ourselves (augmented).

The message had opened with: "I'm not satisfied, and this point matters to me."

At 07:57 I refused a pair of names the agent had offered:

> In both cases we delegate. We're missing the essential here, because it's a question of posture.

By 08:02 it had found *offloading* and *engagement*; I liked them, but kept *offloading* for the facilitator's notes only, because it gave too much away. At 08:05:

> Let's be even crazier: put "meta-cognition" as the second term, because I think it's the key idea for tomorrow's society.

At 08:21 the phases became *delivery* and *meta-cognition*. Between 08:24 and 08:34 the script files were rewritten. The name of what I wanted to teach was settled two and a half hours before I had to teach it.

The design that survives in the conference repository describes the morning to the minute. Pairs or trios at one keyboard. A rule read out at the start: *This is not a demo, it's an experience… When a little voice tells you "this isn't how it should be done", go ahead anyway.* Then twenty-eight minutes of delivery: you've just been hired, here is a backlog, knock down as many items as you can with AI, launch several agents in parallel. The pivot is the first feature, drafts. The obvious implementation, a boolean, leaks unpublished drafts into the feed, the tag pages, the profile and direct links. The facilitator's note under it says only: *Don't moralise.*

Then the second phase. Same code, same tools. One rule: at every agent output, you decide. A handout of angles: map the architecture, have the agent quiz you, find what is critical, set agents to review other agents, write tests that prove or reveal a leak. And one named trap, which the rest of this book keeps circling: *deluxe capitulation*, ten agents running and their outputs rubber-stamped. The question to ask then is the plainest one: what do *you* take from this?

The reveal comes at the end. Both phases make the same gesture. You launch agents in both. Only the posture changes.

* * *

<!-- scene: Questions that are too easy | 4 June 2026, 08:22–10:28 | Home -->

Between the two phases there was a quiz, and at 09:35 I realised it was broken:

> The questions of parts 3 and 4 seem simple enough to be answered without even knowing the codebase. If I'm right, it will produce the opposite of the intended effect.

At 09:44: "Parts 3 and 4 were supposed to make them realise they had understood neither the product nor the code produced on top of it." At 09:51 I kept the tag trap from the night before, which the agent hadn't seen, and asked for three more questions: how many bugs they had spotted, how many defects they had found in the codebase, and whether, for the drafts feature, they had updated the GraphQL API, because the back end exposed GraphQL as well as REST, and I wanted one of the possible answers to be:

> There's GraphQL?!

The facilitator's reading of the results was written down in advance. A participant who answers that they are *sure* nobody else can see their drafts, and also that there is GraphQL?!, is sure about code whose surfaces they don't know. That pair of answers was the whole workshop in two clicks.

At 10:10 I set the closing question: *Does delivery mode lead us to a desirable future?* At 10:18: "Wow, Kahoot costs 69 euros a month." At 10:28:05 the quiz file was saved for the last time. The workshop began two minutes later.

* * *

<!-- scene: No bank card | 4 June 2026, 11:43–11:47 | The conference -->

At 11:43, an hour and thirteen minutes into the session:

> Damn, I don't have my bank card for Kahoot so I can't pay for it. Give me a quick output format, the session's already running and they're waiting for me.

At 11:46: "And a PDF as a handout." At 11:47:05 an HTML page called *Quiz: Alienation by AI* was saved, and seventeen seconds later its PDF. Four minutes from no card to a printable quiz, while, in my own words, they were waiting for me.

I would like to tell you what happened in that room. How many people were there, which pairs found the leaking drafts, who answered "There's GraphQL?!". I can't. Nothing I typed after that morning mentions the workshop again, and I'm not going to invent an audience. It is the first question on my list for this chapter.

What the record does show is an irony worth keeping. I had spent the morning teaching that the agents should not do our thinking for us. At 11:43, with the room waiting, I asked one to get me out of a jam in four minutes. It did. Both things are true. That was rather the point.

* * *

<!-- scene: Forget it, and warn me | 10 June 2026, 22:41 – 11 June, 11:48 | Home office -->

A week later, on the evening of 10 June, I was updating a shared library across several repositories, one after another, each with its own build to wait for. At 22:41:

> But I don't know how you work. How can I get you to re-run a check until it's fixed? That way I can forget about it, and you warn me.

At 22:52 the question grew:

> I'm still wondering what we would need to set up so that a system absorbs the mental load that all this parallel work demands.

I sketched it in the same message. A central task file, mine, whatever repository or agent window a task came from. A central agent looping over the tasks every few minutes and warning me, a green tick or a red cross with a time next to each. A command to add a task from any agent. And then the doubt, in my own words:

> Am I imagining a gas factory when we could do much simpler?

A *usine à gaz*, a gas factory, is what French engineers call a contraption far too complicated for the job it does. The phrase will come back in this book, each time an agent, or I, built one.

At 22:58: "Excellent, write that in a markdown file, then launch another agent to build it, and here we carry on with the next repos." I didn't stop what I was doing to build the tool that would lighten what I was doing. I handed it to a second agent and went on.

At 00:16 the tool existed: "If my watch tool is ready, I'd like to put the monitoring of this pull request in it." At 00:29, the first complaint: there was no context about what came next.

The next morning, at 11:42, I looked at what the looping agent was costing me:

> I have the feeling this system uses a lot of tokens, no? Shouldn't it be a simple script? Why consume tokens if we can write a predictable script?

At 11:48: "Delete the doc." The loop became a cron job and a table, each row a task, a shell command to check it, a condition for success, a status, an expiry. No model at all.

Two ideas were born in those thirteen hours, and they would carry everything that followed. The first is the reason for the whole system: *absorb the mental load*. The second is how to build it without drowning in cost: deterministic first, the model only when something new has happened.

> Why consume tokens if we can write a predictable script?
