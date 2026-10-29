---
title: "Le bot qui apprit à se servir d’outils"
period: "2024 – février 2025"
summary: "À la tête d’une équipe d’outillage interne, j’ai écrit un bot qui répondait aux restaurants dans le chat du support. En moins de trois mois, il est passé d’un simple appel à un modèle à une boucle avec des outils, une mémoire et un nouveau nom dans le code."
---

<!-- scene: Outils internes | janvier – mai 2024 | Les Alpes -->

31 janvier 2024. Mon premier commit dans un dépôt où j’allais commiter 765 fois au cours des deux ans et demi suivants.

Cet hiver-là, j’ai pris la tête d’une petite équipe interne qui construisait des outils pour tout le reste de l’entreprise. Nos outils n’étaient pas des produits que quiconque verrait de l’extérieur. C’étaient des écrans sur une plateforme low-code, branchés sur un back-end que j’écrivais. Le 27 mars, le back-end a reçu son premier contrôleur pour cette plateforme.

Quelque part au cours de ce printemps, le 15 mai d’après son dossier, l’application ChatGPT est arrivée sur mon portable. Je ne sais pas à quoi je m’en servais. Le code de 2024 ne montre aucun modèle jusqu’en novembre.

* * *

<!-- scene: Soixante secondes | 21 novembre 2024, 18 h 30 – 21 h 59 | Le bureau -->

Les restaurants pouvaient nous adresser des demandes de remboursement pour certaines additions impayées, selon des règles internes précises. Les demandes arrivaient dans le chat du support, et chacune exigeait que quelqu’un lise la conversation, retrouve l’addition et vérifie les règles. Le 18 novembre, j’ai commité un premier contrôleur pour l’outil de chat, avec un message qui disait exactement où j’en étais : `fetch bills WIP`.

Trois jours plus tard, le bot a parlé à un modèle pour la première fois, et le modèle était lent.

Les commits de cette soirée se lisent comme le journal de quelqu’un qui retient son souffle.

> 18:30 — increase OpenAi timeout to 60s
> 18:51 — force CI
> 19:00 — try 60s timeout on connect openAi
> 19:08 — rollback OpenAi config as it was
> 19:30 — try to rollback ktor-client-cio

Soixante secondes, c’est une éternité dans un chat. Cet après-midi-là, un autre genre de bot, celui qui met à jour les dépendances, avait fait monter de version la bibliothèque réseau qui tournait sous mon client. À 19 h 30, j’ai essayé de revenir en arrière ; à 20 h 04, j’ai dit à ce bot de laisser la bibliothèque tranquille.

Puis la soirée bascule. Une fois que le modèle répond de façon fiable, les commits cessent de parler de plomberie et se mettent à parler de la personne à l’autre bout.

> 19:59 — improve system message
> 20:11 — enforce user language response
> 20:26 — add walkout french translation
> 20:28 — adjust date/time representation
> 20:49 — push language to generateLastMessage

Un gérant de restaurant qui écrit en français doit recevoir une réponse en français, avec les dates écrites comme les écrivent les Français. Le lendemain matin, à 10 h 06, l’allemand. À 12 h 12, l’affichage de la devise a changé. À 12 h 58, le prompt système lui-même a été traduit. La veille, à 20 h 20, presque en passant, j’avais amélioré les logs d’une chose appelée `toolCall`. Le modèle avait déjà le droit de demander des choses. Je n’avais simplement pas encore de nom pour ça.

* * *

<!-- scene: Le prompt quitte le code | 3 décembre 2024, 0 h 13 – 10 h 08 | Le bureau -->

Le 3 décembre, à 0 h 13, j’ai sorti le prompt système du code pour lui donner sa propre place. À 2 h 04 :

> refactor(bot): add BotLocalRun and refactor all concerned code

`BotLocalRun` était un moyen de faire tourner le bot sur ma propre machine, face à une conversation, sans restaurant de l’autre côté. Un petit établi où je pouvais rejouer un cas et lire ce que disait le bot. Je ne l’appelais pas un banc d’évaluation. C’en était un, très modeste.

À 8 h 50, l’addition que regardait le bot a reçu son montant total. À 10 h 08, le montant déclaré par le restaurant est entré dans le prompt système, pour que le modèle puisse comparer les deux. Pas un prompt astucieux. Un fait qui manquait.

Le lendemain, j’ai stocké une vraie conversation du chat, en JSON, à côté du code. Un cas à rejouer.

Il y a ici une question à laquelle les traces ne savent pas répondre : combien de demandes le bot a traitées, et s’il s’est jamais lourdement trompé. L’historique montre des soirées de corrections. Il ne montre pas de résultats, et je ne vais pas en inventer.

* * *

<!-- scene: La boucle d’outils | 27 janvier 2025, 21 h 18 – 23 h 08 | Le bureau -->

27 janvier 2025, 21 h 18. J’ai amélioré l’affichage de `BotLocalRun`, comme on range son établi avant de commencer quelque chose de délicat.

> 22:37 — create tool definition from handlers
> 22:38 — simplify last agent reply
> 22:49 — move recursive call to ask outside of tools loop
> 23:02 — rename toolHandlers
> 23:08 — rename MessagesRepository to Memory

Lues dans l’ordre, ces cinq lignes sont un agent qu’on construit à la main. Le bot avait déjà des handlers, de petits morceaux de code capables d’aller chercher une addition ou de déclarer un cas. Cette nuit-là, chaque handler a appris à se décrire au modèle comme un outil. Le modèle pouvait désormais répondre non par des mots mais par une requête : appelle ceci, avec ces arguments. Mon code l’exécutait, lui rendait le résultat et interrogeait de nouveau le modèle, jusqu’à ce qu’il n’ait plus rien à appeler et puisse enfin répondre. À 22 h 49, l’appel récursif est sorti de la boucle d’outils : demander, exécuter ce qui a été demandé, redemander, depuis le début.

Et la table des messages passés est devenue `Memory`.

Le lendemain matin, à 10 h 19, le bot a appris à détecter un appel d’outil à partir du message plutôt que du choix (le commit l’écrit « tollCalls », avec ma faute de frappe). À 10 h 33, les outils ont été injectés depuis l’extérieur, ce qui voulait dire que la boucle ne savait plus quels outils existaient. Elle exécutait ce qu’on lui donnait, voilà tout.

* * *

<!-- scene: Agent | 30 janvier – 6 février 2025 | Le bureau -->

Le 30 janvier, à 16 h 14 :

> feat(bot): add interface Message to decouple from OpenAi

À 17 h 27, le fournisseur est passé derrière une interface à lui, dans un coin du code réservé à ce qu’on branche plutôt qu’à ce qu’on est. Le modèle est devenu remplaçable. Rien ne dit que j’en avais un autre à brancher. Le commit dit pourquoi on l’a fait quand même : pour découpler. Les règles du bot, ses outils et sa mémoire ne sauraient plus à quel fournisseur appartenait le modèle auquel ils parlaient.

Vingt mois plus tard, en reconstruisant les outils autour de mon propre travail, j’ai tapé presque la même pensée, un soir de week-end, à 19 h 41 :

> On passe d’une instrumentation cachée dans chaque Claude Code à un système au-dessus de tout cela et non attaché à Claude Code ou opencode ou Anthropic

Attaché à aucun fournisseur, pas même celui dont j’utilise les outils tous les jours. L’instinct était déjà là, dans une interface Kotlin, en janvier 2025.

Le 3 février, tard, le client qui enveloppait le modèle a été construit autrement, à partir d’un bean plutôt que d’un nom. À 22 h 52, je l’ai renommé.

`AiClient` est devenu `Agent`.

Le 5 février, une montée de version de la bibliothèque cliente d’OpenAI a été annulée. Le 6 février, le code a reçu un `AgentRepository` et une route pour lister les agents. Au pluriel. Dans notre plateforme interne, une console allait les montrer : leur modèle, leur prompt, leurs outils, leur historique.

En mars, le flux de l’agent a eu son propre point d’entrée sous un nom provisoire, `walkout2`. En octobre, je lui ai donné le mot tout court : la version provisoire était devenue la seule. À ce moment-là, j’avais des agents dans mon éditeur et dans ma CI.

Mais en février 2025, la boucle était encore une chose que j’écrivais, un outil à la fois, la nuit. La machine avait appris à se servir d’outils. Je n’avais pas encore appris à la laisser se servir des miens.

> refactor(bot): rename AiClient to Agent
