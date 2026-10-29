---
title: She steers
period: "16 – 24 October 2026"
summary: I build my wife a writing studio for her novel, get it wrong in a day, and understand why at 15:20 one weekend afternoon. The interface is meant to be thrown away. The book is not.
---

<!-- scene: Gunpowder | 16 October 2026, 00:01–00:07 | Home -->

Just after midnight on 16 October I had spent the evening teaching the maths site to read equations written with a stylus on an iPad. At 23:38 the agent had measured 240 real strokes and found four false positives, and I had said go. At 00:01:

> I feel we've made something nice with handwritten equations, and at the same time I'm going to bed telling myself we've just reinvented gunpowder… Can you do a full panorama of what exists, so that when I wake up you can present it to me in the best possible way?

The French say you reinvent the wheel. I say gunpowder. The agent launched three searches in parallel. Six minutes later, at 00:07, its page was ready, and its first sentence was the one I had hoped for and not quite believed: "No, we haven't reinvented gunpowder." Reading a formula written by hand was a solved problem; reading a student's working, line by line, was not, and the real question was correcting it, not reading it. Before judging anything, it said, build a bench of one or two hundred real lines.

I tell this small scene first because it is the reflex the rest of the chapter depends on. Before I build, I want to know what already exists. And when what exists is a product used by millions, I want to know whether the person I'm building for needs it at all.

* * *

<!-- scene: Temporary interfaces | 17 October 2026 | Home -->

On 17 October an agent and I wrote down an idea I had been circling for weeks. My wife writes novels. She was revising the first volume of one, and she did it by talking to ChatGPT, which worked, more or less. I wanted to build her a tool for it. Not a product. Something closer to a pair of reading glasses made to measure.

The note says it better than I can now. I imagined making dozens of interfaces like this one every week, if making and changing them became easy enough. Each would be built around one person's real work and could live a short time; the documents it produced had to stay recoverable and durable. And the flow we wanted to aim for was not the one software teams use, with a branch, a preview, a review and a release. It was four verbs: *ask, the agent adapts, try, keep or undo.*

The note also says, in a sentence I'm glad we wrote, what must not be claimed: the flow was a direction, not a feature that existed.

* * *

<!-- scene: An interactive markdown file | 18 October 2026, 12:45–15:18 | Home -->

The first version had been built over the previous days, and on 18 October, at 12:45, I reviewed it the way I would review a colleague's work, in nine remarks. The first one:

> Overall it doesn't look like a workspace. For now it's more of an interactive markdown file. I don't feel any expertise of the author's or the editor's craft in this interface.

And the one that mattered most:

> I'm afraid of altering her work without noticing. How can I test without damaging the real book, and show it to her before she takes it over?

The agent's diagnosis came thirty-seven seconds later and didn't spare itself. A feature existed in the code whose button only appeared once its data existed, which it never did. Several things the specification promised had never been built. "No real workspace… a reader that can annotate, not a writing studio." By one o'clock there was a test copy of the book, with a permanent orange banner across it: *Test copy, nothing reaches the book.*

At 13:04 I noticed the agent placing the scenes of the book by spending my wife's ChatGPT quota, and stopped it. Four sub-agents of another model placed two hundred and six scenes instead. The afternoon went on like that, fixing things. At 15:18 the agent delivered a feature I had asked for: a request applied to the whole book at once. The test was renaming a character. It produced eighty-seven proposed changes across twenty-four chapters, to be reviewed one by one, and took four minutes and forty seconds.

* * *

<!-- scene: She steers | 18 October 2026, 15:20–15:42 | Home -->

At 15:20:54:

> Oh no, that's far too long… I admit I still don't understand your proposal. Have you understood that she doesn't write the book herself, but directs, in broad strokes and in the smallest details, a ChatGPT so that it materialises what she has in her head?

I had known it, of course. But I had not put it at the centre, and neither had the agent. I had been building a tool for a writer who writes. She was a writer who directs. In the same message I asked whether we hadn't rebuilt something git already does better: a precise record of every before and after.

Forty-one seconds later:

> No, I hadn't taken in that it's ChatGPT that writes and she who directs… For someone who directs, eighty-seven cards to click one by one is the opposite of what's needed. Your criticism is right on all three points.

And, on git: "Yes, I rebuilt a worse git."

At 15:27 I added:

> No, at the moment she never types anything. She was pleased to be able to when I showed her, and it will stay marginal: she steers, the AI writes.

And then the decision, which I gave away rather than took: "If it's better for you to write a prompt and start a v2, go ahead. I'd rather that than struggle with a product that's completely botched and unstable."

At 15:28 a new repository was created. By 15:42 the same rename had been done the new way, by an agent working directly in the files of the book: forty-nine seconds instead of four minutes forty, exactly eighty-seven replacements, nothing else moved. A few minutes later I relayed her verdict on the design of the first version, which was that it looked dated, and three new directions were drawn before the hour was out.

The whole of the first version had been aimed at the wrong person. What corrected it was not a better model or a cleverer prompt. It was a sentence about how one woman works, which I knew and had not said.

* * *

<!-- scene: A gas factory | 18 October 2026, 20:58–22:42 | Home -->

The evening tried to repeat the mistake, more subtly. At 20:58, looking at screenshots of the second version:

> I can't see where the central concept of her current way of working is: she talks freely with the agent until they agree on the changes, the agent makes them, and she rereads to approve.

The agent conceded the gap and proposed a process in four phases. At 21:20:

> Whoa, no need for such a complex process… We'll put a small "send" button and it becomes a perfectly normal conversation… I feel like you're building me a gas factory, when today she uses something hyper simple in ChatGPT.

> This interface is there to make up for what's missing today: the whole book is regenerated at every exchange, and she has no way to see the changes… We're not writing the next NovelCrafter.

Nineteen seconds later: "Understood: it's simpler than what I did, and than what I was proposing." At 21:53 I described what I wanted to see, borrowing from my own trade: the diff should appear by itself in the page, the way it does in my editor while an agent is running. At 22:35 the studio had three columns: the contents, the book laid out in printed pages, and a conversation. At 22:42 the agent tested it on the real book: a question answered in thirteen seconds, a rename in twenty, a follow-up in ten, then an undo, after which the book was exactly as it had been. "I guessed nothing," it wrote.

Eighty-two minutes from "gas factory" to a studio that worked.

* * *

<!-- scene: The book stays | 19–24 October 2026 | Home -->

The next day the first version broke anyway, because I had moved my folders and its server still pointed at the old path. The agent checked: nothing she had done that day was lost. That evening I learned the other reason the old way could not last. She used one button all day, I wrote, and used up the AI plan "in far too little time". So the studio's engine moved to Claude, on my own subscription, with an agent that could only touch files, could not run commands or browse, and could write only inside the book. A question took nine seconds; a change, thirteen.

On 20 October, at 13:52, she agreed to switch. The second version took the exact state of the first, with nothing pending left behind. On 22 October, at 13:20: "She has finished her review on the v2 and moved all her work onto it. You can decommission the v1 completely." Two minutes later the first version was an archive on a disk. It had lived four days.

Between 18 and 28 October she sent the studio 199 messages, and it wrote 1,250 versions of her manuscript, each one a commit she had accepted, each one undoable. On 24 October, at 21:12:

> She has finished volume one and won't touch it again.

That is all I will say about the book itself. It is hers. What I can say is what the studio is: an interface that knows one book, one reader and one home network, and could disappear tomorrow without losing a word, because the book lives on its own, one plain text file per chapter, in a history of its own.

You are reading this in a copy of that studio, emptied of her book and filled with mine. If you see a change waiting in a margin, it is one I haven't decided on yet.

The brief that the second version was built from still has, in the middle of it, the sentence that the first version had missed:

> Nothing goes into the book without her.
