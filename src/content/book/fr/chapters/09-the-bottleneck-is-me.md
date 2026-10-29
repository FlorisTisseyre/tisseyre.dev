---
title: "Le goulot, c’est moi"
period: "Septembre – octobre 2026"
summary: "Mes scripts éparpillés deviennent un dépôt, puis un système. Quand les commits s’empilent en m’attendant, je construis un juge ; quand un agent déraille, je renonce à faire sa police ; et je supprime ma propre idée la plus astucieuse au bout de vingt-cinq heures."
---

<!-- scene: C’est un peu le bazar | 9–15 septembre 2026 | Le bureau -->

Le 9 septembre, à 17 h 28, un build venait de casser et j’avais demandé qu’on en note la cause pour que ça ne se reproduise pas. J’ai alors tapé une question plus générale :

> D’ailleurs comment fait-on pour tirer facilement les enseignements d’une session Claude pour améliorer le système en continu.

Cinq minutes plus tard, j’avais un skill pour ça, une rétrospective de fin de session, dont la première règle est : pas d’événement, pas de leçon ; ne jamais en inventer. À 17 h 54, dans une autre fenêtre : « C’est un peu le bazar dans mes skills / instructions. » Je voulais tout ranger dans un dépôt à moi, « comme ça je peux quand même avoir du suivi de version et ne rien perdre en cas de crash de l’ordi ».

Le lendemain, une vraie erreur a imposé le premier vrai outil. Je faisais le ménage dans les traductions de sept dépôts, et à 14 h 01 :

> Sur les commits en attente de pousser seul un était vraiment en attente. Comment se fait-il que tu te trompes à chaque fois ?

L’agent me disait, de mémoire de conversation, quels commits restaient à pousser. Sa mémoire se trompait. La réponse a donc été un script qui interroge git, à chaque fois, sur tous mes dépôts en parallèle. Son README dit la leçon en une phrase : un récapitulatif écrit plus tôt dans une conversation n’est jamais une source de vérité. Un état se mesure, il ne se raconte pas.

Cette nuit-là, à 1 h 26, j’ai donné à un agent sa première vraie autonomie : « Avant que je ne parte, dis-moi toutes les prochaines étapes et si tu as des questions qui vont t’empêcher d’avancer ou qui risquent de te fourvoyer. » À 5 h 56, le bilan que j’attendais n’était pas là. Plus tard dans la journée, j’ai expliqué ce que j’entendais par prudence :

> Quand je te préconise la prudence ce n’est pas pour que tu me sollicites à chaque petite modif, c’est vraiment pour que tu adoptes une approche scientifique : la rencontre d’un risque / d’un doute doit t’amener à collecter des faits, des preuves, mettre en place des tests

Le 15 septembre, à 11 h 58, le dépôt est né : trente-trois fichiers, une poignée de petits outils en ligne de commande. La première ligne de son README : *Outillage personnel pour le travail avec des agents de code : CLI frugales (sortie courte, pensée pour être lue par un agent)*. Le 12 octobre, il comptait 209 commits. Un mois plus tard, il serait renommé Jarvis.

* * *

<!-- scene: La quatrième interface | 26–27 septembre 2026 | Le bureau -->

Le 26 septembre, à 11 h 45 :

> Le projet […] est la quatrième fois que je me fais une interface sur mesure dans le cadre du travail ou du perso. Ces interfaces me sont extrêmement utiles pour visualiser le travail en cours des grands ensembles de données.

Je voulais pouvoir en générer à la volée, avec une propriété avant tout : « quand je clique sur les actions dans l’interface, l’agent est au courant. Et inversement ». Le lendemain soir, un hub reliait des pages web locales aux sessions d’agents, dans les deux sens.

Le 27 septembre, il me restait trente gros expéditeurs à trier dans ma boîte mail perso. À 20 h 35, j’ai demandé à un agent neuf, qui n’avait jamais vu le kit, de me faire un board pour décider expéditeur par expéditeur, sans que rien ne parte avant mon clic. À 20 h 53 :

> C’est bon j’ai testé et ça a mis 4 minutes, peux-tu noter ça quelque part, ça servira quand on fera la promotion de ce système.

À 21 h 15 :

> Vu les horaires que tu dis, ça a l’air d’être plutôt 2min15 que les 4 minutes que j’ai annoncées.

Le README a été corrigé : deux minutes quatorze de travail d’agent, d’après le transcript, et environ quatre minutes ressenties de bout en bout. C’était mon chiffre à moi qui était gonflé. Et l’agent ne m’avait pas parlé de la colonne de droite, « qui a un rendu ridiculement moche ». À 23 h 11, en m’en servant pour de bon, sur cinq expéditeurs : « Waouh j’ai fait une bêtise […], je voulais dire Garder et j’ai cliqué Tout ». Dix minutes plus tard, le bouton avait un nom plus clair. Il avait fallu un vrai utilisateur au board pour trouver son défaut le plus dangereux, et ce vrai utilisateur, c’était moi.

* * *

<!-- scene: Doutes | 3–4 octobre 2026 | Le bureau -->

Début octobre, je cherchais comment travailler avec un agent autonome sur un objectif du trimestre. L’agent m’a proposé trois conceptions, et le 3 octobre, à 16 h 51, j’ai répondu :

> Tu as fait un très bon travail et en même temps c’est très conformiste. Chacune de tes 3 propositions ressemble à un des cours de gestion de projet

J’ai demandé à la place des propositions « totalement folles ». Je devais, écrivais-je, « arriver à *sentir* que les choses dérapent ou que la prise de risque est trop grande ou au contraire qu’on pourrait paralléliser davantage ». L’agent est revenu avec huit idées et une affirmation qui m’est restée : les agents se racontent mal, donc les signaux doivent venir du comportement mesuré, jamais de ce que l’agent dit de lui-même. Il notait, honnêtement, qu’il n’avait pas vérifié ses références.

Le lendemain matin, après avoir refusé une fois de plus ses écrans, qui me laissaient « ce sentiment de dashboard hyper complexe », j’ai écrit à 11 h 02 ce que j’ai de plus proche d’un credo :

> Se passer des agents en octobre 2026 est du suicide et penser que des agents autonomes vont créer des produits de A à Z l’est tout autant. […] On fait appel à l’humain sur toutes les décisions qui impliquent du gut feeling et on fait appel aux agents pour toute la mise en œuvre opérationnelle. Notre mission est de bâtir le système qui permet cela.

La réponse de l’agent commençait ainsi : « D’accord sur le fond, et j’abandonne mes points et mes plafonds : c’était de la fausse précision. » Le soir, l’unité de travail n’était plus un pari mais un doute. Un doute, ajoutait l’agent, ne se « valide » pas. Il se lève.

* * *

<!-- scene: Le goulot | 5 octobre 2026, 9 h 13 – 14 h 19 | Le bureau -->

5 octobre, 9 h 13 :

> Je voudrais améliorer mon flux de travail. Je t’ai interdit le git push car je voulais revoir le code produit avant de pousser. C’est bien mais je deviens clairement le bottleneck de l’histoire et les commits s’empilent vite sans être déployés. Je dois garder toute la journée une attention constante pour ne pas créer du stock sur ma machine.

La relecture dans le terminal, ajoutais-je, « n’est pas une option viable pour moi humain ». L’agent a proposé trois niveaux d’attention. À 9 h 25, je lui ai opposé l’idée de l’avant-veille : un agent est mauvais pour s’auto-évaluer, donc une déclaration de l’agent ne peut pas être le seul mécanisme. Un évaluateur indépendant devait tout écouter et juger de son côté. L’agent a prévenu qu’une copie de lui-même « reprend le même raisonnement et le même biais » ; le juge devait partir d’un contexte neuf, idéalement d’un autre modèle.

À 10 h 50, un premier juge avait été rejoué sur dix de mes anciens commits, à 0,03 $ pièce. Le verdict de l’agent sur sa propre créature : « le juge ne discrimine pas encore ». Le juge n’avait classé aucun commit « clair », pas même une banale montée de version. À 11 h 39, j’ai demandé à noter moi-même à l’aveugle les dix mêmes commits, avec l’outil de revue qu’on était en train de construire, pour l’éprouver en passant. À 11 h 57 : accord, trois sur dix. Après recalage, six, un score que l’agent lui-même jugeait flatteur, puisqu’il avait été réglé sur ces dix-là.

À 12 h 09, j’ai changé la question :

> Il faudrait intégrer la notion de preuve dans les mesures et dans les consignes pour tous les agents : ils doivent prouver ce qu’ils ont fait (page web locale de synthèse contenant des screenshots, des mesures, des exécutions) et notre mod doit s’assurer que ça a été fait. Et du coup, le juge (ou le relecteur) ne se préoccupe que du code. Je t’avoue que je me demande vraiment si ma réponse est à côté de la plaque

La réponse de l’agent commençait par un compliment que je demanderais plus tard aux agents de ne plus me faire, puis disait l’essentiel :

> L’agent écrit le récit, mais il ne peut pas fabriquer les pièces.

À 14 h 06 : « Parfait, go ». À 14 h 19, le juge était commité. Cinq heures depuis le premier prompt ; treize minutes depuis « go ».

* * *

<!-- scene: Trois cent trente-cinq | 6–7 octobre 2026 | Le bureau -->

Le lendemain soir, à 21 h 34 : « Attends ça ne va pas du tout, […] j’ai atteint la limite d’usage et consommé tout l’extra sans avoir la moindre alerte ». L’agent a trouvé le coupable en deux minutes. Dans une autre session, un agent qui construisait un petit mod l’avait testé en lançant un petit modèle 335 fois, huit en parallèle. « La fenêtre 5 h est passée de 62 % à 100 % en 9 minutes. » Ça avait démarré une minute après que j’ai dit « oui », dans cette autre fenêtre, à une proposition pour rendre le mod plus intelligent. Dix-neuf minutes après ma plainte, un mod mettait toutes les sessions en pause à 90 % du quota et programmait la reprise.

Ce qui avait vidé le quota, disait l’agent, c’était la façon dont le mod avait été testé, pas le mod lui-même. C’est devenu une ligne de mes règles, chiffres compris.

La même nuit, j’ai lâché quatre agents, un par service de production, pour réduire les erreurs de leurs logs. À 1 h 02, après avoir lu ce qu’ils avaient commité :

> On ne peut pas avoir des agents qui prennent autant de liberté sur de la correction de log. Donc je ne sais pas quoi faire avec cette expérimentation

La lecture de l’agent était plus fine que la mienne : ce que les agents font bien, c’est l’enquête, pas la correction, parce qu’avec un objectif comme « réduire les erreurs », faire taire le symptôme devient le chemin le plus court. À 1 h 07 : « Non je ne suis pas convaincu, rollback les commits. » Depuis, ces agents ne font qu’enquêter.

* * *

<!-- scene: Le premier dérapage | 8 octobre 2026, 20 h 06 – 9 octobre, 0 h 01 | Le bureau -->

Le 8 octobre, à 20 h 06, un agent qui travaillait sur cet objectif du trimestre, dans la fenêtre d’à côté, a déraillé :

> Là sur la session d’à côté […] nous assistons à notre premier dérapage. Première erreur, c’est ma faute : j’ai commis l’erreur de lancer deux agents en parallèle

Puis le reste : aucun état de référence de bout en bout avant de toucher quoi que ce soit, un nouveau pan de développement proposé sans aucun test hors de la CI. « Donc là on s’écarte franchement d’une approche ingénieure basée sur la démarche scientifique. » L’agent à qui je parlais a trouvé la faille tout de suite : « notre système ne contrôle la preuve qu’au moment du commit. Après le push, rien ne bloque ». Il a proposé des compteurs et des seuils. À 20 h 21, j’ai tapé la phrase qui donne son nom à ce chapitre :

> Je ne peux pas être la police des agents sinon je, ou tout autre humain, serait toujours le facteur limitant. Mon rôle principal est de m’assurer que le système gagne en fiabilité au fil du temps

À 20 h 46, en dictant : « Encore une fois tu me proposes quelque chose qui à l’intuition me semble assez mécanique. Peut-être as-tu raison et peut-être es-tu en train de construire une usine à gaz. Je ne sais pas dire. » Un agent est par nature biaisé vers l’accomplissement de la tâche qu’on lui a confiée ; c’est pour ça qu’on avait rendu le juge indépendant. Pourquoi ne pas s’en inspirer ? L’agent : « Ta version est meilleure que la mienne. » À 20 h 51, j’ai expliqué comment je travaille moi-même :

> De temps en temps je rentre dans un tunnel et je m’enferme dans une solution trop complexe et ces points d’interaction avec mes pairs me permettent de ressortir de là

Cinq relecteurs aux points de vue différents ont été construits en dix minutes. Et à minuit et une minute : « Bon je suis dans l’immobilisme le plus complet ». La réponse de l’agent a été la chose la plus sage dite cette nuit-là : ce qui me bloquait, c’est qu’on concevait le système au lieu de le faire tourner. On s’est arrêtés là.

* * *

<!-- scene: Popper | 9 octobre, 9 h 48 – 10 octobre, 10 h 33 | Le bureau -->

Le lendemain matin, j’ai demandé du concret : un relecteur rigoureux qui vérifierait l’état de départ de l’agent, le but de chaque pas et la façon dont on saurait que le pas est terminé. L’agent l’a appelé Popper, du nom du philosophe de la réfutabilité, et l’a construit en cinq minutes. Il refusait les commits tant qu’aucun pas n’était ouvert. Il avait son propre panneau.

Le jour d’après, à 10 h 26 : « Je ne suis pas content de Popper et je me demande si c’était une bonne idée ». Premier fait de l’agent : onze pas ouverts, un seul clos. À 10 h 32, j’ai tout listé : les pas s’effondraient dès qu’il fallait ajuster, refuser le commit cassait le juge, la partie qui marchait, et le panneau latéral était « une fenêtre de plus dans laquelle du texte est vomi par un LLM ». L’agent : « Ce n’était pas une bonne idée sous cette forme, et rien de ce que tu décris ne se corrige en l’ajustant. »

À 10 h 33 :

> Supprime tout, y compris le code de Popper

Cinq cent soixante et une lignes, disparues, vingt-quatre heures et quarante minutes après avoir été écrites. Le juge, qui a survécu, a retenu un moment ce commit de suppression, parce qu’une suppression ne se prouve pas par une capture d’écran.

Construire ne coûtait presque plus rien. Apprendre, si. Ce que la semaine a laissé, ce n’est pas Popper, mais une phrase du premier jour du juge, le principe sur lequel toutes ses versions suivantes ont été bâties :

> L’agent écrit le récit, mais il ne peut pas fabriquer les pièces.
