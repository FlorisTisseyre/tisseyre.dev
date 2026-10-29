@AGENTS.md

Site public tisseyre.dev (Next.js, statique, Vercel). Tout le contenu est en anglais. Rien de l'employeur actuel : ni son nom, ni ses produits, clients, collègues, tickets ou chiffres (au plus « a Paris scale-up »).

- Étude de cas = `src/content/cases/<slug>.mdx` (export `metadata`) + son slug dans `src/lib/cases.ts` ; article = même chose dans `src/content/articles/` + `src/lib/articles.ts`. `draft: true` = visible en dev seulement.
- Toute affirmation porte un reçu : `<Receipt id="…" />`, données dans `src/lib/proofs.ts`, chacune sourcée dans l'inventaire des preuves de halo. Rien d'inventé.
- Démos : `src/app/demos/<nom>/`, médias dans `public/demos/<nom>/`, sous la barre de 44 px de `src/app/demos/layout.tsx`.
- Feu vert de publication : `src/lib/clearance.ts`. Deux drapeaux que Floris passe à `true` quand l'accord est obtenu : `employer-contract` (Jarvis, sa démo, ses chiffres, le cas de la revue par preuves) et `user-consent` (tanpi, l'atelier et le livre qu'il contient). Chaque démo, reçu (`receiptGates`, tout id de `proofs.ts` doit y être classé, sinon typecheck rouge) et étude de cas ou article (`entryGates`) y est rattaché. En build de prod, ce qui n'est pas validé disparaît : démo jamais liée, sa route et ses fichiers `public/demos/<nom>/` en 404 (`notFound()` + réécriture dans `next.config.ts`), lignes, sections et entrées bâties sur un reçu non validé retirées (`src/lib/published.ts`, sections de l'accueil numérotées à la volée). Une entrée MDX est retenue dès qu'elle cite un reçu non validé ; un `<Receipt>` non validé rendu quand même fait échouer le build. En dev tout s'affiche ; relecture en prod de tout : `SHOW_UNCLEARED=1 yarn build && yarn start` (ou `SHOW_UNCLEARED=1` sur un déploiement Preview).
- Vérifier un rendu : script Playwright (`channel: 'chrome'`), 1440×900 et 390×844, clair et sombre ; pas de débordement horizontal.
- Avant commit : `yarn lint && yarn typecheck && yarn build`.
- Chaque commit sur `main` est poussé seul (`.githooks/post-commit`, `git config core.hooksPath .githooks`) et part en prod sur Vercel ; échec → `~/.local/state/tisseyre-autopush.log`.
