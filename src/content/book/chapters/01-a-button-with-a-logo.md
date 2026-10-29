---
title: A button with a logo
period: "2023"
summary: The first model I shipped was a button that suggested a reply to a customer review. The week before, I had spent three nights hand-tuning a rule to 99.91 percent.
---

<!-- scene: Thirty sentences | 23–28 March 2023 | Home office, the Alps -->

I cannot tell you when I first typed a question into ChatGPT. Nothing I kept from that winter says, and I would rather leave the page blank than furnish it with a memory I don't have.

What I can tell you is what I was doing the week before a language model first appeared in my work, because git remembers it to the minute.

I was cleaning names. I had been an engineer for eighteen years by then: telecoms, the information system of a steel plant, agile coaching, software craftsmanship consulting. In 2021 I had joined a Paris scale-up that builds software for restaurants, and I worked for it from home, in the Alps. That March I was on a small screen that offered a customer, once the bill was paid, a short message to leave for the person who had served them. The name of that person came from the restaurant's till, typed by whoever had set the till up. Nicknames. Initials. A shift glued to a first name.

On 23 March, at 10:55, I committed a first version of a function that cleaned those names. At 19:01 I added a dataset to test it against. At 23:29 I tried a hand-made approval test. The next evening the commit messages start to carry a score.

> 22:47 — up to 99.32%
> 23:38 — up to 99.59%
> 00:08 — up to 99.87%
> 00:44 — up to 99.91% of correctness

At 01:08 I made the test easier to read and went to bed. The rules were mine, one by one: drop the digits, keep the nickname, discard the am and the pm. Every tenth of a percent had a cause I could point to.

On 28 March the screen learned to suggest a message even when it had no name to work with. I wrote the suggestions myself. Thirty of them, in English first, then in French, and the screen picked one at random.

Thirty sentences written by hand, picked at random. Two days later I would ask a machine to write sentences of its own.

* * *

<!-- scene: The logo | 30–31 March 2023 | The merchant back office -->

On 30 March, at 11:05, I committed one file. It held a single line, an SVG: the OpenAI logo.

The restaurants we served could read their customers' reviews in a back office and answer them. Answering a review is a small, delicate piece of writing that nobody in a restaurant has time for. At 14:39 the commits say the "generate reply" button was plugged into the code that fetched the reviews. At 14:56: `gpt button as first one`. The button with the logo went to the front of the row.

I was not alone at the keyboard. Those commits carry a colleague's name next to mine, and one of them a second colleague's, which is how I know we were pairing that week. Whose idea the button was, and what prompt sat behind it, the history does not keep. I have a question about it written down at the end of this book.

The next morning, 31 March, I touched it three more times. At 10:04 the reply got a better design. At 10:33 the button got a loading state, because the machine took long enough that a person needed to see it was thinking.

In between, at 10:07, I renamed it.

`generateReply` became `suggestReply`.

Read today, that rename is the most interesting thing I did that week. The machine would not answer for the restaurant. It would propose, and a person would read, change and send. Nothing says it was decided as a principle. It is just there, between a design fix at 10:04 and a spinner at 10:33.

Look at the two weeks side by side and the contrast is almost comic. Three nights to move a rule I wrote myself from 99.32 to 99.91 percent, measured on a dataset I built. Then, in an afternoon, a button that wrote whole paragraphs, measured on nothing at all. If I noticed the contrast, I left no trace of it. It took three years, and a great deal of measuring, before it became the question I ask about everything.

* * *

<!-- scene: For ops only | 4–7 April 2023 | The merchant back office -->

The button was not enough. Five days later I wanted the model to read all of a restaurant's reviews at once and say what the place was good at.

On 4 April, at 18:11, I added a library that draws trees. The idea, as far as the code shows it, was to lay a restaurant's strengths out as branches. On 5 April, at 16:54, the experiment went live in the back office, with a commit message that promised it was "for OPS only": our operations team would see it, the restaurants would not.

At 17:08, fourteen minutes later:

> fix(reviews): rollback as it is visible by everyone

My first incident with a model in production had nothing to do with what the model said. The analysis was simply in front of people it was not meant for. The thing that failed was the oldest thing in software: who sees what.

I came back two days later. On 7 April, at 11:23, the analysis got its own endpoint, out of the way. At 11:59 it went into a card. At 12:06 the card got a loading circle; at 14:48, a French translation; at 14:51, a better label.

The tree had become a card. Smaller, plainer, scoped. I did not know then that, three and a half years later, I would ask the agents I work with to stop writing me paragraphs and to put cards in front of me instead. In April 2023 the tree was simply gone, and the card stayed.

* * *

<!-- scene: Folders on a laptop | June–December 2023 | The Alps -->

The rest of 2023 is not in git. It is in the creation dates of folders on my laptop, and I want to be honest about how little a folder's birthday says. It says "not before". It does not say what I thought, or how long I kept the thing.

On 13 June a configuration folder for GitHub Copilot appeared: the assistant had been installed in an editor. On 3 November a Hugging Face cache appeared, which means I had downloaded a model to run on my own machine. On 17 November Cursor was launched for the first time. Four days later, on 21 November, it opened its own tutorial folder, `.cursor-tutor`. Between Christmas and New Year, on 29 December, Ollama arrived, and with it the first models I ran entirely at home, with the network off if I wanted.

I don't know whether the Copilot licence was mine or my employer's. I don't know what I asked the local models, or whether any of them impressed me. These are open questions too.

The count I do have is the commits: 441 that year in my employer's repositories, more than three times the year before. A commit count measures time spent, not value. It tells me only that 2023 was a year of writing a great deal of code, and of trying, in the margins, every new tool that promised to write some of it with me.

That was what AI was for me in 2023: a feature I shipped and a set of tools I installed. Not yet a way of working. There was no rule yet, nothing I had told a machine to always or never do.

There was a rename.

> refactor(reviews): rename generateReply to suggestReply
