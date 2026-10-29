@AGENTS.md

Site public tisseyre.dev (Next.js, statique, Vercel). Tout le contenu est en anglais. Rien de Sunday ici.

- Une étude de cas = `src/content/cases/<slug>.mdx` (export `metadata`) + son slug dans `src/lib/cases.ts`. `draft: true` = visible en dev seulement.
- Les démos (tanpi, atelier, jarvis) vivent dans leurs propres apps, sur un sous-domaine ; le site y renvoie.
- Avant commit : `yarn lint && yarn typecheck && yarn build`.
- Chaque commit sur `main` est poussé seul (`.githooks/post-commit`, `git config core.hooksPath .githooks`) et part en prod sur Vercel ; échec → `~/.local/state/tisseyre-autopush.log`.
