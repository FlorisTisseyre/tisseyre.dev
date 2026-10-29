---
title: "Un bouton avec un logo"
period: "2023"
summary: "Le premier modèle que j’ai livré était un bouton qui suggérait une réponse à un avis client. La semaine d’avant, j’avais passé trois nuits à ajuster une règle à la main jusqu’à 99,91 %."
---

<!-- scene: Trente phrases | 23–28 mars 2023 | Le bureau, dans les Alpes -->

Je ne peux pas vous dire quand j’ai tapé ma première question dans ChatGPT. Rien de ce que j’ai gardé de cet hiver-là ne le dit, et je préfère laisser la page blanche plutôt que de la meubler d’un souvenir que je n’ai pas.

Ce que je peux vous dire, c’est ce que je faisais la semaine qui a précédé l’apparition d’un modèle de langage dans mon travail, parce que git s’en souvient à la minute près.

Je nettoyais des noms. J’étais ingénieur depuis dix-huit ans : les télécoms, le système d’information d’une aciérie, le coaching agile, le conseil en software craftsmanship. En 2021, j’avais rejoint une scale-up parisienne qui fait des logiciels pour les restaurants, et je travaillais pour elle depuis chez moi, dans les Alpes. Ce mois de mars, j’étais sur un petit écran qui proposait au client, une fois l’addition payée, un court message à laisser à la personne qui l’avait servi. Le nom de cette personne venait de la caisse du restaurant, saisi par celui qui avait installé la caisse. Des surnoms. Des initiales. Un service accolé à un prénom.

Le 23 mars, à 10 h 55, j’ai commité une première version d’une fonction qui nettoyait ces noms. À 19 h 01, j’ai ajouté un jeu de données pour la tester. À 23 h 29, j’ai essayé un test d’approbation fait main. Le lendemain soir, les messages de commit se mettent à porter un score.

> 22:47 — up to 99.32%
> 23:38 — up to 99.59%
> 00:08 — up to 99.87%
> 00:44 — up to 99.91% of correctness

À 1 h 08, j’ai rendu le test plus lisible et je suis allé me coucher. Les règles étaient les miennes, une à une : enlever les chiffres, garder le surnom, jeter les am et les pm. Chaque dixième de pour cent avait une cause que je pouvais montrer du doigt.

Le 28 mars, l’écran a appris à suggérer un message même quand il n’avait aucun nom sous la main. J’ai écrit les suggestions moi-même. Trente, d’abord en anglais, puis en français, et l’écran en tirait une au hasard.

Trente phrases, écrites à la main. Deux jours plus tard, j’allais demander à une machine d’écrire les siennes.

* * *

<!-- scene: Le logo | 30–31 mars 2023 | Le back-office marchand -->

Le 30 mars, à 11 h 05, j’ai commité un seul fichier. Il tenait en une ligne, un SVG : le logo d’OpenAI.

Les restaurants qui utilisaient nos logiciels pouvaient lire les avis de leurs clients dans un back-office et y répondre. Répondre à un avis, c’est un petit travail d’écriture, délicat, pour lequel personne n’a le temps dans un restaurant. À 14 h 39, les commits disent que le bouton « generate reply » a été branché sur le code qui récupérait les avis. À 14 h 56 : `gpt button as first one`. Le bouton au logo est passé en tête de rangée.

Je n’étais pas seul au clavier. Ces commits portent le nom d’un collègue à côté du mien, et l’un d’eux celui d’un second collègue : c’est comme ça que je sais que nous travaillions en binôme cette semaine-là. De qui venait l’idée du bouton, et quel prompt se cachait derrière, l’historique ne le garde pas. C’est l’une des questions que ce livre laisse ouvertes.

Le lendemain matin, le 31 mars, j’y ai touché trois fois de plus. À 10 h 04, la réponse a eu un meilleur design. À 10 h 33, le bouton a reçu un état de chargement, parce que la machine mettait assez de temps pour qu’il faille montrer à la personne qu’elle réfléchissait.

Entre les deux, à 10 h 07, je l’ai renommé.

`generateReply` est devenu `suggestReply`.

Relu aujourd’hui, ce renommage est la chose la plus intéressante que j’aie faite cette semaine-là. La machine ne répondrait pas à la place du restaurant. Elle proposerait, et une personne lirait, modifierait, enverrait. Rien n’indique que ce soit un choix de principe. C’est juste là, entre une correction de design à 10 h 04 et un indicateur de chargement à 10 h 33.

Mettez les deux semaines côte à côte, et le contraste est presque comique. Trois nuits pour faire passer une règle écrite de ma main de 99,32 à 99,91 %, mesurée sur un jeu de données que j’avais construit. Puis, en un après-midi, un bouton qui écrivait des paragraphes entiers, mesuré sur rien du tout. Si j’ai remarqué le contraste, je n’en ai laissé aucune trace. Il a fallu trois ans, et beaucoup de mesures, pour qu’il devienne la question que je pose à propos de tout.

* * *

<!-- scene: Pour les ops seulement | 4–7 avril 2023 | Le back-office marchand -->

Le bouton ne suffisait pas. Cinq jours plus tard, je voulais que le modèle lise d’un coup tous les avis d’un restaurant et dise en quoi l’établissement était bon.

Le 4 avril, à 18 h 11, j’ai ajouté une bibliothèque qui dessine des arbres. L’idée, pour autant que le code la montre, était de déployer en branches les points forts d’un restaurant. Le 5 avril, à 16 h 54, l’expérience est passée en ligne dans le back-office, avec un message de commit qui promettait qu’elle était « for OPS only » : notre équipe des opérations la verrait, les restaurants non.

À 17 h 08, quatorze minutes plus tard :

> fix(reviews): rollback as it is visible by everyone

Mon premier incident avec un modèle en production n’avait rien à voir avec ce que disait le modèle. L’analyse se trouvait simplement sous les yeux de gens à qui elle n’était pas destinée. Ce qui avait lâché, c’était la chose la plus ancienne du logiciel : qui voit quoi.

Je suis revenu deux jours plus tard. Le 7 avril, à 11 h 23, l’analyse a eu son propre endpoint, à l’écart. À 11 h 59, elle est entrée dans une carte. À 12 h 06, la carte a reçu un cercle de chargement ; à 14 h 48, une traduction française ; à 14 h 51, un meilleur libellé.

L’arbre était devenu une carte. Plus petite, plus simple, cadrée. Je ne savais pas alors que, trois ans et demi plus tard, je demanderais aux agents avec qui je travaille d’arrêter de m’écrire des paragraphes et de mettre plutôt des cartes devant moi. En avril 2023, l’arbre avait simplement disparu, et la carte était restée.

* * *

<!-- scene: Des dossiers sur un portable | juin – décembre 2023 | Les Alpes -->

Le reste de mon année 2023 avec l’IA n’est pas dans git. Il est dans les dates de création de dossiers sur mon ordinateur portable, et je veux être honnête sur le peu que dit la date de naissance d’un dossier. Elle dit « pas avant ». Elle ne dit pas ce que je pensais, ni combien de temps j’ai gardé la chose.

Le 13 juin, un dossier de configuration pour GitHub Copilot est apparu : l’assistant avait été installé dans un éditeur. Le 3 novembre, un cache Hugging Face est apparu, ce qui veut dire que j’avais téléchargé un modèle pour le faire tourner sur ma propre machine. Le 17 novembre, Cursor a été lancé pour la première fois. Quatre jours plus tard, le 21 novembre, il a ouvert son propre dossier de tutoriel, `.cursor-tutor`. Entre Noël et le jour de l’an, le 29 décembre, Ollama est arrivé, et avec lui les premiers modèles que j’ai fait tourner entièrement chez moi, réseau coupé si je le voulais.

Je ne sais pas si la licence Copilot était la mienne ou celle de mon employeur. Je ne sais pas ce que j’ai demandé aux modèles locaux, ni si l’un d’eux m’a impressionné. Ce sont des questions ouvertes, elles aussi.

Le décompte que j’ai, ce sont les commits : 441 cette année-là dans les dépôts de mon employeur, plus de trois fois plus que l’année précédente. Un nombre de commits mesure le temps passé, pas la valeur. Il me dit seulement que 2023 a été une année où j’ai écrit énormément de code, et où j’ai essayé, dans les marges, chaque nouvel outil qui promettait d’en écrire une partie avec moi.

Voilà ce qu’était l’IA pour moi en 2023 : une fonctionnalité que j’avais livrée et une série d’outils que j’avais installés. Pas encore une façon de travailler. Il n’y avait pas encore de règle, rien que j’aie dit à une machine de toujours faire ou de ne jamais faire.

Il y avait un renommage.

> refactor(reviews): rename generateReply to suggestReply
