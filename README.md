# tisseyre.dev

Personal showroom of Floris Tisseyre. Next.js 16 (App Router, MDX), statically rendered, deployed on Vercel.

```sh
yarn dev                                   # http://localhost:4747
yarn lint && yarn typecheck && yarn build  # before every commit
```

## Content

- Case study: `src/content/cases/<slug>.mdx` with `export const metadata` (`title`, `summary`, `date`, optional `kicker`, `length`, `demo`, `draft`), plus its slug in `src/lib/cases.ts`. Served at `/work/<slug>`; a demo case uses the demo's slug (`jarvis`, `tanpi`, `atelier`) so the demo bar links to it.
- Article: same shape in `src/content/articles/<slug>.mdx` + `src/lib/articles.ts`, served at `/writing/<slug>`.
- `draft: true` (unfinished writing) shows in dev and review builds only; `clearance: ["employer-contract" | "user-consent"]` holds an entry back until those flags are true. GitHub-flavoured Markdown (tables) is on.
- In MDX, without import: `<Receipt>`, `<Figure src alt caption video?>`, `<Lead>`.

## Receipts

Every claim carries a receipt. Receipts live in `src/lib/proofs.ts` (claim, chip label, source, method, ref, checked date, strength `measured | artifact | declared`, optional public `href`). An unknown id fails the build.

```mdx
801 commits in six weeks <Receipt id="jarvis-commits" />
<Receipt id="revue-judged">229 agent commits judged</Receipt>
<Receipt claim="…" source="…" checked="2026-10-29" strength="artifact" chip="capture" />
```

## Demos

Each demo lives in `src/app/demos/<name>/` and its media in `public/demos/<name>/`. `src/app/demos/layout.tsx` adds a 44px bar; the demo fills `calc(100dvh - 44px)` (`.demo-stage`). Home posters are read from `public/demos/<name>/media/poster.png` (1600×1000).

## Safe to merge

`src/lib/clearance.ts` holds two flags and maps every demo, receipt and entry to one of them. A production build leaves out whatever is not cleared (no link, 404 on the route and its files, sections rebuilt without it); `next dev` shows everything, and so does `SHOW_UNCLEARED=1 yarn build && yarn start`.

## Design

Paper and ink, one stamp-vermilion accent for receipts. Newsreader (text, display) and IBM Plex Mono (labels, receipts). Tokens in `src/app/globals.css`, light and dark (system or the header toggle).
