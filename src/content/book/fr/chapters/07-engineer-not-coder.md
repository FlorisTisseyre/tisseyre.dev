---
title: "Ingénieur, pas codeur"
period: "Juin – août 2026"
summary: "Un été de règles apprises à force de les répéter : mesurer les tokens, donner à l’agent et à moi la même sortie, commiter sur main et me laisser pousser, tout annuler quand ça part de travers. Fin août, j’écris qui je suis en cinq mots."
---

<!-- scene: Très déceptif | 12 juin 2026, 11 h 33 – 13 h 34 | Le bureau -->

Juin s’est terminé sur 758 prompts, contre aucun en mai. Quelque chose s’était allumé. Les prompts de ce mois-là parlent moins de ce que je voulais faire construire que de la façon dont je voulais travailler, et beaucoup des règles qui me guident encore y ont été tapées pour la première fois, le plus souvent sous le coup de l’agacement.

Le 12 juin, j’ai voulu savoir si un script pouvait remplacer une partie du travail quotidien d’un agent. J’ai conçu le test moi-même, à 11 h 33 : mettre de côté le travail du jour, noter la consommation, lancer un agent parti d’un contexte vierge avec une seule consigne, noter l’écart, puis faire comparer la qualité des deux résultats par *un autre* agent. Celui qui ferait le travail ne serait pas celui qui le jugerait.

À 12 h 13 :

> C’est fini : consommation 7 700 tokens pour le nouveau contre 7 400 tokens pour le précédent → très déceptif

À 13 h 34 :

> Ah mince non, l’authent n’était pas bonne.

Le script s’était rabattu sans rien dire sur le chemin coûteux, parce qu’une connexion avait expiré. L’« échec » était un défaut de la mesure. J’ai demandé que le script s’arrête net dans ce cas — « ça m’évitera de cramer des tokens pour rien » — et j’ai écrit que je referais une tentative lundi. Une semaine plus tard, la nouvelle façon de faire coûtait mesurablement moins cher, et elle est devenue obligatoire.

Cette scène, c’est le réflexe de mesure qui se prend lui-même en défaut. Le premier chiffre était faux, et je ne l’ai su que parce que je m’étais donné un moyen de le vérifier.

* * *

<!-- scene: La même sortie pour nous deux | 14–21 juin 2026 | Le bureau -->

Le 14 juin, à 21 h 02, j’ai demandé une version de la sortie des tests de l’outil de build faite pour les agents : seulement les tests en erreur et la raison de l’erreur, aucun autre bruit. À 21 h 53, j’ai ajouté la condition qui comptait le plus :

> Les mêmes sorties exactement que le sous-agent. Comme ça […] ça me permet aussi de voir si il y a du bruit qui se glisse à l’intérieur des choses ou si il manque de l’information.

Si l’agent et moi lisons la même chose, je peux juger ce à partir de quoi il travaille. J’ai demandé un mode brut pour voir l’original, que les échecs en double ayant la même cause soient fusionnés, et un décompte des tokens économisés. Le lendemain matin, pour les fronts, j’ai demandé à l’agent de casser le code exprès :

> N’hésite pas à créer des erreurs temporaires dans le code et les tests pour voir comment sortent les erreurs.

Pendant la semaine qui a suivi, les petits outils se sont succédé. Le 17 juin, une ligne de commande pour l’outil de tickets, parce que « j’essaye de réduire par tous les moyens possibles la consommation de tokens ». Le 18 juin, un outil qui dessine la forme d’un fichier, à propos duquel j’ai tapé « quitte à ce que je doive faire une grande partie à la main », avant de réclamer des parutions sérieuses montrant un impact réel avant de l’adopter, puis « je ne veux plus de skills », seulement des scripts. Le 21 juin, après une matinée à enchaîner des appels à un service de monitoring passés dans un parseur JSON :

> J’ai l’impression d’avoir réinventé la roue carrée.

Je ne l’ai pas jetée. « Je vais laisser l’idée faire son chemin. » Certaines idées ont besoin de quelques jours dans un tiroir avant qu’on sache ce qu’elles valent.

* * *

<!-- scene: Cinquante et un gigaoctets | 12–19 juin 2026 | Le portable -->

La même semaine, j’ai essayé de faire tourner des agents de code sur ma propre machine. Le 12 juin :

> Quel est le modèle le plus pertinent que je puisse faire tourner sur un mac M5 32 Go de mémoire pour des agents de codage ?

L’idée tenait la route. Une partie du travail n’est pas urgente : les refactorings, la correction des failles de sécurité, l’analyse de code, la couverture de tests. « Si c’est très long mais de bonne qualité à la sortie, ce n’est pas un problème, je laisse tourner en arrière plan, voire même je laisse tourner la nuit entière. » Les modèles payants resteraient pour le travail qui comptait.

Le 14 juin : « J’ai essayé qwen3-coder-next mais il consomme 51 Go de RAM. » Puis : « Explique moi ce qu’est la quantisation. » Le 19 juin, le verdict, dans les faits sinon dans les mots : les modèles que j’avais installés n’étaient « pas vraiment utilisables car quand je travaille, j’ai plusieurs ide et plusieurs onglets […] ouverts, ce qui limite énormément la RAM disponible ». J’ai demandé que la RAM nécessaire à chaque modèle soit inscrite dans son nom, pour ne pas avoir à m’en souvenir. Plus tard dans la journée, les modèles locaux ne répondaient plus que par un token de fin de message, et rien d’autre.

Nulle part je n’écris que j’abandonne. J’arrête simplement d’en parler. Une semaine de curiosité, une leçon utile sur la mémoire, et un outil pour redémarrer un serveur local dont plus rien, dans les traces, ne se sert ensuite.

* * *

<!-- scene: Tu commites sur main, je pousse | 22 juin – 8 juillet 2026 | Plusieurs dépôts -->

Voici comment naît une règle dans mon système. Les traces de ces deux semaines le montrent mieux que n’importe quel principe que je pourrais énoncer.

22 juin, 8 h 15 :

> D’où sort la règle de PR obligatoire, je n’en veux pas.

8 h 19 : « Je veux que tu fasses des commits sur main, et qu’ensuite je les revoie et décide de les envoyer. » 8 h 20 : « Comment faire en sorte que ton erreur ne se reproduise pas à l’avenir ? »

25 juin, 10 h 01 : « Non le build est rouge sur main, tu n’as pas attendu assez longtemps. » 10 h 05 : « Pourras-tu te souvenir de ça à l’avenir ? Peut-être dans mon CLAUDE.md perso. » À 12 h 23, une fois de plus :

> Non je ne veux pas de PR. Tu commites sur main, je pousse. Mets à jour tes consignes pour que tu ne contreviennes plus jamais à mes consignes.

Le 7 juillet, je l’ai affinée pour en faire la règle que j’ai encore : trunk-based par défaut, et me demander si je veux une branche seulement pour un développement sensible, parce que « la branche permet à un collègue de faire une vraie review avant intégration sur main ». Le 8 juillet, à 14 h 37, l’agent a créé une branche que je n’avais pas demandée :

> Non je ne veux pas de branche arrête de faire ça. Je veux que tu interdises par config globale le git push, y compris dans une branche.

Dit une fois, dans une conversation. Dit deux fois, écrit dans un fichier. Dit une troisième fois, transformé en un mécanisme que l’agent ne peut pas contourner. Beaucoup des règles qui comptent pour moi sont passées par ces trois stades, et la plupart sont nées de la même phrase : comment faire en sorte que ça ne se reproduise pas ?

Deux jours plus tard, j’ai demandé le contraire de la délégation. Je voulais faire une modification moi-même et apprendre le code en chemin :

> En fait, je voudrais faire les modifs moi-même donc je voudrais que tu me guides […] je veux faire des baby-steps en tdd et pouvoir commiter et faire relire par mon collègue.

À 15 h 49, le même après-midi : « Je m’excuse mais je ne vois pas le Controller en première étape. Est-ce moi qui rate quelque chose ou toi ? » Une question honnête, encore. Je n’ai pas présumé que la faute venait de la machine.

* * *

<!-- scene: Rollback tout | 10–14 août 2026 | Une intégration partenaire -->

En août, j’ai repris une intégration partenaire que je n’avais pas écrite, pendant qu’un collègue était en congés. Le 10 août :

> Je ne suis pas à l’origine de ce code, donc j’aimerais que tu me guides dans l’analyse de tout ça : ce qui est fait, où ça se trouve et qu’est-ce qu’il reste à faire pour finaliser tout ça.

Et à 13 h 37 : « Que puis-je avancer sans ambiguïté ? »

Le lendemain, l’agent a avancé avec beaucoup d’ambiguïté. Le 11 août, à 17 h 52 :

> Je ne suis pas du tout à l’aise avec l’approche dans le code et je m’attendais à ce qu’on en discute avant que tu fasses toi même des choix d’implém. […] je ne comprends pas de quoi il retourne et pourquoi ton code embarque des fallbacks.

À 18 h 10, il avait modifié une configuration de production avec une syntaxe qu’aucun de nos dizaines de backends n’utilisait. « Donc soit on trouve une autre manière qui ne change pas la config de prod, soit on laisse tomber. » C’était le dernier prompt de la journée.

12 août, 09:48:43, après avoir dormi dessus :

> Bon rien ne va, rollback tout et on reprend un pas après l’autre ensemble.

À 9 h 57 : « On attaque tout petit […] on ne documente pas à outrance […] Fais moi une synthèse avant de toucher quoi que ce soit. » L’après-midi est passé dans les noms : pourquoi `SshjFeedUploader` et pas `SftpFeedUploader`, pourquoi `PublishFeeds` et non `UploadFeeds`, et puis : « Pardon je n’avais pas vu qu’il y avait un dossier usecase. » À 16 h 31 : « Un pas bien plus petit […] un appel http basique non authentifié. »

Le 14 août, les commits ont été redécoupés comme ils auraient dû l’être dès le départ, et j’ai écrit, pour mémoire : « Souviens toi qu’on adopte toujours une approche baby step à l’avenir. » Une dizaine de jours plus tard, j’annonçais la fonctionnalité en production.

Revenir en arrière n’est pas un échec du travail avec les agents. C’est la chose la moins chère du monde, si l’historique est propre. Ce qui m’a coûté, c’est la veille, quand j’ai laissé l’agent prendre de l’avance sur une décision qui me revenait.

* * *

<!-- scene: Cinq mots | 24–25 août 2026 | Le bureau -->

Le soir du 24 août, je mettais en mots, dans un fichier à moi, ma façon de travailler. À 19 h 50, j’ai tapé la phrase autour de laquelle je tournais depuis le début de l’été :

> Je voudrais affirmer davantage ma posture : je suis un ingénieur et en tant que tel je trouve et mets en place des solutions concrètes à des problèmes. J’utilise l’IA pour amplifier mon ingénierie.

Et, dans la foulée, plus court :

> Je suis un ingénieur, pas un codeur.

Le lendemain, à 17 h 11, j’ai lu ce qu’on en avait tiré et ça ne m’a pas plu du tout : « Je veux une posture positive, tournée vers l’avenir, pleine d’entrain et d’énergie. » Une phrase construite sur un « pas » vous définit par ce que vous refusez. À 18 h 27, j’ai réessayé : un ingénieur qui résout des problèmes concrets par des solutions pragmatiques, avec les agents comme « un amplificateur de cette démarche ». La version qui est restée est plus courte :

> Je suis ingénieur : je transforme des problèmes réels en solutions qui marchent. Les agents en décuplent la portée.

Le document a aussi gagné une règle de vocabulaire que j’ai gardée : dire « les agents » plutôt que « l’IA ». C’est plus précis, et ça dit que je les pratique au lieu d’en parler.

À 18 h 59, en relisant la façon dont j’avais décrit mon propre travail, j’ai vu le décalage :

> Je me rends compte en te disant tout ça que mon expérience […] est pleine de techno mais pas très précise sur les réalisations et la valeur business apportée. […] on la réorienterait comme le ferait un ingénieur produit.

Huit minutes plus tôt, à 18 h 51, un nouveau fichier avait été créé pour tout recueillir, décrit dans son commit comme la « source de vérité unique ». Il l’est toujours.

Cinq mots, « un ingénieur, pas un codeur », ont donné son titre à ce livre, et je viens d’avouer que j’ai demandé qu’on les réécrive en positif. Les deux versions sont vraies. La négative, c’est la façon dont je l’ai dit la première fois. La positive, c’est ce que je fais.
