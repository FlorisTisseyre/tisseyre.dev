---
title: Six repos in three days
period: "July – December 2025"
summary: The same chore passed through an agent in six repositories, agents wired into the CI at one in the morning, and a first definition of done written for a machine. Then others start writing rules too, and December goes silent.
---

<!-- scene: The same change, six times | 28–30 July 2025 | Six repositories -->

28 July 2025, 13:59.

> chore: migrate from kotlinOptions to compilerOptions (Augment)

Every engineering team has chores like this one. A build tool deprecates a setting; every repository that uses it must move to the new one; nobody wants to do it, because it is boring, and nobody can skip it, because one day the old setting will stop working. It is the kind of change you put off until it hurts.

At 18:49 the same commit message appeared in a second repository. At 19:31, a third. The next morning at 11:19, a fourth. On 30 July at 09:15, a fifth; at 17:03, the sixth. Six repositories, six pull requests, three days.

Each message ends with the same word in brackets. Augment was the agent I used that summer, and those brackets are the first time its name appears in my commit history: in the title, where anyone reading the log would see who had done the work.

What I did during those three days, the history doesn't say. Read each change, presumably; run the build; open the pull request; wait for a colleague's review. It shows only the result: the same chore, moved from one repository to the next at the speed of review. That was new. A chore like that used to mean either a dull day in each repository or a script someone had to write, test and trust.

* * *

<!-- scene: One in the morning | 26 September 2025, 00:50–17:38 | The payment platform -->

In the summer I had moved to the team that runs the payment platform. On 26 September, at 00:50, I optimised the imports of a whole project. At 00:52:

> chore(augment): add settings for remote agent

At 01:13 the settings were adjusted. At 01:15 the dependency bot's upgrades got an automatic fix by an agent. At 01:25, the same for the other dependency bot. At 01:26, a weekly formatting pass, by an agent. Then, presumably, I slept.

At 09:30 the morning picked up where the night had stopped: an agent you could summon on demand to fix something. At 09:47 it was given web search. At 10:25 and 10:34 it moved to other machines; at 11:20 it got the right secret; at 11:36, the variables it needed to fetch our private packages; at 15:43, Java on its virtual machine. At 17:38, a dependency upgrade was reverted.

Seventeen commits in one day, and almost none of them changed what the payment platform did. They changed who could work on it. In my history, until that day, agents had worked while I sat in front of them. That day they started working in the CI: on a schedule, when a dependency changed, when someone asked, while nobody was watching.

That is a sentence I would now write with more care. "While nobody was watching" is exactly the problem I would spend 2026 on.

* * *

<!-- scene: Done means green | 15 October 2025, 12:30 | Another repository -->

On 15 October, at 12:30, I committed a second kind of rule, in French, in the folder of rules the agent loaded. Its title was "Validation process for changes". It begins:

> Before considering a change as finished, it is imperative to validate the following three steps, in order.

A full build. The tests concerned by the change. And a test of the project's coding rules, which checked things a careful reviewer would have checked by eye: no generic exceptions, no printing to the console, no injected fields, no currency written into the code. It ends:

> A change is considered finished only when these three validations pass. Don't move on to the next step (commit, pull request, etc.) until they do.

The first rule, in May, had told an agent where to look. This one told it when it was allowed to say "done". What finished meant was no longer said in a chat and lost; it was written down, for the next agent, whether or not I was there.

It is a modest file. Build, test, rules. But it is the oldest ancestor of everything in the last chapters of this book: the agent does not decide alone that its work is good. Something outside it has to turn green first.

* * *

<!-- scene: Every tool | October – November 2025 | The laptop -->

That autumn I kept trying everything else too, and the laptop kept its diary. On 1 October the ChatGPT app grew its first Codex environments. On 12 October a folder appeared for Goose, an open-source agent. On 21 November, one for Gemini's command line. None of them left a story behind, only a birth date.

Two other first commits from those weeks are mine. On 20 October, a small native app for my Mac that crops the screen, nothing to do with work. On 28 October, a dashboard to follow deployments at work, whose design, says a commit of that very day, was aligned with something called `personal-cockpit`: an earlier tool of mine I can no longer find. If the system in the second half of this book has ancestors, they are probably there. The record stops at that name.

* * *

<!-- scene: Not alone | December 2025 – February 2026 | The company's repositories -->

Much later, an agent of mine went through the history of every repository I had on my laptop, looking for the first files written to instruct agents. The first three were mine: the four lines in May, the agent's settings in September, the validation process in October.

The fourth was not. On 15 December 2025 a colleague committed a folder of agent settings to another repository. On 22 December, rules appeared in two more repositories, from other hands. In January and February 2026, files for agents by other authors arrived on six different days.

I want to tell this carefully, because it is easy to tell it wrong. Being first is not an achievement. It is usually an accident of curiosity and timing. What matters in those dates is the second half: by the spring, I was no longer the only person in the company writing rules for machines. Whatever I had been doing alone in the evenings had become something a team did.

* * *

<!-- scene: Silence | December 2025 -->

And then December 2025, in my own history, is empty. Not one commit in the company's repositories that month: 148 in November, 35 in January, none in between.

I'm not going to invent a reason. The log doesn't give one, and a book made from traces has to accept that some months leave none. It is on the list of questions at the end.

What the autumn left behind is the October rule, and it is worth reading once more, slowly, because I would spend the following year building machines around that one sentence:

> A change is considered finished only when these three validations pass.
