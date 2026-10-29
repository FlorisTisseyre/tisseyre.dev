---
title: "Le compteur"
period: "Février – avril 2026"
summary: "L’IA entre dans la maison par les évaluations de maths de ma femme. Ma première question à Claude Code ne porte pas sur le code mais sur le coût, et mon premier après-midi avec lui s’achève quand je vais voir par moi-même."
---

<!-- scene: Un dossier à elle | 23 février 2026 | À la maison -->

La première fois que l’IA a fait quelque chose pour quelqu’un avec qui je vis, c’était une évaluation de maths.

Ma femme est professeure de maths dans un collège. Le 23 février 2026, un nouveau dossier est apparu dans mes dépôts personnels, avec ses documents à elle : un chapitre sur les puissances, des exercices et leurs corrigés. Rien dans l’historique ne dit comment ils ont été faits, ni quel assistant j’ai utilisé ; l’outil dont je peux lire l’historique commence une semaine plus tard. Ce que dit le dossier, c’est qu’à partir de ce jour-là, son travail avait une place dans le mien.

J’en parle en premier parce que ça change l’enjeu de tout ce qui suit. Un bug dans un prototype, au travail, coûte un après-midi. Un corrigé faux coûte à une professeure sa crédibilité devant une classe.

* * *

<!-- scene: Le compteur | 2 mars 2026, 12 h 04 – 12 h 14 | Une base de code front-end -->

2 mars 2026, 12:04:51. Le premier lancement de Claude Code, tel que l’enregistre son fichier de configuration.

La première session s’est ouverte dans une base de code front-end. À 12:09:32, j’ai tapé `/model`, pour voir à quel modèle je parlais. À 12:10:45, je lui ai donné le chemin d’un test de composant et la consigne la plus simple possible :

> Lance et répare les tests

Trois minutes et demie plus tard, à 12:14:09, avant de dire quoi que ce soit sur la correction, j’ai demandé :

> Combien à couté cette requête

Deux fautes d’orthographe, que je préfère ne pas corriger.

Vingt et une secondes après, à 12:14:30, j’ai trouvé la commande qui y répond et j’ai tapé `/cost`.

Relu aujourd’hui, l’ordre de ces lignes, c’est toute ma méthode en miniature. Un outil nouveau me répare un test, et la première chose que je veux savoir, ce n’est pas si la correction est bonne. C’est ce qu’elle a coûté. Avant de faire confiance à quelque chose, je veux son prix, puis sa vitesse, puis son taux d’échec, en chiffres que je peux vérifier.

Le compteur est venu en premier. Tout ce qui, dans ce livre, ressemble à une méthode naît de ce réflexe.

* * *

<!-- scene: Toujours les mêmes erreurs | 2 mars 2026, 15 h 52 – 16 h 33 | Le même dépôt -->

L’après-midi a été moins flatteur.

À 15 h 52, j’ai ouvert une nouvelle session dans le même dépôt et je lui ai demandé de réparer les tests visuels, ceux qui comparent des captures de composants à des images de référence. À 16 h 15, je suis revenu avec :

> C’est fait et j’obtiens cette erreur sur tous les tests :

et quatre lignes d’erreur collées en dessous. « C’est fait » voulait dire que j’avais lancé ce qu’il m’avait dit de lancer. Ça n’avait pas marché.

Puis, à 16:17:38 :

> Toujours les mêmes erreurs

À 16:18:06 :

> Toujours les mêmes erreurs

À 16:18:25 :

> Toujours les mêmes erreurs

Trois fois en quarante-sept secondes. Aucune information nouvelle dans aucune des trois. Ce sont les lignes les moins flatteuses de toutes mes traces, et je m’y vois plus nettement que sur une photo : la main qui retourne au clavier plus vite que la tête, comme si répéter la plainte pouvait pousser la machine à faire plus d’efforts.

Elle n’en a rien fait. Et à 16 h 33, un quart d’heure plus tard, le ton change du tout au tout :

> Comment voir un rapport des résultats des tests visuels ?

J’avais arrêté de lui demander de régler le problème. Je demandais comment regarder le problème moi-même. Cette question est la fin de la scène, et d’une certaine façon le début de tout ce qui suit : quand un agent tourne en rond, la réponse n’est pas d’insister davantage. La réponse, c’est la preuve. Aller voir le rapport.

* * *

<!-- scene: Ligne 109 | 3 mars 2026, 15 h 23 – 15 h 58 | Le même dépôt -->

Le lendemain après-midi, je suis revenu au même code avec une autre posture.

> Explique-moi à quoi sert `&& derived.status === 'NOT_FOUND'` de la ligne 109 ?

> Pourquoi ne pas utiliser `recreateReport`, ça a l’air plus simple (ligne 118)

> J’ai envie d’un code très simple

Des questions avant les modifications. Des numéros de ligne. Une préférence dite simplement. Je ne demandais plus à l’agent de réparer ; je lui demandais d’expliquer ce qu’il avait écrit, ligne par ligne, jusqu’à ce que je sois d’accord, ou que ça change.

À 15:58:54, j’ai de nouveau tapé `/cost`.

En fin de journée, dans un dossier personnel dont je n’ai pas noté le but, j’ai demandé à un agent ce que faisait le dépôt, puis, une minute plus tard : « Ne serait-ce pas un orchestrateur d’agents ? » C’est la première fois que l’idée apparaît dans ce que j’ai tapé. Elle reviendrait, sous une autre forme, en juin.

* * *

<!-- scene: Deux versions d’une évaluation | 7 avril 2026, 20 h 56 – 8 avril, 0 h 07 | À la maison -->

En mars, j’ai tapé trente prompts dans Claude Code, sur trois jours. En avril, vingt-quatre, tous dans la même soirée. Cette soirée-là était pour la classe de ma femme.

Le 7 avril, à 20 h 56, j’ai commencé une nouvelle évaluation à partir d’un document existant et de quatre pages d’autres matériaux, le tout en Typst, un langage de composition qui traite un document comme du code. Entre 22 h 09 et 22 h 28, j’ai travaillé la page comme on travaille une mise en page avec un typographe patient :

> Diminue toutes les polices de 1pt

> J’ai commencé à mettre du 0.7 d’espace […] → propage cela au reste du document

> Un exercice ne doit pas être coupé entre 2 pages. Sais-tu faire cela ?

À 22 h 56, l’évaluation était commitée. Deux minutes plus tard, à 22 h 58, le vrai problème de la soirée est arrivé :

> Aujourd’hui j’ai une seule évaluation […] et j’en voudrais deux pour éviter les copies d’un bureau à l’autre.
> Quelle est la meilleure manière de s’y prendre ?

À 23 h 04, j’ai posé les contraintes, et ce sont les lignes les plus intéressantes que j’aie tapées ce printemps-là :

> Je ne veux pas changer l’ordre car c’est aujourd’hui par ordre de difficulté croissante.

> Je veux que les modifs apportées ne changent pas la difficulté […] j’ai besoin de garder le contrôle sur les valeurs proposées aux élèves.

> Il me faut une fiche synthétique de corrections avec les deux versions en colonnes.

Puis, à 23 h 08 : « D’abord on commite et on pousse l’actuel. Ensuite tu peux y aller ». Mettre à l’abri l’état qui marche avant de lâcher la machine. À 23 h 15 : « Tu as l’air d’être bloqué ». À 23 h 18, j’ai tapé un point, rien d’autre : ce qu’on tape quand on veut qu’un processus bloqué sache qu’on est toujours là.

À 23 h 54, le commit est tombé : deux versions, avec correction automatique.

Le fichier est toujours là. Une fonction construit l’évaluation à partir d’un sujet et d’un jeu de valeurs. Il y a deux jeux, A et B, et chaque nombre y est écrit noir sur blanc, là où une personne peut le vérifier et le changer. La dernière page est la fiche de correction, en deux colonnes, et ses réponses ne sont pas tapées à la main. Elles sont calculées à partir des mêmes variables que les questions, `#(varA.ex2_a * varA.ex2_x)`, si bien que le corrigé ne peut pas s’écarter de l’évaluation. Si quelqu’un change une valeur dans la version B, la correction change avec elle.

Voilà ce qu’est devenu « garder le contrôle ». La machine pouvait écrire la mise en page, la duplication, la tuyauterie. Les nombres sous les yeux des élèves restaient les miens, et la justesse des réponses était garantie par construction, pas par relecture.

* * *

<!-- scene: Cinquante-sept jours | Avril – juin 2026 -->

Après 23 h 18, le 7 avril, je n’ai plus rien tapé dans Claude Code pendant cinquante-sept jours. Pas un seul prompt en mai.

Le silence est celui d’un outil, pas du travail. Le 12 mai, j’ai rejoint une nouvelle équipe, et mon premier commit dans son dépôt, le jour même, arrivait avec une règle pour agents sur la sûreté de son *event store*. Les règles sont entrées les premières, avant le code.

Pourquoi Claude Code s’est tu en avril, et pourquoi il est revenu comme il l’a fait en juin, les traces ne me le disent pas. Je sais seulement comment il est revenu : le 3 juin, avec un plantage dans un atelier que je préparais pour le lendemain matin. C’est le chapitre suivant.

Ce que mars a laissé, c’est la question que j’ai posée avant toutes les autres, et la commande qui y répond.

> /cost
