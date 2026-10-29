---
title: The bot that learned to use tools
period: "2024 – February 2025"
summary: Leading an internal tooling team, I wrote a bot that answered restaurants in the support chat. In fourteen months it went from one call to a model to a loop with tools, a memory, and a new name in the code.
---

<!-- scene: Internal tools | January–May 2024 | The Alps -->

31 January 2024. My first commit in a repository I would commit to 765 times over the next two and a half years.

That winter I took the lead of a small internal team that built tools for everyone else in the company. Our tools were not products anyone outside would see. They were screens on a low-code platform, wired to a back end I wrote. On 27 March the back end got its first controller for that platform.

Somewhere in that spring, on 15 May according to its folder, the ChatGPT app arrived on my laptop. I don't know what I used it for. The code of 2024 shows no model at all until November.

* * *

<!-- scene: Sixty seconds | 21 November 2024, 18:30–21:59 | Home office -->

Restaurants could ask us to reimburse certain unpaid bills, under precise internal rules. The requests arrived in the support chat, and each one needed someone to read the conversation, find the bill and check the rules. On 18 November I committed a first controller for the chat tool, with a message that said exactly where I was: `fetch bills WIP`.

Three days later the bot talked to a model for the first time, and the model was slow.

The commits of that evening read like a log kept by someone holding his breath.

> 18:30 — increase OpenAi timeout to 60s
> 18:51 — force CI
> 19:00 — try 60s timeout on connect openAi
> 19:08 — rollback OpenAi config as it was
> 19:30 — try to rollback ktor-client-cio

Sixty seconds is an eternity in a chat. That afternoon another kind of bot, the one that bumps dependencies, had upgraded the network library underneath my client. At 19:30 I tried rolling it back; at 20:04 I told that bot to leave the library alone.

Then the evening turns. Once the model answered reliably, the commits stop being about plumbing and start being about the person on the other end.

> 19:59 — improve system message
> 20:11 — enforce user language response
> 20:26 — add walkout french translation
> 20:28 — adjust date/time representation
> 20:49 — push language to generateLastMessage

A restaurant manager writing in French should get an answer in French, with dates the way the French write them. The next morning, at 10:06, German. At 12:12 the currency display changed. At 12:58 the system prompt itself was translated. At 20:20 the night before, almost in passing, I had improved the logs of something called `toolCall`. The model was already being allowed to ask for things. I just didn't have a name for it yet.

* * *

<!-- scene: The prompt leaves the code | 3 December 2024, 00:13–10:08 | Home office -->

On 3 December, at 00:13, I extracted the system prompt from the code into its own place. At 02:04:

> refactor(bot): add BotLocalRun and refactor all concerned code

`BotLocalRun` was a way to run the bot on my own machine, against a conversation, without a restaurant on the other side. A small bench where I could replay a case and read what the bot said. I didn't call it an evaluation harness. It was one, a very modest one.

At 08:50 the bill the bot looked at got its total amount. At 10:08 the amount the restaurant had declared went into the system prompt, so the model could compare the two. Not a clever prompt. A missing fact.

The following day I stored a real chat conversation, as JSON, next to the code. A case to replay.

There is a question here the traces can't answer: how many requests the bot handled, and whether it ever got one badly wrong. The history shows evenings of fixing. It does not show outcomes, and I won't invent them.

* * *

<!-- scene: The tools loop | 27 January 2025, 21:18–23:08 | Home office -->

27 January 2025, 21:18. I improved the display of `BotLocalRun`, the way you clean a workbench before starting something delicate.

> 22:37 — create tool definition from handlers
> 22:38 — simplify last agent reply
> 22:49 — move recursive call to ask outside of tools loop
> 23:02 — rename toolHandlers
> 23:08 — rename MessagesRepository to Memory

Read in order, those five lines are an agent being built by hand. The bot already had handlers, small pieces of code that could fetch a bill or declare a case. That night each handler learned to describe itself to the model as a tool. The model could now answer not with words but with a request: call this, with these arguments. My code would run it, give the result back, and ask the model again, until it had nothing left to call and could finally reply. At 22:49 the recursive call moved out of the tools loop: ask, run what was asked for, ask again, from the top.

And the table of past messages became `Memory`.

The next morning, at 10:19, the bot learned to detect a tool call from the message rather than from the choice (I misspelled it "tollCalls" in the commit). At 10:33 the tools were injected from outside, which meant the loop no longer knew which tools existed. It just ran whatever it was given.

The same day, 27 January, the Claude desktop app appeared on my laptop. I mention it because the dates sit next to each other, not because one caused the other. I don't know that it did.

* * *

<!-- scene: Agent | 30 January – 6 February 2025 | Home office -->

On 30 January, at 16:14:

> feat(bot): add interface Message to decouple from OpenAi

At 17:27 the vendor moved behind an interface of its own, into a corner of the code meant for things we plug in rather than things we are. The model became replaceable. Nothing says I had another one to plug in. The commit says why it was done anyway: to decouple. The bot's rules, its tools and its memory would no longer know whose model they were talking to.

Twenty months later, rebuilding the tools around my own work, I typed nearly the same thought, in French, at 19:23 one weekend evening:

> We're moving from instrumentation hidden inside each Claude Code to a system above all of that, not tied to Claude Code or opencode or Anthropic.

Not tied to any vendor, including the one whose tools I use every day. The instinct was already there in a Kotlin interface in January 2025.

On 3 February, late, the client that wrapped the model was built differently, from a bean instead of a name. At 22:52 I renamed it.

`AiClient` became `Agent`.

On 5 February an upgrade of the OpenAI client library was rolled back. On 6 February the code got an `AgentRepository` and a route to list agents. Plural. In our internal platform, a console would show them: their model, their prompt, their tools, their history.

In March the agent's flow got its own entry point under a provisional name, `walkout2`. In October I renamed it to the plain word: the provisional version had become the only one. By then I had agents in my editor and in my CI.

But in February 2025 the loop was still something I wrote, one tool at a time, at night. The machine had learned to use tools. I had not yet learned to let it use mine.

> refactor(bot): rename AiClient to Agent
