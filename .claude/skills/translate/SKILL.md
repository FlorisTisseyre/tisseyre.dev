---
name: translate
description: Bring tisseyre.dev's English up to date with its French source, in one unattended run, and commit the English. Launched by the commit hook (.githooks/translate) after a commit that touched French; also by hand ("translate the site", "traduis le site"). French is never touched.
tagline: Traduire le site en anglais
---

# translate — English follows the French

tisseyre.dev is written in French; English is derived. You translate every unit `yarn i18n:status` reports as behind, in one run, and commit the English on the current branch. Nobody reviews your English before it ships: on `main` the commit deploys to production.

## Rules

- **Never edit a French file** (`src/i18n/fr.ts`, `src/content/**/fr.mdx`, `src/content/receipts/*/fr.ts`, `src/content/book/fr/**`), even to fix a typo. Something wrong in the French: say it in your last line.
- **Translate the French as committed at REV**, never the working tree: Floris may be writing French right now. REV is the commit your prompt gives; by hand, `REV=$(git rev-parse HEAD)` once at the start. Use `--rev $REV` for every status and lock; never `--rev HEAD` again later (HEAD can move while you work, and its new French is the next round's).
- **Stay on the branch.** No push, checkout, switch, reset, rebase, stash, merge, pull. `echo $TISSEYRE_TRANSLATE_BRANCH` (when set) is where you commit.
- **One run translates everything behind.** No partial commit, no question: nobody will answer.
- **Commit only through `yarn i18n:commit "<what>"`**: it takes English files, the glossary and the lock, nothing else, so French someone is writing stays out, and its message (`i18n: translate …`) is the one the hook ignores.

## Floris's voice in English

Direct, concrete, short sentences. First person, active voice. British spelling (prioritise, behaviour, optimisation), as the existing English. Plain words over jargon; no marketing, no filler, nothing added or dropped: same claims, same numbers, same order, same hedges. Keep the rhythm of the French but write the sentence an English speaker would write, not a calque. Numbers and dates in English form: `2,143`, `€16M`, `$0.22`, `29 Oct 2026`, `−97%`. Typographic quotes and apostrophes as in the French (“ ” ’). Read two or three neighbouring English units first and match them.

Words with a fixed translation are in `src/i18n/glossary.md`. Follow it; when you settle a new recurring term, add one line to it (it is committed with the English).

## Run

```sh
cd <repo>                                     # the repo of your prompt, absolute paths everywhere
REV=<commit of your prompt>
yarn i18n:status --rev $REV                   # the list
yarn i18n:status --rev $REV --json --text     # the same with the French (and the French before, for a stale string)
```

States you act on (the others, `ok` and `source-missing`, are not yours):

| state | what to do |
|---|---|
| `adopt` | French and English both written, never locked. Nothing to translate: `yarn i18n:lock --rev $REV --adopt`. |
| `missing` | No English yet: translate the whole unit. |
| `stale` | The French changed since its English was made. Change the English where the French changed, keep the rest word for word. |
| `orphan` | The French is gone: delete the English unit. |

### Per kind of unit

**`cases/<slug>`, `articles/<slug>`**: `src/content/<kind>/<slug>/fr.mdx` → `en.mdx`, whole file. Read the French as committed: `git show $REV:<fr path>`. Stale: `git diff <at> $REV -- <fr path>` (the status line gives it) shows what changed; edit only the matching passages of `en.mdx`.
- `export const metadata`: translate `title`, `summary`, `kicker`, `length`; copy `date`, `draft`, `demo`, `clearance` exactly from the French.
- Keep the MDX structure line for line: headings, lists, tables, blank lines, components (`<Lead>`, `<Figure>`, `<Receipt>`) and their order. Translate prose and the human text of props (`alt`, `caption`, and `claim`, `source`, `method`, `chip` of a one-off `<Receipt claim=…>`); never an `id`, `src`, `href`, `strength`, `checked`.
- Links: keep the path exactly (`/work/jarvis`, not `/fr/…`): the page localizes it.
- Inline SVG: translate the text inside `<text>`/`<tspan>` and `aria-label`/`<title>`, nothing else.
- Missing: create `en.mdx` next to `fr.mdx`. Orphan: `git rm` the `en.mdx`.

**`ui:<key.path>`**: one string of `src/i18n/fr.ts` → the same key path in `src/i18n/en.ts` (array items by index: `cv.jobs.0.bullets.2`). Missing key: add it at the same place as in `fr.ts`. Keep the markup: `*emphasis*`, `[label](href)` (translate the label only), `{slot}` names untouched. Orphan: remove the key from `en.ts`.

**`receipt:<id>`**: the block `<id>` of `src/content/receipts/<topic>/fr.ts` → the same block in that topic's `en.ts`, same fields (`claim`, `chip`, `source`, `method`, `ref`, `access`). In `ref`, translate only the words; commit hashes, paths, file names, tool names stay. Facts (`facts.ts`: dates, strength, links) are not yours.

**`book/chapters/<id>`, `book/<name>`**: the book of the atelier demo, `src/content/book/fr/<file>` → `src/content/book/en/<file>` (contract: `src/content/book/README.md`). Same rules as an entry (whole file, `git show $REV:<fr path>`, stale: `git diff <at> $REV -- <fr path>` and edit only the matching passages).
- A chapter (`chapters/NN-slug.md`) is a literary text: translate it as one, paragraph for paragraph (same paragraphs, scene markers `<!-- scene: title | date | place -->`, `* * *`, quotes, in the same order). Front matter: translate `title`, `period`, `summary`; keys and quoting stay. Floris's quoted prompts are French originals: translate them, nothing says "translated" on the page. Commit messages, code and log lines quoted in English stay as they are. English dates and times as the existing English chapters: `29 October 2026`, `02:47`.
- JSON (`book`, `characters`, `plot`, `proposals`, `dialogue`): translate the human text (`title`, `subtitle`, `epigraph`, `name`, `role`, `summary`, `evolution`, `traits`, `text`, `rationale`, `before`, `after`…), never a key, `id`, `slug`, `chapter`, `date`, `turn`, `intensity`, `portrait`. `historyFrom` belongs to each language's own history: leave the English one as it is. `aliases` are the words the English text really uses for the character (presence is counted from them). A proposal's `before` must stay an exact substring of the English chapter, and `after` its English counterpart.
- After `yarn i18n:commit`, when a chapter was translated: `node src/content/book/build-history.mjs && yarn i18n:commit "book history"` (it commits both histories as `chore(book): history`, so the History view shows the new versions).

Never translate code: inline `code`, commands, paths, ids, component and prop names, product and tool names (Claude Code, Jarvis, tanpi, Atelier, Next.js).

### Finish

```sh
yarn i18n:lock --rev $REV <id> <id> …        # every unit you translated or deleted (adopted ones are done already)
yarn i18n:check --rev $REV                   # must pass: no English behind its French
yarn lint && yarn typecheck && yarn build    # green before committing
yarn i18n:commit "<what>"                    # e.g. "cases/jarvis, 3 receipts, 2 UI strings"
```

A red check caused by your English: fix the English and run them again. Caused by something else (French, code): commit nothing, and say it in your last line.

Your last line, alone: what you translated (`cases/jarvis, 3 receipts`) and the commit, or why nothing was committed.

## Gotchas

- `yarn i18n:status` without `--rev` reads the working tree: someone's unsaved French would leak into English. Always `--rev $REV`.
- `en.ts` files are loaded by Node's type stripping (scripts/i18n.mjs): keep them to `import type` plus the exported object; no runtime import, no enum.
- `fr.ts` is the complete dictionary and gives its shape; a key missing from `en.ts` shows in French on the English site and does not fail the typecheck. Whether your English is complete, `yarn i18n:check` says, not the typecheck.
- French is typed with plain spaces before `: ; ? !` and inside « » (the no-break spaces are added when it renders): English gets no space there, and “ ” for « ».
