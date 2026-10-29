---
title: "Le juge après le juge"
period: "18 – 28 octobre 2026"
summary: "Le système reçoit son nom, une porte qui ne réveille les agents que sur un fait, et un juge qui les harcèle pour obtenir des preuves afin que je ne juge que ce qui reste. Le dernier jour, c’est désastreux, puis rapide, et je découvre que la chose la plus lente de mon ordinateur, c’était mon propre outillage."
---

<!-- scene: Le monde a changé | 18 – 19 octobre 2026 | Le bureau -->

Le 18 octobre, à 19 h 23, l’atelier avait trouvé sa forme depuis quelques heures :

> Depuis le monde a changé et je veux mettre cette notion de spaces / projects au cœur de mon système.

Mon travail, le livre de ma femme, les études de ma fille et l’outillage lui-même auraient chacun leur espace. À 19 h 41, j’ai tapé la phrase citée au chapitre deux, sur un système au-dessus de tous les outils et attaché à aucun. À 19 h 46, j’ai demandé que sa mémoire devienne « une capacité comme un cerveau humain d’intervenir au moment approprié ». À 23 h 38 : « J’ai du mal à faire le distinguo entre le harness et Jarvis au final. » L’agent : « La distinction est artificielle, c’est de ma faute. […] Un seul nom, Jarvis. » À 23 h 39 : « Oui stp. »

Le lendemain matin, à 8 h 54, la plus petite et la plus utile idée de la semaine. Chaque agent mettrait à jour l’état de son sujet dès qu’il finirait une étape, « de sorte qu’il suffit de lire l’état au démarrage […] aucun appel, juste la lecture du suivi ». Un court fichier par sujet, réécrit à chaque fois, lu en premier par celui qui l’ouvre ensuite, humain ou agent. Le soir, un agent m’a dit qu’un nouveau terminal s’ouvrait désormais en moins d’une seconde, contre cinq. J’ai répondu : « Non c’est toujours bien plus lent que tu ne dis, mesure […] » Et je lui ai donné le protocole : cliquer, taper, chronométrer.

* * *

<!-- scene: Ne réveiller que sur un fait | 21 octobre 2026, 19 h 58 – 21 h 59 | Le bureau -->

Le 21 octobre, je voulais que les tâches d’entretien récurrentes de mon travail se fassent sans moi, pour « me décharger l’esprit tout en étant irréprochable sur la maintenance de la prod ». À 21 h 17 : « Je ne veux pas réinventer la poudre si des initiatives opensource ont déjà bien avancé sur le sujet, quitte à prendre du payant pas trop cher. » Et à 21 h 39, j’ai fixé l’architecture en une ligne :

> Le déclencheur […] est un cron et des scripts déterminent sans appel à un LLM s’il y a lieu de réveiller un agent.

L’agent : « La porte déterministe est la bonne architecture : le coût est nul tant que rien ne bouge, l’agent ne se réveille que sur un fait, et chaque passage laisse une preuve. » Chaque contrôle sort une empreinte. Vide : rien à faire. Inchangée : déjà traité. Nouvelle : on réveille quelqu’un. Et un garde-fou que j’aurais oublié : un contrôle qui échoue lui-même doit s’allumer en « surveillance aveugle », parce que « le silence ne doit jamais vouloir dire “ça ne tourne plus” ».

Pendant sa première semaine, la porte a lancé 2 686 contrôles. Sur ce total, 2 143 se sont terminés par « ok », sans qu’aucun modèle soit appelé. L’idée du 11 juin, un script prévisible avant le moindre token, était devenue la forme du système entier.

* * *

<!-- scene: Une nuit avec Orca | 22 octobre 2026, 1 h 13 – 8 h 47 | Le bureau -->

La nuit suivante, j’ai essayé Orca, le produit open source le plus solide que j’avais trouvé pour faire tourner beaucoup d’agents à la fois. À 1 h 28, c’était « plus visuel que mon montage ». À 1 h 49 : « Attends pourquoi Orca s’accroche à un repo. Du coup, exit la capacité de faire des modifs multi repos. » À 2 h 12 :

> J’ai l’impression de me faire des nœuds à la tête avec Orca alors que c’était censé me simplifier la vie

Le verdict de l’agent, à 1 h 56, était structurel : le produit supposait « une tâche = un repo », et mes sujets en couvrent plusieurs ; ce qu’on perdait là, « aucun réglage ne les rendra ». À 2 h 55, il m’a recommandé de personnaliser le terminal que j’avais déjà. À 8 h 47, de nouveau réveillé, j’ai nommé le vrai ennemi :

> Ce flux incessant de texte brut dans le terminal est la cause numéro 1 du problème.

Une nuit à essayer le meilleur du marché, puis à l’abandonner, m’a coûté moins qu’une semaine à construire la mauvaise chose. J’y reviendrais six jours plus tard, pour lire son code plutôt que pour m’en servir.

* * *

<!-- scene: Le juge après le juge | 25 octobre 2026, 19 h 24 – 20 h 55 | Le bureau -->

Le 25 octobre, le juge du chapitre sur le goulot tournait depuis trois semaines, et ce qu’il produisait m’était devenu illisible. À 19 h 24 :

> Aujourd’hui il faut revoir le système de preuves car il est totalement inutilisable pour un humain, c’est du charabia de LLM. […] Et puis bon, le juge pourrait harceler le modèle jusqu’à obtenir toutes les preuves nécessaires sans avoir besoin de m’impliquer. De cette manière je n’agis plus que comme un juge après le juge.

J’ai listé les preuves par type de changement. Une capture d’écran pour tout ce qu’une personne voit. Pour toute modification d’une interface entre systèmes, la preuve que l’autre côté ne va pas casser. Pour tout mail ou message, une vérification du ton, de la langue et de la forme.

L’agent a répondu avec des mesures de son propre juge. Son niveau d’attention le plus léger ne rejoignait mes verdicts que dans 68 % des cas, et il était huit fois trop prudent ; la plupart de ce qu’il me signalait étaient des questions qu’il aurait pu poser à l’agent. Le principe proposé est devenu la règle : « Tout ce qui se vérifie, le juge l’exige de l’agent, en boucle, jusqu’à l’avoir. À toi ne remontent que les choix. » À 19 h 47, le nouveau juge était commité, avec quatorze types de preuve. Dix-neuf centimes par jugement. Le même jour, rejoué sur quinze de mes revues passées, le juge est passé de zéro accord avec moi à neuf ; les écarts restants étaient des questions produit qu’il devait me poser.

Une heure plus tard, dans une autre fenêtre, j’ai écrit la phrase qui explique pourquoi cela comptait tant :

> Je veux surtout ne plus m’interdire de faire car c’est aujourd’hui le facteur limitant de ma productivité avec les agents.

* * *

<!-- scene: Le PIN | 26 octobre 2026, 12 h 01 – 20 h 44 | Deux dépôts -->

Le lendemain, le nouveau juge a mérité sa place. La fonctionnalité concernait une livraison : quand le coursier exige un code PIN à la remise, le client doit le voir sur la page de sa commande. Deux dépôts, un back-end et un front-end, une journée.

À 12:01:45, quatre demandes de preuve sont arrivées dans la même seconde, premier tour sur trois. L’une d’elles réclamait un vrai appel à l’environnement de test du partenaire, parce que le test de l’agent ne vérifiait qu’un fichier JSON local. À 14 h 46, en vérifiant les vrais logs de l’environnement de test comme le juge l’avait exigé, l’agent a découvert que le framework écrivait par réflexion chaque champ d’une commande dans les logs. Sa protection soigneuse du PIN ne servait à rien.

> La vérification des logs a révélé un vrai bug […] le PIN, qui aurait été écrit en clair dans les logs.

À 14 h 57, il l’avait corrigé et avait écrit un test qui passe par le vrai composant de log, rouge sans le correctif. Aucune lecture du diff ne l’aurait repéré ; le diff avait l’air juste. Le soir, à 20 h 43, j’ai demandé : « Pourquoi autant de commits ? Il n’y a qu’un thread là non ? » Une minute plus tard, sept commits n’en faisaient plus qu’un, et avant la fin de la nuit, « un commit par fonctionnalité », correctifs fondus dedans, était une règle de l’outil.

De mon côté, toute la fonctionnalité a coûté six décisions et deux commits lus. L’agent a modifié vingt-sept fichiers et on lui a réclamé quatre-vingt-une preuves.

* * *

<!-- scene: Je revis | 27 octobre 2026, 20 h 36 – 20 h 39 | Le bureau -->

Le 27 octobre a été la journée la plus chargée qu’ait connue le dépôt : 143 commits. À 20 h 36, dans la vue sombre d’où je surveille tous mes agents à la fois :

> Dans cette interface très sombre, le blanc fait assez mal aux yeux, y a pas moyen d’atténuer un peu cet effet ?

Une minute plus tard, le texte principal était passé d’un gris à un gris un peu plus sombre, le contraste de dix-sept pour un à douze pour un, « toujours bien lisible », avec une capture avant et après. À 20 h 39 :

> Non c’est magnifique, je revis d’un seul coup. Sujet clos.

Trois minutes, sur cent quarante-trois commits. Je garde cette scène parce que les traces de mon année sont pleines de grandes affirmations, et que celle-ci est petite et vraie : ce que je construisais était pour mes yeux et ma tête, et quand ça les a ménagés, je l’ai senti.

* * *

<!-- scene: Désastreux | 28 octobre 2026, 10 h 52 – 18 h 23 | Le bureau -->

Le matin du 28 octobre, j’ai rappelé à un agent à quoi tout cela servait :

> N’oublie pas que le seul et unique but de Jarvis est de limiter la charge mentale que prennent les différentes actions/activités de mon travail d’ingénieur afin de me permettre d’accélérer sans pour autant perdre ma santé mentale au passage.

Et ce que je voulais ressentir : « Dès que j’ai confiance que l’agent est lancé en bonne voie et autonome, je ferme le sujet dans mon esprit et dans l’interface. »

À 16 h 31 :

> Bon le résultat des dernières sessions est désastreux : l’interface censée alléger la charge mentale en sortant de cmux est catastrophique avec une latence qui rend dingue.

L’agent était d’accord. Une quarantaine des cinquante derniers commits avaient porté sur l’apparence, et la seule boucle qui comptait, « je réponds → je vois la réponse », n’avait jamais été mesurée. Il a proposé de revenir au terminal. À 16 h 44 :

> Je serais navré de capituler […] Si à la fin toute l’action se passe dans le terminal et bien c’est un échec complet. J’aimerais savoir comment font les autres […] sans sacrifier la réactivité ?

À 16 h 45, l’agent a trouvé la vraie cause de la lenteur : l’interface lisait le texte des agents à l’écran et tapait au clavier à leur place. « Elle ne vient pas de l’idée d’une interface façon Jarvis. […] on peut faire pareil sans capituler. » À 17 h 21, une nouvelle ligne s’affichait en dix-sept millisecondes, contre jusqu’à quatre secondes avant. Quand sa recherche s’est appuyée sur des résumés, je lui ai dit de lire le code source des projets qu’il citait, et trois agents y sont allés. À 18 h 23, j’ai écrit ce qu’était devenu tout l’exercice :

> Ce n’est plus : « Floris refabrique des outils du marché », mais « Floris combine les outils de référence du marché pour s’en faire un super outil ».

* * *

<!-- scene: Deux millisecondes | 28 octobre 2026, 17 h 32 – 19 h 57 | L’ordinateur portable -->

L’autre lenteur était plus ancienne. Depuis des jours, lancer quoi que ce soit sur mon ordinateur portable paraissait lourd. Le 28 à 17 h 32, lancer le programme le plus trivial prenait une demi-seconde. Le logiciel de sécurité de l’ordinateur contrôle chaque programme lancé, un par un, pour toute la machine, et à 18 h 05 l’agent a mesuré environ 255 millisecondes par lancement, quel que soit le programme. Ça ressemblait à une taxe fixe.

À 18 h 26, il a fait le compte :

> Jarvis lance 15 000 à 18 000 processus par heure. La file […] plafonne à environ 4 lancements par seconde, soit environ 14 400 par heure. Elle est donc saturée en permanence.

La taxe, c’était moi. Mes propres outils, qui interrogeaient, vérifiaient, rafraîchissaient, inondaient la file où tous les autres programmes devaient attendre. Quatre agents ont passé en revue chaque lanceur en parallèle, classés par lancements à l’heure, et les ont corrigés en partant du haut : une bande à l’écran lançait à elle seule 7 200 processus par heure ; un appel d’outil démarrait dix-huit programmes là où un seul suffisait. À 19 h 57 :

> Mesuré après ta relance […] : 10 lancements prennent 0,03 à 0,16 s, contre 2,9 à 3,3 s ce soir à 18h27 […] Un lancement isolé prend environ 2 ms, au lieu de 255 ms.

J’avais failli écrire aux gens qui gèrent l’ordinateur pour me plaindre de leur logiciel. Le brouillon n’est jamais parti : son postulat, un coût fixe, était faux. Ce qui est entré dans mes règles à la place, c’est un contrôle que n’importe qui peut lancer, et un chiffre sous lequel il doit rester :

> `time (for i in {1..10}; do /usr/bin/true; done)` doit rester sous 0,2 s.
