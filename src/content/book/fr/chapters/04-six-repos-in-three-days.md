---
title: "Six dépôts en trois jours"
period: "Juillet – décembre 2025"
summary: "La même corvée passée par un agent dans six dépôts, des agents branchés sur la CI à une heure du matin, et une première définition de « fini » écrite pour une machine. Puis d’autres se mettent eux aussi à écrire des règles, et décembre se tait."
---

<!-- scene: Six fois le même changement | 28–30 juillet 2025 | Six dépôts -->

28 juillet 2025, 13 h 59.

> chore: migrate from kotlinOptions to compilerOptions (Augment)

Toutes les équipes d’ingénieurs ont des corvées comme celle-là. Un outil de build rend un réglage obsolète ; chaque dépôt qui l’utilise doit passer au nouveau ; personne n’a envie de le faire, parce que c’est ennuyeux, et personne ne peut s’en dispenser, parce qu’un jour l’ancien réglage cessera de fonctionner. C’est le genre de changement qu’on repousse jusqu’à ce que ça fasse mal.

À 18 h 49, le même message de commit est apparu dans un deuxième dépôt. À 19 h 31, un troisième. Le lendemain matin à 11 h 19, un quatrième. Le 30 juillet à 9 h 15, un cinquième ; à 17 h 03, le sixième. Six dépôts, six pull requests, trois jours.

Chaque message se termine par le même mot entre parenthèses. Augment était l’agent dont je me servais cet été-là, et ces parenthèses sont la première apparition de son nom dans mon historique de commits : dans le titre, là où quiconque lirait le journal verrait qui avait fait le travail.

Ce que j’ai fait pendant ces trois jours, l’historique ne le dit pas. Relire chaque changement, j’imagine ; lancer le build ; ouvrir la pull request ; attendre la relecture d’un collègue. Il ne montre que le résultat : la même corvée, passée d’un dépôt au suivant au rythme des relectures. C’était nouveau. Une corvée pareille, jusque-là, voulait dire soit une journée morne dans chaque dépôt, soit un script qu’il fallait écrire, tester, et auquel il fallait se fier.

* * *

<!-- scene: Une heure du matin | 26 septembre 2025, 0 h 50 – 17 h 38 | La plateforme de paiement -->

Pendant l’été, j’étais passé dans l’équipe qui fait tourner la plateforme de paiement. Le 26 septembre, à 0 h 50, j’ai optimisé les imports de tout un projet. À 0 h 52 :

> chore(augment): add settings for remote agent

À 1 h 13, les réglages ont été ajustés. À 1 h 15, les mises à jour du bot de dépendances ont reçu une correction automatique, par un agent. À 1 h 25, même chose pour l’autre bot de dépendances. À 1 h 26, un formatage hebdomadaire, par un agent. Ensuite, j’imagine, j’ai dormi.

À 9 h 30, la matinée a repris là où la nuit s’était arrêtée : un agent qu’on pouvait appeler à la demande pour corriger quelque chose. À 9 h 47, il a eu droit à la recherche web. À 10 h 25 et 10 h 34, il est passé sur d’autres machines ; à 11 h 20, il a reçu le bon secret ; à 11 h 36, les variables dont il avait besoin pour récupérer nos paquets privés ; à 15 h 43, Java sur sa machine virtuelle. À 17 h 38, une mise à jour de dépendance a été annulée.

Dix-sept commits en une journée, et presque aucun ne changeait ce que faisait la plateforme de paiement. Ils changeaient qui pouvait y travailler. Dans mon historique, jusqu’à ce jour-là, les agents travaillaient pendant que j’étais assis devant eux. Ce jour-là, ils se sont mis à travailler dans la CI : à heure fixe, quand une dépendance changeait, quand quelqu’un le demandait, pendant que personne ne regardait.

Cette phrase, aujourd’hui, je l’écrirais avec plus de précaution. « Pendant que personne ne regardait » : c’est exactement le problème auquel j’allais consacrer 2026.

* * *

<!-- scene: Fini, c’est vert | 15 octobre 2025, 12 h 30 | Un autre dépôt -->

Le 15 octobre, à 12 h 30, j’ai commité une règle d’un autre genre, en français, dans le dossier de règles que l’agent chargeait. Elle s’intitulait « Processus de validation des modifications ». Elle commence ainsi :

> Avant de considérer une modification comme terminée […], il est impératif de valider les 3 étapes suivantes dans l’ordre :

Un build complet. Les tests relatifs à la modification. Et un test des règles de code du projet, qui vérifiait ce qu’un relecteur attentif aurait vérifié à l’œil : pas d’exceptions génériques, pas d’écriture sur la console, pas d’injection par champ, pas de devise écrite en dur dans le code. Elle se termine ainsi :

> Une modification n’est considérée comme terminée que si ces 3 validations passent au vert. Ne pas passer à l’étape suivante (commit, PR, etc.) tant que ces validations ne sont pas satisfaites.

La première règle, en mai, disait à un agent où regarder. Celle-ci lui disait quand il avait le droit de dire « fini ». Ce que « terminé » voulait dire n’était plus dit dans une conversation, puis perdu ; c’était écrit, pour le prochain agent, que je sois là ou non.

C’est un fichier modeste. Build, tests, règles. Mais c’est l’ancêtre le plus lointain de tout ce qui remplit les derniers chapitres de ce livre : l’agent ne décide pas seul que son travail est bon. Quelque chose en dehors de lui doit d’abord passer au vert.

* * *

<!-- scene: Tous les outils | Octobre – novembre 2025 | L’ordinateur -->

Cet automne-là, j’ai continué à essayer tout le reste aussi, et l’ordinateur a continué à tenir son journal. Le 1er octobre, l’application ChatGPT a vu naître ses premiers environnements Codex. Le 12 octobre, un dossier est apparu pour Goose, un agent open source. Le 21 novembre, un autre pour la ligne de commande de Gemini. Aucun n’a laissé d’histoire, seulement une date de naissance.

Deux autres premiers commits de ces semaines-là sont de moi. Le 20 octobre, une petite application native pour mon Mac, qui recadre l’écran, sans rapport avec le travail. Le 28 octobre, un tableau de bord pour suivre les déploiements au travail, dont le design, dit un commit du jour même, était aligné sur quelque chose qui s’appelait `personal-cockpit` : un outil à moi, plus ancien, que je ne retrouve plus. Si le système de la seconde moitié de ce livre a des ancêtres, ils sont sans doute là. La trace s’arrête à ce nom.

* * *

<!-- scene: Pas seul | Décembre 2025 – février 2026 | Les dépôts de l’entreprise -->

Bien plus tard, un de mes agents a parcouru l’historique de tous les dépôts présents sur mon ordinateur, à la recherche des premiers fichiers écrits pour donner des consignes aux agents. Les trois premiers étaient de moi : les quatre lignes de mai, les réglages de l’agent en septembre, le processus de validation en octobre.

Le quatrième, non. Le 15 décembre 2025, un collègue a commité un dossier de réglages d’agent dans un autre dépôt. Le 22 décembre, des règles sont apparues dans deux autres dépôts, écrites par d’autres mains. En janvier et février 2026, des fichiers pour agents signés d’autres auteurs sont arrivés à six dates différentes.

Je veux raconter ça avec précaution, parce qu’il est facile de mal le raconter. Être le premier n’est pas un exploit. C’est d’habitude un hasard de curiosité et de calendrier. Ce qui compte dans ces dates, c’est la seconde moitié : au printemps, je n’étais plus le seul dans l’entreprise à écrire des règles pour des machines. Ce que je faisais seul le soir était devenu quelque chose que faisait une équipe.

* * *

<!-- scene: Silence | Décembre 2025 -->

Et puis décembre 2025, dans mon propre historique, est vide. Pas un seul commit dans les dépôts de l’entreprise ce mois-là : 148 en novembre, 35 en janvier, aucun entre les deux.

Je ne vais pas inventer de raison. Le journal n’en donne pas, et un livre fait de traces doit accepter que certains mois n’en laissent aucune. C’est sur la liste des questions, à la fin.

Ce que l’automne a laissé, c’est la règle d’octobre, et elle mérite d’être relue une fois encore, lentement, parce que j’allais passer l’année suivante à construire des machines autour de cette seule phrase :

> Une modification n’est considérée comme terminée que si ces 3 validations passent au vert.
