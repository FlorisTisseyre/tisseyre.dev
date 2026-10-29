# The book in /demos/atelier

Everything the atelier shows comes from this folder, read at build time. Write here, never in `src/demos/atelier/`. A broken reference fails `yarn build` with a message naming the file and the fix.

## Two languages, French first

The book exists twice, as a whole: `fr/` is the source, `en/` its translation. `/fr/demos/atelier` reads `fr/`, `/demos/atelier` reads `en/`; a language without its `book.json` shows the other one, with a badge. Both folders hold the same files under the same names, so a chapter keeps its id in both languages (ids stay the English slugs the book was born with).

Write in `fr/`. A commit touching `fr/` (except `history.json`) runs the translator like any French text of the site (`.githooks/translate`, `.claude/skills/translate`): `src/content/book/i18n.mjs` declares the book's units to `scripts/i18n.mjs`, one whole file each, `book/chapters/<id>` and `book/<name>` (`yarn i18n:status` lists them). Writing the French of a text whose English already exists: `yarn i18n:lock --adopt` in the same commit, as for the rest of the site.

The French was translated from the English on 29 October 2026 and became the source the same day; the English written on the night of 29 October was moved from `chapters/` to `en/chapters/` with `git mv`, and its history follows the move (see below).

## Files

In each language folder:

| File | What it holds |
|---|---|
| `book.json` | Title page and names |
| `chapters/NN-slug.md` | One chapter per file, Markdown |
| `characters.json` | Character sheets |
| `plot.json` | Plot summary and dated key moments |
| `proposals.json` | Changes the agent proposes, waiting for the reader to accept or reject |
| `dialogue.json` | The conversation that wrote the book, replayed in the right panel |
| `history.json` | Generated from git by `build-history.mjs`, never edited by hand, never translated |

A chapter id is its file name without `.md` (`01-first-contact`). Every `chapter` field below is such an id.

## book.json

```json
{
  "title": "The Long Conversation",
  "subtitle": "A memoir of learning to work with AI, 2023 to now",
  "author": "Floris Tisseyre",
  "epigraph": { "text": "…", "source": "…" },
  "voices": { "author": "Floris", "agent": "Claude" },
  "placeholder": true,
  "historyFrom": "2026-11-01"
}
```

`epigraph` is optional. `voices` names the two sides of the dialogue. `placeholder: true` shows a "Placeholder book" badge: remove it when the real text is in. `historyFrom` (optional ISO date) leaves older commits out of that language's history, e.g. the placeholder versions; a chapter created before that date and deleted after it is left out too.

## chapters/NN-slug.md

`NN` is the reading order (`01`…`99`), `slug` is lowercase `a-z0-9-`.

```markdown
---
title: First contact
period: "2023"
summary: One or two sentences, shown in the Plot view.
---

<!-- scene: A window that answers | March 2023 | Paris -->

First paragraph. *Italic*, **bold**, `code`.

— A line of dialogue, set without indent.

> A quoted prompt or message,
> line breaks kept.

* * *

### A subheading

![Caption](/demos/atelier/book/figure.png)
```

Front matter: one `key: value` per line, values on a single line (quote them if they contain `:`). `title` is required; `period` groups chapters in the Plot strip and shows above the title.

Body: paragraphs separated by a blank line. Supported: `*italic*`, `**bold**`, `` `code` ``, `— ` dialogue, `> ` quote, `* * *` scene break, `###` subheading, image on its own line (file under `public/demos/atelier/`). Nothing else (no links, no lists, no HTML).

Scene markers `<!-- scene: Title | date | place -->` are invisible in the text; their title shows in the page margin and in the contents (date and place optional).

## characters.json

```json
[
  {
    "slug": "narrator",
    "name": "Floris",
    "aliases": ["the narrator"],
    "role": "the narrator, a software engineer",
    "summary": "Who he is when the story opens.",
    "evolution": "From testing the machine to building the rules it works by.",
    "traits": "Distrusts shortcuts; asks for proof.",
    "links": [{ "slug": "agent", "text": "the agent he works with" }],
    "arc": [{ "chapter": "01-first-contact", "text": "tests the tool with a question he can check" }],
    "portrait": "/demos/atelier/portraits/narrator.png"
  }
]
```

Required: `slug`, `name`, `role`. Presence per chapter is counted from the text (name and aliases, case-insensitive): choose aliases the text really uses. `links[].slug` must be another character.

## plot.json

```json
{
  "summary": "The whole story in a few sentences.",
  "events": [{ "date": "2023-03", "title": "The first question", "text": "One line.", "chapter": "01-first-contact", "intensity": 2 }]
}
```

`date` is `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. `intensity` 1–3 sizes the dot in the timeline. Each event counts as one key moment of its chapter.

## proposals.json

```json
[
  {
    "id": "p1",
    "chapter": "01-first-contact",
    "turn": "t8",
    "before": "and waited to see whether the machine would bluff.",
    "after": "and waited, arms crossed, to see whether the machine would bluff.",
    "rationale": "Give the reader his posture: he is testing, not asking."
  }
]
```

`before` must be an exact substring of the chapter as committed (same punctuation, same quotes, inside one paragraph or spanning several with `\n\n`). If it can't be found, the atelier says so and offers "Set aside", as the real one does. Two proposals must not overlap. `turn` is the agent turn that proposed it (optional); the author turn before it becomes the title of the version created when the reader accepts. Keep 2–4 proposals, small and clearly better or debatable: visitors will try them.

## dialogue.json

```json
[
  { "id": "t1", "who": "author", "date": "2026-11-02T09:12:00+01:00", "text": "…", "context": "01-first-contact" },
  { "id": "t2", "who": "agent", "date": "2026-11-02T09:13:05+01:00", "text": "…", "durationMs": 65000, "proposals": ["p1"] }
]
```

`who` is `author` or `agent`. `text` allows paragraphs (blank line), `**bold**`, `*italic*`, `` `code` ``. `context` (optional) is the chapter the author was looking at. `proposals` lists the ids this turn proposed.

## history.json: the real history

The History view is the git log of the language's `chapters/`: one commit touching a chapter = one version, with its date, message and the text before and after (each text stored once, by git blob). `fr/history.json` holds the French versions (the translation of 29 October, then every French edit), `en/history.json` the English ones (the night's writing, then each translation). `build-history.mjs` follows the English back to its first folder (`LEGACY`: `chapters/`) and leaves the move itself out: the same text in another folder is not a version. To make it true and readable:

1. Commit chapter changes on their own, one intent per commit. The subject is the version's title (a conventional prefix like `docs(book):` is dropped): write it as the request, e.g. `docs(book): cut the opening paragraph in two`.
2. Link a version to the agent turn that made it with a trailer line in the message body: `Dialogue: t4`.
3. Regenerate, then commit the result separately:

```sh
node src/content/book/build-history.mjs     # both languages
git add src/content/book/*/history.json && git commit -m "chore(book): history"
```

The translator does it after translating a chapter (`yarn i18n:commit "book history"` commits the two files as `chore(book): history`). The script needs the full git history: it does nothing in a shallow clone (CI, Vercel), so `history.json` must be committed. Merge the branch without squashing, or the versions are lost. The script is not run by `yarn build`; adding `"prebuild": "node src/content/book/build-history.mjs"` to `package.json` is safe (no-op when shallow).

Reverting, accepting and rejecting in the page happen in the visitor's browser only; nothing is written back.
