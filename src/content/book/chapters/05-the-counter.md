---
title: The counter
period: "February – April 2026"
summary: AI comes into the house through my wife's maths tests. My first question to Claude Code is not about code but about cost, and my first afternoon with it ends with me going to look for myself.
---

<!-- scene: A folder of her own | 23 February 2026 | Home -->

The first time AI did something for someone I live with, it was a maths test.

My wife teaches maths in a middle school. On 23 February 2026 a new folder appeared in my personal repositories with her documents in it: a chapter on powers, exercises, and their answer keys. Nothing in the history says how they were made, or which assistant I used; the tool whose history I can read starts a week later. What the folder says is that, from that day, her work had a place in mine.

I mention it first because it changes the stakes of everything after. A bug in a work prototype costs an afternoon. A wrong answer key costs a teacher her credibility in front of a class.

* * *

<!-- scene: The counter | 2 March 2026, 12:04–12:14 | A front-end codebase -->

2 March 2026, 12:04:51. The first start of Claude Code, as its configuration file records it.

The first session opened in a front-end codebase. At 12:09:32 I typed `/model`, to see which model I was talking to. At 12:10:45 I gave it the path of a component test and the simplest possible instruction:

> Run and fix the tests.

Three and a half minutes later, at 12:14:09, before saying anything about the fix, I asked:

> How much did that request cost?

*Combien à couté cette requête*, in French, with two spelling mistakes I would rather not correct.

Twenty-one seconds after that, at 12:14:30, I found the command that answers it and typed `/cost`.

Read today, the order of those lines is my whole method in miniature. A new tool fixes a test for me, and the first thing I want to know is not whether the fix is good. It is what it cost. Before I trust a thing, I want its price, then its speed, then its failure rate, in numbers I can check.

The counter came first. Everything else in this book that looks like method grows out of that reflex.

* * *

<!-- scene: Still the same errors | 2 March 2026, 15:52–16:33 | The same repository -->

The afternoon was less flattering.

At 15:52 I opened a new session in the same repository and asked it to repair the visual tests, the ones that compare screenshots of components with reference images. At 16:15 I came back with:

> Done, and I get this error on every test:

and four lines of error pasted underneath. "Done" means I had run something it told me to run. It hadn't worked.

Then, at 16:17:38:

> Still the same errors.

At 16:18:06:

> Still the same errors.

At 16:18:25:

> Still the same errors.

Three times in forty-seven seconds. No new information in any of them. They are the least flattering lines in the record, and I can see myself in them more clearly than in a photograph: the hand going back to the keyboard faster than the head, as if repeating the complaint might make the machine try harder.

It didn't. And at 16:33, fifteen minutes later, the tone changes completely:

> How do I see a report of the visual test results?

I had stopped asking it to fix the problem. I was asking how to look at the problem myself. That question is the end of the scene, and in a way the beginning of everything that follows: when an agent loops, more insistence is not the answer. Evidence is. Go and see the report.

* * *

<!-- scene: Line 109 | 3 March 2026, 15:23–15:58 | The same repository -->

The next afternoon I came back to the same code with a different posture.

> Explain to me what `&& derived.status === 'NOT_FOUND'` on line 109 is for.

> Why not use `recreateReport`? It looks simpler (line 118).

> I want very simple code.

Questions before edits. Line numbers. A preference stated plainly. I was no longer asking the agent to fix things; I was asking it to explain what it had written, line by line, until I agreed with it or it changed.

At 15:58:54 I typed `/cost` again.

That evening, in a personal folder whose purpose I have not recorded, I asked an agent what the repository did, and then, a minute later: "Wouldn't it be an agent orchestrator?" It's the first time the idea appears in anything I typed. It would come back, in another form, in June.

* * *

<!-- scene: Two versions of one test | 7 April 2026, 20:56 – 8 April, 00:07 | Home -->

In March I typed thirty prompts into Claude Code, over three days. In April, twenty-four, all of them in a single evening. That evening was for my wife's class.

On 7 April, at 20:56, I started a new evaluation from an existing document and four pages of other material, all of it in Typst, a typesetting language that treats a document like code. Between 22:09 and 22:28 I worked on the page the way you work on a layout with a patient typesetter:

> Decrease all the fonts by 1pt.

> I've started putting 0.7 of spacing… propagate that to the rest of the document.

> An exercise must not be cut across two pages. Can you do that?

At 22:56 the evaluation was committed. Two minutes later, at 22:58, the real problem of the evening arrived:

> I have a single evaluation, and I'd like two, to avoid copying from one desk to the next. What's the best way to go about it?

At 23:04 I set the constraints, and they are the most interesting lines I typed that spring:

> I don't want to change the order, because today it goes by increasing difficulty.

> I want the changes not to alter the difficulty… I need to keep control over the values given to the students.

> I need a summary sheet of corrections with the two versions in columns.

Then, at 23:08: "First we commit and push the current one. Then you can go." Save the known good state before letting the machine loose. At 23:15: "You seem to be stuck." At 23:18 I typed a single full stop, which is what you type when you want a stuck process to know you are still there.

At 23:54 the commit landed: two versions with automatic correction.

The file is still there. One function builds the evaluation from a subject and a set of values. There are two sets, A and B, and every number in them is written out explicitly, where a person can check it and change it. The last page is the correction sheet, in two columns, and its answers are not typed in. They are computed from the same variables as the questions, `#(varA.ex2_a * varA.ex2_x)`, so the answer key cannot drift from the test. If someone changes a value in version B, the correction changes with it.

That is what "keep control" turned into. The machine could write the layout, the duplication, the plumbing. The numbers in front of the students stayed mine, and the truth of the answers was guaranteed by construction, not by rereading.

* * *

<!-- scene: Fifty-seven days | April – June 2026 -->

After 23:18 on 7 April, I typed nothing into Claude Code for fifty-seven days. Not one prompt in May.

The silence belongs to one tool, not to the work. On 12 May I joined a new team, and my first commit in its repository, that very day, came with a rule for agents about the safety of its event store. The rules went in first, before the code.

Why Claude Code went quiet in April and came back the way it did in June, I can't tell from the traces. I know only how it came back: on 3 June, with a crash in a workshop I was preparing for the next morning. That is the next chapter.

What March left is the question I asked before any other, and the command that answers it.

> /cost
