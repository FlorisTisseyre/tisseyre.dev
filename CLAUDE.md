@AGENTS.md

Site public tisseyre.dev (Next.js, statique, Vercel), en deux langues : anglais à la racine (`/work`), français sous `/fr` (`/fr/work`). Rien de l'employeur actuel : ni son nom, ni ses produits, clients, collègues, tickets ou chiffres (au plus « a Paris scale-up »).

## Écrire : en français, l'anglais suit seul

Floris écrit en français ; l'anglais est traduit par un agent à chaque commit, sans geste. Ne jamais écrire l'anglais à la main là où le français existe : changer le français.

- Étude de cas = dossier `src/content/cases/<slug>/` : `fr.mdx` (la source, export `metadata`), `en.mdx` (traduit). Article = même chose dans `src/content/articles/<slug>/`. Le dossier suffit, rien à déclarer ailleurs ; un dossier commençant par `_` n'est pas publié (`_template/` : la forme à copier). `date`, `draft`, `demo`, `clearance` viennent du français. Liens internes en chemin simple (`/work/jarvis`), localisés au rendu.
- Textes de l'interface : `src/i18n/fr.ts` (source, complète : elle donne la forme du dictionnaire) → `src/i18n/en.ts`. Une clé pas encore traduite s'affiche en français sur le site anglais : le build ne casse jamais pour une traduction en retard. `yarn i18n:status` la montre (`missing`) ; `yarn i18n:check`, contrôle strict pour les agents, échoue tant qu'un anglais est en retard. Balises : `*em*`, `[libellé](lien)`, `{emplacement}`. Espaces ordinaires avant `: ; ? !` et dans « » : les insécables sont posées au rendu (`src/i18n/typography.ts`).
- Reçus : `src/content/receipts/<sujet>/` : `facts.ts` (date, force, lien, accès : hors langue), `fr.ts` (textes, source), `en.ts` (traduits). Un reçu sans texte dans une langue montre l'autre, marqué.
- Une page sans texte dans sa langue montre l'autre langue avec une mention (non indexée).
- Termes fixés pour la traduction : `src/i18n/glossary.md`.

## Ce qui se passe au commit

Un commit (ou une fusion) qui touche un fichier français (`fr.ts`, `fr.mdx`) lance `.githooks/translate` : s'il reste de l'anglais en retard, une session Claude Code `translate` s'ouvre dans le sujet halo (visible dans Jarvis), suit `.claude/skills/translate/SKILL.md`, traduit le français tel que commité et commite l'anglais sur la même branche (`i18n: translate …`, fichiers anglais et verrou seulement, donc pas de relance). Un seul traducteur à la fois ; ce qui est commité pendant qu'il travaille est repris à la fin. Journal : `~/.local/state/tisseyre-translate.log`.

- Où en est l'anglais : `yarn i18n:status` (`--json`, `--all`). États : `ok`, `stale`, `missing`, `adopt` (les deux langues écrites, jamais verrouillées), `orphan` (français supprimé), `French source missing` (l'anglais attend son français).
- Écrire le français d'un texte dont l'anglais existe déjà (création initiale du français) : écrire `fr.*`, puis `yarn i18n:lock --adopt` dans le même commit, sinon l'anglais d'origine serait retraduit. Toute retouche ultérieure du français retraduit l'anglais.
- Couper la traduction : `TISSEYRE_NO_TRANSLATE=1 git commit …` (une fois), `touch ~/.local/state/tisseyre-translate.off` (jusqu'à suppression). Essai à blanc : `TISSEYRE_TRANSLATE_DRY=1 git commit …` affiche la commande sans lancer.
- Le livre de l’atelier aussi : `src/content/book/fr/` (source) → `en/`, un fichier entier par unité (`src/content/book/README.md`).

## Le reste

- Toute affirmation porte un reçu : `<Receipt id="…" />` (en MDX, la langue est liée ; en TSX, passer `lang`), chacun sourcé dans l'inventaire des preuves de halo. Rien d'inventé.
- Routes : `src/app/(en)/<chemin>` et son jumeau `src/app/(fr)/fr/<chemin>` (même fichier, `lang` différent ; `next.config.ts` refuse un chemin sans jumeau) ; le contenu des pages est dans `src/views/`. Deux layouts racines, d'où `src/app/global-not-found.tsx` pour une URL inconnue.
- Local : `yarn dev` → http://localhost:4747 (port fixé dans `package.json`, 3000 est pris par d'autres fronts).
- Démos : `src/demos/<nom>/` (`Page.tsx` reçoit `lang`), médias dans `public/demos/<nom>/`, sous la barre de 44 px de `src/views/demos.tsx`.
- Feu vert de publication : `src/lib/clearance.ts`. Deux drapeaux que Floris passe à `true` quand l'accord est obtenu : `employer-contract` (Jarvis, sa démo, ses chiffres, le cas de la revue par preuves) et `user-consent` (tanpi, l'atelier et le livre qu'il contient). Chaque démo, reçu (`receiptGates`, tout id des `facts.ts` doit y être classé, sinon typecheck rouge), image (`assetGates`) et étude de cas ou article (métadonnée `clearance`, `entryGates`) y est rattaché ; une entrée attend aussi le drapeau de sa démo et de chaque reçu qu'elle cite, dans l'une ou l'autre langue. `draft: true` ne sert qu'à l'écriture inachevée. En build de prod, ce qui n'est pas validé disparaît : démo jamais liée, sa route et ses fichiers `public/demos/<nom>/` en 404 (`notFound()` + réécriture dans `next.config.ts`), lignes, sections et entrées bâties sur un reçu non validé retirées (`src/lib/published.ts`, sections de l'accueil numérotées à la volée). Une entrée MDX est retenue dès qu'elle cite un reçu non validé ; un `<Receipt>` non validé rendu quand même fait échouer le build. En dev tout s'affiche ; relecture en prod de tout : `SHOW_UNCLEARED=1 yarn build && yarn start` (ou `SHOW_UNCLEARED=1` sur un déploiement Preview).
- Vérifier un rendu : script Playwright (`channel: 'chrome'`), 1440×900 et 390×844, clair et sombre, en anglais et en français ; pas de débordement horizontal.
- Avant commit : `yarn lint && yarn typecheck && yarn build`.
- Chaque commit sur `main` est poussé seul (`.githooks/post-commit`, `git config core.hooksPath .githooks`) et part en prod sur Vercel ; échec → `~/.local/state/tisseyre-autopush.log`.
