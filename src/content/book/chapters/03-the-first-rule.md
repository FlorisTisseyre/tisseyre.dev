---
title: The first rule
period: "January – May 2025"
summary: Ten days of installing every assistant on the market, a morning of commit messages in a voice that isn't mine, and a prototype built in four days, with the first instruction I ever wrote for an agent.
---

<!-- scene: Ten days of installs | 27 January – 5 February 2025 | The laptop -->

The laptop keeps a diary I never meant to write. Every tool leaves a folder behind, and every folder has a birth date.

On 27 January 2025, the day the bot got its tools loop, a folder for the Claude desktop app appeared. I note the coincidence of dates; I don't know that one had anything to do with the other. On 29 January, an extension for GitHub Copilot's chat, inside Cursor. On 30 January, Cline, inside VS Code: an assistant that did not only answer, but opened files, ran commands and changed code on its own, step by step, asking before each one. On 5 February, Copilot itself, inside Cursor again.

Four assistants in ten days, in three different editors. I don't have a single note that says why. It was the week the whole field seemed to move at once, and I can only report that I moved with it. Whether I had a new reason, a new machine or just a new impatience is a question I've left for later, with the others.

What I can show is what those ten days did to the work.

* * *

<!-- scene: A different voice | 30 January 2025, 10:06–16:14 | The bot's repository -->

The bot from the previous chapter kept its memory in the support chat itself: its past messages were read back from there. On the morning of 30 January a fast in-memory store was tried instead.

Here are the commit messages of that morning, as they stand in the history.

> 10:06 — feat: add endpoints to test Redis
> 11:57 — feat: enhance Redis test endpoint with TTL support
> 12:14 — feat: implement RedisMemory class for chat message storage and retrieval
> 12:29 — fix: switch back to IntercomMemory
> 15:22 — feat: implement Message and MessageMapper interfaces for chat message handling

And here is the next one, at 16:14, the one from the end of the last chapter:

> feat(bot): add interface Message to decouple from OpenAi

Read the two side by side. Mine are short, lowercase, scoped in brackets, slightly misspelled. The morning's are longer and more formal; they say "implement", "enhance", "for chat message storage and retrieval". They sound like the commit messages agents write.

I can't prove who wrote them. Cline arrived on my laptop that same day, and the history doesn't say who was typing. It only says that those five lines don't sound like the rest of it. If an agent wrote them, that morning is the first time an agent wrote code in my name and signed it in its own style, and the fifteen minutes between 12:14 and 12:29 are the first time I threw an agent's work away.

By 17:36 the bot used the new memory anyway, in a commit worded the way I word things.

* * *

<!-- scene: Edges | March 2025 | The laptop -->

Some traces have no story attached. A configuration file says my account received its first Claude Code token on 9 March 2025. Not a single prompt of mine survives from that year; the history I can read starts a year later, almost to the day. On 28 March a Windsurf folder appeared. On 14 May, a first project inside the ChatGPT app.

I keep these lines because a memoir built from traces should show where the traces are thin. 2025 is the year I tried everything. I only have the receipts, not the reviews.

* * *

<!-- scene: Twenty-five commits | 13–16 May 2025 | A prototype -->

On 13 May, at 15:33, I created a new repository for a prototype: a menu you could talk to. You would say what you felt like eating, and it would recommend dishes from a real restaurant's menu and tell you why.

At 16:03 it called the real menu API. At 17:22 the message improved. At 18:56 a sample of the menu data went next to the code, something concrete to read.

The next day reads like a product taking shape in public, one decision per commit.

> 10:51 — from introduction to recommendationIntro
> 11:03 — introduce "justification"
> 18:57 — add calories
> 19:03 — improve picture gradient
> 20:23 — make price optional
> 21:27 — add a timer to make the user wait
> 22:00 — "Enter" on keyboard run the search
> 22:09 — add suggestions
> 22:43 — add human error messages
> 23:01 — waiting text on two lines

"Justification" is the one I would underline. A recommendation without a reason is a guess; with one, it's an argument the customer can accept or reject. "Human error messages" is the other: when the model failed, the screen should not show a stack trace to someone who only wanted dinner.

On 16 May, at 11:42, the last commit removed some dots. Twenty-five commits in four days. Who asked for the prototype, who saw it, and what became of it, the repository doesn't say. It is one of my open questions.

* * *

<!-- scene: Don't run it | 14 May 2025, 21:42 | A prototype -->

Between "add a timer to make the user wait" and "display picture in 16/9", at 21:42 on 14 May, there is a commit that changed nothing in the product:

> chore: add .clinerules to specify to not try...

It added a file called `.clinerules`. It holds four lines. As far as I can find, it is the first instruction I ever wrote down for an agent, rather than typing it into a conversation and losing it.

The rule implies the evening it came from: an agent changing the screen, then trying to check its own work by starting the project, when the project was already running in the background on port 5174. How many times that happened before I wrote it down, I don't know. Whatever the count, the correction went into a file the agent would read every time, instead of into a conversation that would scroll away.

A rule like that is a strange thing to be proud of. It's not clever. It's not even about the product. But look at what it asks for. Don't touch what is already running. Go and look at the real thing. Check the visual result of your change where a person would see it.

Seventeen months later, the agents I work with have to bring screenshots of every screen they touch before anyone reads their code. I didn't know that in May 2025. The rule did.

> When testing the visual result of your change,
> don't try to run `yarn dev`,
> the project is already started in the background,
> so just go to http://localhost:5174
