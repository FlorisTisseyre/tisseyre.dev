---
title: Engineer, not coder
period: "June – August 2026"
summary: A summer of rules learned by repetition: measure the tokens, give the agent and me the same output, commit on main and let me push, roll everything back when it goes wrong. At the end of August I write down who I am in five words.
---

<!-- scene: Very disappointing | 12 June 2026, 11:33–13:34 | Home office -->

June ended with 758 prompts, against none in May. Something had switched on. The prompts of that month are less about what I wanted built than about how I wanted to work, and many of the rules I still work by were first typed in them, usually in irritation.

On 12 June I tested whether a script could replace part of an agent's daily work. I designed the test myself, at 11:33: set the day's work aside, note the consumption, run an agent with a blank context and a single instruction, note the difference, then have *another* agent compare the quality of the two results. The one doing the work would not be the one judging it.

At 12:13:

> It's done: 7,700 tokens for the new one against 7,400 for the old one. Very disappointing.

At 13:34:

> Ah damn, no, the authentication wasn't right.

The script had silently fallen back to the expensive path because a login had expired. The "failure" was a flaw in the measurement. I asked for the script to stop dead when that happened, "so I don't burn tokens for nothing", and wrote that I would try again on Monday. A week later the new way was measurably cheaper and became mandatory.

The scene is the measuring reflex catching itself. The first number was wrong, and I only knew because I had built a way to check it.

* * *

<!-- scene: The same output for both of us | 14–21 June 2026 | Home office -->

On 14 June, at 21:02, I asked for a version of the build tool's test output made for agents: only the failing tests and the reason, no other noise. At 21:53 I added the condition that mattered most:

> Exactly the same output as the sub-agent. That way… I can see if there's noise… or if information is missing.

If the agent and I read the same thing, I can judge what it is working from. I asked for a raw mode to see the original, for duplicate failures with the same root cause to be merged, and for a count of the tokens saved. The next morning, for the front ends, I asked the agent to break the code on purpose:

> Don't hesitate to create temporary errors in the code and the tests to see how the errors come out.

Over the following week the small tools came one after another. On 17 June a command line for the ticket tracker, because "I'm trying to reduce token consumption by every means possible". On 18 June a tool that draws the shape of a file, about which I typed "even if I have to do a large part by hand", then asked for serious published evidence of real impact before adopting it, then "I don't want skills any more", only scripts. On 21 June, after a morning chaining calls to a monitoring service through a JSON parser:

> I feel like I've reinvented the square wheel.

I didn't throw it away. "I'll let the idea make its way." Some ideas need a few days in a drawer before you know whether they are any good.

* * *

<!-- scene: Fifty-one gigabytes | 12–19 June 2026 | The laptop -->

That same week I tried to run coding agents on my own machine. On 12 June:

> What's the most relevant model I can run on an M5 Mac with 32 GB of memory for coding agents?

The idea was sound. Some work isn't urgent: refactoring, security fixes, code analysis, test coverage. "If it's very slow but good quality… I let it run in the background, even all night." The paid models would stay for the work that counted.

On 14 June: "I tried qwen3-coder-next but it uses 51 GB of RAM." Then: "Explain to me what quantisation is." On 19 June, the verdict, in practice if not in words: the models I had installed were "not really usable, because when I work I have several IDEs and several tabs open… which hugely limits the RAM available". I asked for the RAM each model needed to be written into its name, so I wouldn't have to remember it. Later that day the local models would answer only with an end-of-message token, and nothing else.

I don't record giving up. I just stop mentioning them. A week of curiosity, one useful lesson about memory, and a tool to restart a local server that nothing in the record uses again.

* * *

<!-- scene: You commit on main, I push | 22 June – 8 July 2026 | Several repositories -->

This is how a rule is born in my system. The record of those two weeks shows it better than any principle I could state.

22 June, 08:15:

> Where does this mandatory pull request rule come from? I don't want it.

08:19: "I want you to make commits on main, and then I review them and decide to send them." 08:20: "How do we make sure your mistake doesn't happen again?"

25 June, 10:01: "No, the build is red on main, you didn't wait long enough." 10:05: "Will you be able to remember that in future? Maybe in my personal CLAUDE.md." At 12:23, once more:

> No, I don't want a PR. You commit on main, I push. Update your instructions so that you never go against my instructions again.

On 7 July I refined it into the rule I still have: trunk-based by default, and ask me whether I want a branch only for sensitive work, because "the branch lets a colleague do a real review before it goes into main". On 8 July, at 14:37, the agent made a branch I hadn't asked for:

> No, I don't want a branch, stop doing that. I want you to forbid git push by global config, even on a branch.

Said once in a chat. Said twice, written into a file. Said a third time, turned into a mechanism the agent cannot get around. Many of the rules that matter to me went through those three stages, and most were born of the same sentence: how do we make sure this doesn't happen again?

Two days later I asked for the opposite of delegation. I wanted to make a change myself and learn the code as I went:

> I'd like to make the changes myself, so I'd like you to guide me… I want to do baby steps in TDD, and be able to commit and have my colleague review it.

At 15:49 that afternoon: "Sorry, but I don't see the Controller as the first step. Is it me who's missing something, or you?" Still an honest question. I didn't assume it was the machine.

* * *

<!-- scene: Roll back everything | 10–14 August 2026 | A partner integration -->

In August I took over a partner integration I hadn't written, with a colleague away on leave. On 10 August:

> I'm not the author of this code, so I'd like you to guide me through the analysis: what's done, where it is, and what's left to do.

And at 13:37: "What can I move forward without ambiguity?"

The next day the agent moved forward with plenty of ambiguity. At 17:52 on 11 August:

> I'm not at all comfortable with the approach in the code, and I expected us to discuss it before you made implementation choices yourself… why does your code have fallbacks?

By 18:10 it had changed a production configuration in a syntax none of our dozens of back ends used. "So either we find another way that doesn't change the prod config, or we drop it." That was the last prompt of the day.

12 August, 09:48:43, after a night on it:

> Right, nothing's right. Roll back everything and let's start again, one step at a time, together.

At 09:57: "We start really small… we don't over-document… Give me a summary before you touch anything." The afternoon went into names: why `SshjFeedUploader` and not `SftpFeedUploader`, why `PublishFeeds` and not `UploadFeeds`, and then: "Sorry, I hadn't seen there was a usecase folder." At 16:31: "A much smaller step… a basic unauthenticated HTTP call."

On 14 August the commits were split into the pieces they should have been, and I wrote, for the record, "remember we always take a baby-step approach from now on". The feature was reported live about ten days later.

Rolling back is not a failure of working with agents. It's the cheapest thing in the world, if your history is clean. What cost me was the day before, when I let the agent run ahead of a decision that was mine to make.

* * *

<!-- scene: Five words | 24–25 August 2026 | Home office -->

On the evening of 24 August I was putting into words, in a file of my own, how I work. At 19:50 I typed the sentence I had been circling all summer:

> I want to assert my posture more: I'm an engineer, and as such I find and implement concrete solutions to problems. I use AI to amplify my engineering.

And moments later, shorter:

> I'm an engineer, not a coder.

The next day, at 17:11, I read what had been written from it and didn't like it at all: "I want a positive posture, forward-looking, full of drive and energy." A sentence that begins with "not" defines you by what you refuse. At 18:27 I tried again: an engineer who solves concrete problems with pragmatic solutions, with agents as "an amplifier of that approach". The version that stayed is shorter:

> I'm an engineer: I turn real problems into solutions that work. Agents multiply their reach.

The document also gained a rule of vocabulary I have kept: say "the agents", not "AI". It is more precise, and it says I use them rather than talk about them.

At 18:59, rereading how I had described my own work, I saw the gap:

> I realise, telling you all this, that my experience is full of technologies but not very precise about the achievements and the business value delivered… we'd reorient it the way a product engineer would.

Eight minutes earlier, at 18:51, a new file had been created to hold all of it, described in its commit as the "single source of truth". It still is.

Five words, "an engineer, not a coder", gave this book its title, and I have just admitted I asked for them to be rewritten in the positive. Both versions are true. The negative one is how I first said it. The positive one is what I do.
