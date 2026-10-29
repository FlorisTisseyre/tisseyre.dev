# tisseyre.dev

Personal showroom of Floris Tisseyre. Next.js 16 (App Router, MDX), statically rendered, deployed on Vercel. Two languages: English at the root (`/work`), French under `/fr` (`/fr/work`). French is the source; English is translated from it by an agent on every commit.

```sh
yarn dev                                   # http://localhost:4747
yarn lint && yarn typecheck && yarn build  # before every commit
yarn i18n:status                           # which English is behind its French
```

## Content

Every translatable unit is a French source and its English translation, side by side.

- Case study: a folder `src/content/cases/<slug>/` with `fr.mdx` (source) and `en.mdx`, each with `export const metadata` (`title`, `summary`, `date`, optional `kicker`, `length`, `demo`, `draft`, `clearance`). Served at `/work/<slug>` and `/fr/work/<slug>`. The folder is the registration; `_template/` (leading `_`) is not published. `date`, `draft`, `demo` and `clearance` come from the French file. A demo case uses the demo's slug (`jarvis`, `tanpi`, `atelier`) so the demo bar links to it.
- Article: same shape in `src/content/articles/<slug>/`, served at `/writing/<slug>`.
- A page whose language has no text yet shows the other language, with a note, `noindex`, canonical to the original.
- `draft: true` (unfinished writing) shows in dev and review builds only; `clearance: ["employer-contract" | "user-consent"]` holds an entry back until those flags are true. GitHub-flavoured Markdown (tables) is on.
- In MDX, without import: `<Receipt>` (in the page's language), `<Figure src alt caption video?>`, `<Lead>`. Internal links are written as plain paths (`/work/jarvis`) and localized when rendered.
- UI strings: `src/i18n/fr.ts` (the source, complete: it gives the dictionary its shape) and `src/i18n/en.ts` (its translation: a key it lacks shows in French on the English site, so a lagging translation never fails the build; `yarn i18n:check` is the strict check). Markup inside strings: `*em*`, `[label](href)`, `{slot}` (`src/i18n/rich.tsx`). French is typed with plain spaces; the no-break spaces of French typography are added when it renders (`src/i18n/typography.ts`, French receipts too).

## Receipts

Every claim carries a receipt. A receipt lives in `src/content/receipts/<topic>/`: `facts.ts` (checked date, strength `measured | artifact | declared`, optional public `href`, `access` kind), `fr.ts` and `en.ts` (claim, chip label, source, method, ref, access text). `src/lib/proofs.ts` puts them together; a receipt's number is its rank there. An unknown id fails the build.

```mdx
801 commits in six weeks <Receipt id="jarvis-commits" />
<Receipt id="revue-judged">229 agent commits judged</Receipt>
<Receipt claim="…" source="…" checked="2026-10-29" strength="artifact" chip="capture" />
```

## Translation

`scripts/i18n.mjs` knows every unit (`cases/<slug>`, `articles/<slug>`, `ui:<key>`, `receipt:<id>`, and the atelier's book, `book/chapters/<id>` and `book/<name>`, declared by `src/content/book/i18n.mjs`) and `src/i18n/lock.jsonl` records, for each English unit, the hash of the French it was translated from (one line per unit, merged by git as a union: parallel branches never conflict on it).

```sh
yarn i18n:status [--rev HEAD] [--json] [--text] [--all]   # ok · stale · missing · adopt · orphan · French source missing
yarn i18n:check [--rev HEAD]                              # exits 1 while any English is behind its French
yarn i18n:lock [--rev HEAD] <id>… | --adopt                # record English as in sync with its French
yarn i18n:commit "<what>"                                  # commit English files and the lock only
```

A commit or merge touching a French file runs `.githooks/translate`: one translator at a time (a Claude Code session named `translate`, in the halo subject, following `.claude/skills/translate/SKILL.md`) translates everything behind and commits the English on the same branch. Log: `~/.local/state/tisseyre-translate.log`. Off once: `TISSEYRE_NO_TRANSLATE=1`; off until removed: `~/.local/state/tisseyre-translate.off`; dry run: `TISSEYRE_TRANSLATE_DRY=1`.

## Routes

`src/app/(en)/<path>` and its twin `src/app/(fr)/fr/<path>` are the same thin file with another `lang` (the build refuses a route without its twin); pages are rendered by `src/views/`. Two root layouts give each language its own `<html lang>`; a URL no route matches gets `src/app/global-not-found.tsx`. Every page has `hreflang` alternates, the sitemap lists both languages, social cards exist per language.

## Demos

Each demo lives in `src/demos/<name>/` (`Page.tsx`, given the page's `lang`) and its media in `public/demos/<name>/`. `src/views/demos.tsx` adds a 44px bar; the demo fills `calc(100dvh - 44px)` (`.demo-stage`). Home posters are read from `public/demos/<name>/media/poster.png` (1600×1000).

## Safe to merge

`src/lib/clearance.ts` holds two flags and maps every demo, receipt and entry to one of them. A production build leaves out whatever is not cleared (no link, 404 on the route and its files, sections rebuilt without it); `next dev` shows everything, and so does `SHOW_UNCLEARED=1 yarn build && yarn start`.

## Design

Paper and ink, one stamp-vermilion accent for receipts. Newsreader (text, display) and IBM Plex Mono (labels, receipts). Tokens in `src/app/globals.css`, light and dark (system or the header toggle).
