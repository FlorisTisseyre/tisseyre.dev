@AGENTS.md

Site public tisseyre.dev (Next.js, statique, Vercel). Tout le contenu est en anglais. Rien de l'employeur actuel : ni son nom, ni ses produits, clients, collègues, tickets ou chiffres (au plus « a Paris scale-up »).

- Étude de cas = `src/content/cases/<slug>.mdx` (export `metadata`) + son slug dans `src/lib/cases.ts` ; article = même chose dans `src/content/articles/` + `src/lib/articles.ts`. `draft: true` = visible en dev seulement.
- Toute affirmation porte un reçu : `<Receipt id="…" />`, données dans `src/lib/proofs.ts`, chacune sourcée dans l'inventaire des preuves de halo. Rien d'inventé.
- Démos : `src/app/demos/<nom>/`, médias dans `public/demos/<nom>/`, sous la barre de 44 px de `src/app/demos/layout.tsx`.
- Vérifier un rendu : script Playwright (`channel: 'chrome'`), 1440×900 et 390×844, clair et sombre ; pas de débordement horizontal.
- Avant commit : `yarn lint && yarn typecheck && yarn build`.
- Chaque commit sur `main` est poussé seul (`.githooks/post-commit`, `git config core.hooksPath .githooks`) et part en prod sur Vercel ; échec → `~/.local/state/tisseyre-autopush.log`.
