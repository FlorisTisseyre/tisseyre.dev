---
title: "La première règle"
period: "Janvier – mai 2025"
summary: "Dix jours à installer tous les assistants du marché, une matinée de messages de commit écrits d’une voix qui n’est pas la mienne, et un prototype construit en quatre jours, avec la première consigne que j’aie jamais écrite pour un agent."
---

<!-- scene: Dix jours d’installations | 27 janvier – 5 février 2025 | L’ordinateur -->

Mon ordinateur tient un journal que je n’ai jamais eu l’intention d’écrire. Chaque outil laisse un dossier derrière lui, et chaque dossier a une date de naissance.

Le 27 janvier 2025, le jour où le bot a reçu sa boucle d’outils, un dossier est apparu pour l’application de bureau de Claude. Je note la coïncidence des dates ; je ne sais pas si l’une a eu quoi que ce soit à voir avec l’autre. Le 29 janvier, une extension pour le chat de GitHub Copilot, dans Cursor. Le 30 janvier, Cline, dans VS Code : un assistant qui ne se contentait pas de répondre, mais ouvrait des fichiers, lançait des commandes et modifiait le code tout seul, étape par étape, en demandant avant chacune. Le 5 février, Copilot lui-même, dans Cursor encore.

Quatre assistants en dix jours, dans trois éditeurs différents. Je n’ai pas une seule note qui dise pourquoi. C’était la semaine où tout le domaine semblait bouger d’un coup, et je peux seulement constater que j’ai bougé avec lui. Une nouvelle raison, une nouvelle machine ou juste une nouvelle impatience : c’est une question que j’ai laissée pour plus tard, avec les autres.

Ce que je peux montrer, c’est ce que ces dix jours ont fait au travail.

* * *

<!-- scene: Une autre voix | 30 janvier 2025, 10 h 06 – 16 h 14 | Le dépôt du bot -->

Le bot du chapitre précédent gardait sa mémoire dans le chat du support lui-même : il y relisait ses messages passés. Le matin du 30 janvier, on a essayé à la place un stockage rapide en mémoire.

Voici les messages de commit de cette matinée, tels qu’ils figurent dans l’historique.

> 10:06 — feat: add endpoints to test Redis
> 11:57 — feat: enhance Redis test endpoint with TTL support
> 12:14 — feat: implement RedisMemory class for chat message storage and retrieval
> 12:29 — fix: switch back to IntercomMemory
> 15:22 — feat: implement Message and MessageMapper interfaces for chat message handling

Et voici le suivant, à 16 h 14, celui de la fin du chapitre précédent :

> feat(bot): add interface Message to decouple from OpenAi

Lisez les deux côte à côte. Les miens sont courts, en minuscules, avec leur portée entre parenthèses, l’orthographe un peu approximative. Ceux du matin sont plus longs, plus formels ; ils disent « implement », « enhance », « for chat message storage and retrieval ». Ils ressemblent aux messages de commit qu’écrivent les agents.

Je ne peux pas prouver qui les a écrits. Cline est arrivé sur mon ordinateur le jour même, et l’historique ne dit pas qui tapait. Il dit seulement que ces cinq lignes ne sonnent pas comme le reste. Si c’est un agent qui les a écrites, cette matinée est la première fois qu’un agent a écrit du code en mon nom et l’a signé dans son propre style, et le quart d’heure entre 12 h 14 et 12 h 29, la première fois que j’ai jeté le travail d’un agent.

À 17 h 36, le bot utilisait quand même la nouvelle mémoire, dans un commit rédigé à ma manière.

* * *

<!-- scene: En marge | Mars 2025 | L’ordinateur -->

Certaines traces n’ont pas d’histoire. Un fichier de configuration dit que mon compte a reçu son premier jeton Claude Code le 9 mars 2025. Pas un seul de mes prompts de cette année-là n’a survécu ; l’historique que je peux lire commence un an plus tard, presque jour pour jour. Le 28 mars, un dossier Windsurf est apparu. Le 14 mai, un premier projet dans l’application ChatGPT.

Je garde ces lignes parce qu’un récit fait de traces doit montrer où les traces s’amenuisent. 2025, c’est l’année où j’ai tout essayé. Je n’en ai que les reçus, pas les avis.

* * *

<!-- scene: Vingt-cinq commits | 13–16 mai 2025 | Un prototype -->

Le 13 mai, à 15 h 33, j’ai créé un nouveau dépôt pour un prototype : une carte à qui l’on pouvait parler. On disait ce qu’on avait envie de manger, et elle recommandait des plats de la carte d’un vrai restaurant en expliquant pourquoi.

À 16 h 03, le prototype appelait la vraie API de la carte. À 17 h 22, le message s’est amélioré. À 18 h 56, un échantillon des données de la carte a rejoint le code : quelque chose de concret à lire.

Le lendemain se lit comme un produit qui prend forme au grand jour, une décision par commit.

> 10:51 — from introduction to recommendationIntro
> 11:03 — introduce "justification"
> 18:57 — add calories
> 19:03 — improve picture gradient
> 20:23 — make price optional
> 21:27 — add a timer to make the user wait
> 22:00 — "Enter" on keyboard run the search
> 22:09 — add suggestions
> 22:43 — add human error messages
> 23:01 — waiting text on two lines

C’est « justification » que je soulignerais. Une recommandation sans raison n’est qu’une supposition ; avec une raison, c’est un argument que le client peut accepter ou rejeter. L’autre, c’est « human error messages » : quand le modèle échouait, l’écran ne devait pas montrer une pile d’appels à quelqu’un qui voulait juste dîner.

Le 16 mai, à 11 h 42, le dernier commit a retiré quelques points. Vingt-cinq commits en quatre jours. Qui a demandé le prototype, qui l’a vu, ce qu’il est devenu : le dépôt ne le dit pas. C’est l’une de mes questions ouvertes.

* * *

<!-- scene: Ne le lance pas | 14 mai 2025, 21 h 42 | Un prototype -->

Entre « add a timer to make the user wait » et « display picture in 16/9 », le 14 mai à 21 h 42, il y a un commit qui n’a rien changé au produit :

> chore: add .clinerules to specify to not try...

Il ajoutait un fichier nommé `.clinerules`. Il tient en quatre lignes. Pour autant que je puisse le retrouver, c’est la première consigne que j’aie jamais écrite pour un agent, au lieu de la taper dans une conversation et de la perdre.

La règle laisse deviner la soirée d’où elle vient : un agent qui modifiait l’écran, puis essayait de vérifier son propre travail en démarrant le projet, alors que le projet tournait déjà en arrière-plan sur le port 5174. Combien de fois c’est arrivé avant que je l’écrive, je ne sais pas. Quel que soit le nombre, la correction est allée dans un fichier que l’agent lirait à chaque fois, au lieu d’une conversation qui finirait par défiler hors de vue.

Une règle comme celle-là, ça n’a l’air de rien. Elle n’a rien de malin. Elle ne parle même pas du produit. Mais regardez ce qu’elle demande. Ne touche pas à ce qui tourne déjà. Va voir le vrai. Vérifie le résultat visuel de ton changement là où une personne le verrait.

Dix-sept mois plus tard, les agents avec qui je travaille doivent apporter une capture de chaque écran qu’ils touchent avant que quiconque lise leur code. En mai 2025, je ne le savais pas. La règle, si.

> When testing the visual result of your change,
> don't try to run `yarn dev`,
> the project is already started in the background,
> so just go to http://localhost:5174
