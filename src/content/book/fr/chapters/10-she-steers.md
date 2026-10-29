---
title: "Elle guide, l’IA rédige"
period: "16 – 24 octobre 2026"
summary: "Je construis pour ma femme un atelier d’écriture pour son roman, je me trompe en une journée, et je comprends pourquoi un après-midi de week-end, à 15 h 20. L’interface est faite pour être jetée. Le livre, non."
---

<!-- scene: La poudre | 16 octobre 2026, 0 h 01 – 0 h 07 | À la maison -->

Il était un peu plus de minuit, le 16 octobre, et j’avais passé la soirée à apprendre au site de maths à lire des équations écrites au stylet sur un iPad. À 23 h 38, l’agent avait mesuré 240 vrais tracés et trouvé quatre faux positifs, et j’avais dit go. À 0 h 01 :

> J’ai l’impression qu’on a fait un truc sympa avec les équations manuscrites et en même temps je vais me coucher en me disant qu’on vient de réinventer la poudre. […] Tu peux faire un panorama complet de ce qui existe […] pour qu’à mon réveil tu me présentes ça de la meilleure manière possible pour qu’on avance

On dit réinventer la roue. Moi, je dis la poudre. L’agent a lancé trois recherches en parallèle. Six minutes plus tard, à 0 h 07, sa page était prête, et sa première phrase me répondait sans détour : « Non, on n’a pas réinventé la poudre. » Lire une formule écrite à la main, c’était un problème réglé ; lire le raisonnement d’un élève, ligne par ligne, ne l’était pas, et le vrai sujet était de le corriger, pas de le lire. Avant de juger quoi que ce soit, disait-il, il fallait monter un banc de cent ou deux cents vraies lignes.

Je raconte d’abord cette petite scène parce que c’est le réflexe dont dépend tout le reste du chapitre. Avant de construire, je veux savoir ce qui existe déjà. Et quand ce qui existe est un produit utilisé par des millions de gens, je veux savoir si la personne pour qui je construis en a seulement besoin.

* * *

<!-- scene: Interfaces temporaires | 17 octobre 2026 | À la maison -->

Le 17 octobre, avec un agent, j’ai mis par écrit une idée autour de laquelle je tournais depuis des semaines. Ma femme écrit des romans. Elle révisait le premier tome de l’un d’eux, et elle le faisait en parlant à ChatGPT, ce qui marchait, à peu près. Je voulais lui construire un outil pour ça. Pas un produit. Quelque chose de plus proche d’une paire de lunettes de lecture faites sur mesure.

La note le dit mieux que je ne saurais le faire aujourd’hui. J’imaginais créer des dizaines d’interfaces de ce genre par semaine, si leur création et leur adaptation devenaient assez faciles. Chacune serait construite autour du travail réel d’une personne et pourrait vivre peu de temps ; les documents produits devaient rester récupérables et durables. Et le flux que nous voulions viser n’était pas celui des équipes logicielles, avec une branche, un aperçu, une validation et une publication. C’étaient quatre verbes : *demander, l’agent adapte, essayer, garder ou annuler.*

La note dit aussi, dans une phrase qui mérite d’être gardée, ce qu’il ne faut pas prétendre : ce flux était « une direction de conception, pas une fonctionnalité déjà implémentée ».

* * *

<!-- scene: Un md interactif | 18 octobre 2026, 12 h 45 – 15 h 18 | À la maison -->

La première version avait été construite les jours précédents, et le 18 octobre, à 12 h 45, je l’ai relue comme j’aurais relu le travail d’un collègue, en dix remarques. La dernière :

> Globalement ça ne ressemble pas à un espace de travail, c’est plus un md interactif pour le moment. Je ne ressens pas une expertise du métier d’auteur/relecteur dans cette interface

Et celle qui comptait le plus :

> J’ai peur d’altérer son travail sans m’en rendre compte. Comment puis-je tester sans dommage sur le vrai livre et d’ailleurs lui montrer avant qu’elle ne le prenne en main ?

Le diagnostic de l’agent est arrivé quarante-deux secondes plus tard, et il ne s’épargnait pas. Une fonction existait dans le code, mais son bouton ne s’affichait qu’une fois ses données présentes, et elles ne l’étaient jamais. Plusieurs choses promises par la spécification n’avaient jamais été construites. « Pas de vrai espace de travail […] c’est un lecteur qui sait annoter, pas un atelier d’écriture. » Avant 13 heures, il y avait une copie d’essai du livre, barrée d’un bandeau orange permanent : *Copie d’essai, rien n’atteint le livre.*

À 13 h 04, j’ai vu que l’agent plaçait les scènes du livre en dépensant le quota ChatGPT de ma femme, et je l’ai arrêté. Quatre sous-agents d’un autre modèle ont placé deux cent six scènes à la place. L’après-midi a continué comme ça, à réparer. À 15 h 18, l’agent a livré une fonction que j’avais demandée : une demande appliquée à tout le livre d’un coup. Le test consistait à renommer un personnage. Il en est sorti quatre-vingt-sept propositions de modification sur vingt-quatre chapitres, à revoir une par une, et il a fallu quatre minutes et quarante secondes.

* * *

<!-- scene: Elle guide | 18 octobre 2026, 15 h 20 – 15 h 42 | À la maison -->

À 15:20:54 :

> Oh non c’est beaucoup trop long […] J’avoue que je ne comprends toujours pas ta proposition. As-tu compris qu’elle n’écrit pas elle-même le livre mais qu’elle dirige dans les grandes lignes et dans les moindres détails un ChatGPT pour qu’il matérialise ce qu’elle a en tête ?

Je le savais, bien sûr. Mais je ne l’avais pas mis au centre, et l’agent non plus. Je construisais un outil pour une romancière qui écrit. Or c’était une romancière qui dirige. Dans le même message, j’ai demandé si nous n’avions pas refait ce que git fait déjà mieux : un suivi fin de chaque modification, avant et après.

Quarante et une secondes plus tard :

> Non, je n’avais pas intégré que c’est ChatGPT qui écrit et qu’elle dirige. […] Pour quelqu’un qui dirige, 87 cartes à cliquer une par une, c’est l’inverse de ce qu’il faut. Ta critique est juste sur les trois points.

Et, sur git : « Oui, j’ai reconstruit un git en moins bien. »

À 15 h 27, j’ai ajouté :

> Non actuellement elle ne tape jamais rien mais elle était contente de pouvoir le faire quand je lui ai montré et ça restera un usage marginal : elle guide, l’IA rédige

Puis la décision, que j’ai laissée à l’agent au lieu de la prendre : « S’il vaut mieux pour toi rédiger un prompt et lancer une v2, vas-y, je préfère ça que galérer avec un produit totalement mal branlé et instable. »

À 15 h 28, un nouveau dépôt était créé. À 15 h 42, le même renommage avait été fait de la nouvelle manière, par un agent qui travaillait directement dans les fichiers du livre : quarante-neuf secondes au lieu de quatre minutes quarante, exactement quatre-vingt-sept remplacements, rien d’autre n’avait bougé. Entre-temps, j’avais transmis son verdict sur le design de la première version, qu’elle trouvait « bof (vieux) », et trois nouvelles directions ont été dessinées avant la fin de l’heure.

Toute la première version visait la mauvaise personne. Ce qui l’a corrigée, ce n’était ni un meilleur modèle ni un prompt plus malin. C’était une phrase sur la façon dont travaille une femme, que je savais et que je n’avais pas dite.

* * *

<!-- scene: Une usine à gaz | 18 octobre 2026, 20 h 58 – 22 h 42 | À la maison -->

Le soir, l’erreur a tenté de se répéter, plus subtilement. À 20 h 58, en regardant des captures de la deuxième version :

> Je ne vois pas où se retrouve le concept central de son mode de travail actuel : j’échange librement avec l’agent jusqu’à ce qu’on tombe d’accord sur des modifs à faire et l’agent les fait et elle relit pour approbation / nouvelle itération

L’agent a reconnu le trou et proposé un processus en quatre phases. À 21 h 20 :

> Oulala, pas besoin d’un process aussi complexe […] on va mettre un petit bouton « envoyer » ça va devenir une conversation tout ce qu’il y a de plus normal. […] J’ai l’impression que tu me ponds une usine à gaz alors qu’elle en a aujourd’hui une utilisation hyper simple dans ChatGPT.

> Cette interface sert à compenser les lacunes d’aujourd’hui : tout le livre est régénéré à chaque échange, elle n’a pas moyen de voir les changements à chaque fois […] On n’est pas en train d’écrire le nouveau NovelCrafter.

Dix-neuf secondes plus tard : « Compris : c’est plus simple que ce que j’ai fait, et que ce que je proposais. » À 21 h 53, j’ai décrit ce que je voulais voir, en empruntant à mon propre métier : le diff devait apparaître tout seul dans la page, comme dans mon IDE pendant qu’un agent tourne. À 22 h 35, l’atelier avait trois colonnes : le sommaire, le livre mis en pages comme un livre imprimé, et une conversation. À 22 h 42, l’agent l’a testé sur le vrai livre : une question traitée en treize secondes, un renommage en vingt, une reprise en dix, puis une annulation, après laquelle le livre était exactement tel qu’avant. « Je n’ai rien deviné », a-t-il écrit.

Quatre-vingt-deux minutes entre « usine à gaz » et un atelier qui marchait.

* * *

<!-- scene: Le livre reste | 19 – 24 octobre 2026 | À la maison -->

Le lendemain, la première version a cassé quand même, parce que j’avais déplacé mes dossiers et que son serveur pointait encore vers l’ancien chemin. L’agent a vérifié : rien de ce qu’elle avait fait ce jour-là n’était perdu. Le soir, j’ai appris l’autre raison pour laquelle l’ancienne façon de faire ne pouvait pas durer. Elle se servait d’un seul bouton toute la journée, ai-je écrit, et saturait le forfait de l’IA « en bien trop peu de temps ». Le moteur de l’atelier est donc passé à Claude, sur mon propre abonnement, avec un agent qui ne pouvait que toucher aux fichiers, sans lancer de commande ni naviguer, et n’écrire qu’à l’intérieur du livre. Une question prenait neuf secondes ; une modification, treize.

Le 20 octobre, à 13 h 52, elle a accepté de basculer. La deuxième version a repris l’état exact de la première, sans rien laisser en cours. Le 22 octobre, à 13 h 20 : « Elle a fini sa revue sur la v2 et a basculé toute son activité dessus. Tu peux totalement décommissionner la v1. » Deux minutes plus tard, la première version n’était plus qu’une archive sur un disque. Elle avait vécu quatre jours.

Entre le 18 et le 28 octobre, elle a envoyé 191 messages à l’atelier, et il a écrit 1 250 versions de son manuscrit, chacune un commit, chacune annulable. Le 24 octobre, à 21 h 12 :

> Elle a fini le tome 1 et ne le touchera plus.

C’est tout ce que je dirai du livre lui-même. Il est à elle. Ce que je peux dire, c’est ce qu’est l’atelier : une interface qui connaît un livre, une lectrice et un réseau domestique, et qui pourrait disparaître demain sans perdre un mot, parce que le livre vit de son côté, un simple fichier texte par chapitre, dans un historique bien à lui.

Vous lisez ces lignes dans une copie de cet atelier, vidée de son livre et remplie du mien. Si vous voyez une modification en attente dans une marge, c’est que je n’ai pas encore tranché.

Le brief à partir duquel la deuxième version a été construite porte encore, en son milieu, la phrase que la première avait manquée :

> Rien n’entre dans le livre sans elle.
