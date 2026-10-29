---
title: "Un badge qui casse"
period: "Septembre 2026"
summary: "En deux semaines, je construis avec des agents un site d’entraînement aux maths pour la classe de ma femme, et ceux qui s’en servent me corrigent à chaque pas : ma femme, mes enfants, et une classe d’ados qui m’expliquent qu’un badge qui se casse sans conséquence n’a aucune importance."
---

<!-- scene: Samedi matin | 12 septembre 2026, 10 h 27 – 13 h 09 | La maison -->

Le 12 septembre 2026 était un samedi. À 10 h 27, j’ai tapé le prompt le plus long que j’aie écrit jusque-là.

Ma femme enseigne les maths à des élèves de treize ans. J’ai demandé un site pour sa classe : les élèves se connectent avec leur compte de l’école, choisissent leur classe et s’entraînent ; elle voit d’un coup d’œil où en est chacun. « Je suis sur le chapitre de Pythagore, où en est ma classe, qui a du mal, qui maîtrise. » Quatre niveaux par compétence, d’après le programme officiel. Des exercices variés, sur le fond comme sur la forme, pour ne lasser personne. Un README centré sur le but, pas sur la technique. Et puis trois lignes que je signerais encore aujourd’hui :

> Les détails techniques ne m’intéressent pas. Je veux obtenir un site attractif pour les élèves et utile au quotidien.

> C’est un peu flou dans ma tête la mécanique donc échangeons dessus.

> Pose toutes les questions nécessaires afin d’avoir un résultat pédagogique et opérationnel hors du commun.

Elle était dans la même pièce que moi, comme je l’ai écrit à 14 h 33 cet après-midi-là : « on espère finir pour lundi ». La matinée est passée en questions. À 11 h 14, j’ai proposé de montrer chaque type d’exercice dans un catalogue de composants, pour les juger avant de rien construire. À 11 h 52, j’ai relayé sa crainte, celle contre laquelle tout le site allait se construire : que les élèves pensent maîtriser le chapitre en cours et filent en avant. « Il faut donc être malin dans la manière dont on présente les choses à l’élève pour le dissuader sans pour autant lui interdire. » À 12 h 05, à propos des exercices bâtis sur les centres d’intérêt des élèves : « Mais il ne faut pas non plus tomber dans l’excès où un élève voit toutes les maths autour de problèmes de basket. » Il s’agissait de leur faire comprendre et *sentir* que les maths sont partout dans la vie réelle.

À 13 h 08 : « Feu vert sur tout ». À 13 h 09, le premier document du projet était commité : une pédagogie, écrite avant la moindre ligne de code. La phrase qui y pose le problème, rédigée par l’agent d’après ce que nous avions dit, en reste le meilleur résumé :

> Les élèves confondent « j’ai réussi trois exercices d’affilée » et « je maîtrise ».

* * *

<!-- scene: La famille teste | 12–13 septembre 2026 | La maison -->

Au milieu de l’après-midi, la famille testait. À 15 h 18, ma fille a buté sur une consigne ; formulée comme une question directe sur l’étape fausse du raisonnement, elle l’aurait comprise tout de suite. Elle a aussi touché l’étiquette d’une figure, et rien ne s’est passé. Cinq minutes plus tard, le toucher marchait. À 18 h 58 : « Ma fille vient de faire sa première session et il n’y a eu qu’une seule question. Ça paraît court non ? » Deux minutes plus tard, ça ne l’était plus.

Chaque remarque de la famille devenait un correctif en quelques minutes. Ce rythme est le sujet de ce chapitre : la distance entre le moment où quelqu’un remarque et celui où la chose a changé.

Le lendemain matin, 13 septembre, à 11 h 21 :

> Ma femme vient de faire une série d’exercices et le résultat est désastreux : quand elle passe d’un exercice à l’autre dans sa session, les exercices se retrouvent prérépondus.

Un verdict du serveur, arrivé en retard, se posait sur l’exercice suivant si l’on avait déjà appuyé sur Suivant. Corrigé à 11 h 28, déployé à 11 h 29. À 11 h 40, une autre de ses mesures : quatre secondes pour obtenir la correction d’une réponse. « Ce n’est pas acceptable dans une interface moderne. Regarde sur internet quels sont les standards du marché, note-les et trouve des solutions pour cela. » La cause était géographique : les fonctions du site tournaient en Virginie, la base de données était à Paris, et une réponse enchaînait huit requêtes d’affilée à travers l’Atlantique. Vingt-cinq minutes plus tard, les fonctions étaient à Paris. Le verdict s’affiche maintenant en quelques millisecondes. À 12 h 51 : « Excellent résultat. »

Le même matin, à 10 h 18, j’avais appris l’autre leçon du week-end :

> Oula ton approche a explosé mon quota de token pour la tranche de 4h mais a même consommé 58% des tokens Fable pour la semaine. […] Donc apprenons ensemble.

Douze agents du modèle le plus cher écrivaient des exercices en parallèle, jusqu’à ce que les limites de débit les coupent, au bout de 417 exercices à moitié faits. Le fichier des coûts, que le projet tient toujours, garde parmi ses leçons ces quatre mots : « Jamais Fable en masse ».

Le soir, j’ai corrigé à la main quarante exercices générés. À 23 h 35 : « Il est hors de question que je refasse, ça m’a pris deux heures. » Mes corrections sont donc devenues un guide de style, et les agents ont réécrit vingt chapitres d’après lui avant une heure du matin. Mes deux heures n’ont été dépensées qu’une fois.

Le lendemain matin, le site a trouvé son nom. Le premier candidat était « trop scolaire, trop froid » ; aucun des autres n’a plu à ma femme. À 9 h 10 : « Regarde les domaines pour “Tan pi” ». À voix haute, ça fait *tant pis*. La mascotte hausse les épaules.

* * *

<!-- scene: Vingt chapitres en vingt semaines | 15 septembre 2026, 17 h 54 – 23 h 46 | La maison -->

Le 15 septembre, à 17 h 54, j’ai démonté en quatre objections numérotées le système de progression que j’avais demandé trois jours plus tôt. La deuxième était arithmétique :

> 2 jours pour un palier X 5 paliers = 10 jours par compétence. 3 ou 4 compétences par chapitre. Mais 20 chapitres à parcourir en plus ou moins 20 semaines de l’année scolaire. Conclusion : même si un élève hyper assidu se connecte tous les jours, il va courir comme un gros malade pour avoir tous les paliers.

Je l’avais testé sur son compte : dix sessions, pas un seul badge. « Un gros bazar incompréhensible à l’opposé de ce qu’on cherche à obtenir : un système clair, intuitif et qui donne envie de se dépasser. » À 18 h 20, j’ai écrit ce que le site devait faire à la place, la phrase à laquelle répond tout le reste du site :

> Je peux apprendre vite et être excellent le lendemain mais j’aurais tout perdu en trois jours, en gros le site reproduit le vrai mécanisme d’apprentissage sans faux-semblant

À 20 h 42, l’idée est arrivée : un badge qui se fissure, avec sa durée de vie restante en jours. Un cercle coupé en autant de morceaux que le chapitre a de compétences ; une bonne réponse construit un morceau, une mauvaise en casse un peu. À 20 h 56 : « Je pensais à une pièce qui tournait comme si elle était réelle en 3D. » Six minutes plus tard, un prototype existait, et l’heure suivante est passée sur son éclairage, jusqu’à 22 h 13 : « Ok là ça envoie du steak ».

Et puis, à 23 h 41, un doute sur les ados, que j’ai tapé comme un pari :

> Si je devais parier, je parierais sur l’option « mais c’est trop dur madame ». Et comme la persévérance n’est plus ce qu’elle était, tout système de blocage va être un super motif pour abandonner.

Alors, à 23 h 46, j’ai retiré la conséquence. Un palier atteint resterait atteint « jusqu’à la nuit des temps », ai-je écrit, puis, entre parenthèses, la clause la plus honnête de la nuit : « (ou jusqu’à ce qu’on découvre les usages par les élèves) ».

* * *

<!-- scene: La première nuit planifiée | 15–16 septembre 2026, 23 h 56 – 6 h 40 | La maison -->

À 23 h 56, j’ai demandé que la refonte devienne un plan, « car un autre agent va bosser toute la nuit dessus et je ne serai pas là pour le suivre ». À 0 h 28, je l’ai lancé :

> Exécute les 9 lots dans l’ordre du § 0, avec des sous-agents Opus (3 en parallèle max), un commit par lot sur main, lint/typecheck/test verts avant chaque commit, captures Playwright par écran. Priorité : /prof/methode prêt pour 8 h.

Le plan se terminait sur une règle pour les décisions que personne n’avait prévues : choisir l’option la plus simple à expliquer à un élève, la noter, continuer. Le journal des agents dit que la nuit a couru de 0 h 30 à 2 h 45, avec une limite de session qui en a tué deux, relancés vingt minutes plus tard. La page de la professeure était prête à 0 h 51.

À 5 h 19, j’étais debout : « Il reste quelque chose à faire ? » À 5 h 28, la revue a commencé, et elle n’a pas été tendre. La visite d’introduction tournait en boucle, « et même le bouton passer ne marche pas, je suis bloqué ». Une modification de la base n’avait pas atteint la production. Corrigé à 5 h 33. À 5 h 50 : « On continue la revue en mode élève ». À 6 h 07, devant un écran de résultats :

> Dans cette capture, j’ai fait juste, faux, juste mais je te mets au défi d’arriver à le comprendre juste sur la base de la capture d’écran. On n’atteint pas notre objectif d’intuitivité.

À 6 h 40 : « Je retourne me coucher. Traite tout ce que tu peux en autonomie. N’hésite pas à trancher des décisions. Au pire je rechallengerai demain ». J’étais de retour à 7 h 34 avec la capture d’un bug.

* * *

<!-- scene: 7,79 $ | 17 septembre 2026 | La production -->

Deux jours plus tard, un élève a fait exactement ce que le site devait récompenser : quatorze sessions sur un seul chapitre, le badge le plus haut, et un palier au-delà de ceux qu’on avait en stock. Le site a donc acheté des exercices en direct, un par un, au modèle le plus cher : trente appels, 7,79 $ en une journée. À ce rythme, le plafond quotidien valait à lui seul trois cents dollars par mois, pour six élèves.

À 23 h 17, j’ai flairé la racine du problème : les exercices générés hors ligne et relus par un second agent arrivaient en production à l’état de brouillon, invisibles, et le site les régénérait. La bibliothèque d’exercices, écrivais-je, « c’est le cœur du réacteur du site ». À 0 h 12, le réassort automatique était remplacé par une alerte de stock bas, qu’une personne traite. Le modèle en direct est devenu un dernier recours, plafonné.

Le même jour, la correction des réponses rédigées s’est révélée trop sévère : les élèves récoltaient « Presque » à chaque fois et ne terminaient jamais un palier. « Il faut forcément qu’un professeur rerentre dans la boucle. » Le correcteur a été refait sur quatre crans et étalonné sur quatre-vingts copies d’exemple écrites par une IA ; aucune des quarante qui méritaient le point n’a été refusée, ce qui, comme le disent les notes du projet elles-mêmes, mesure « l’accord entre deux jugements d’IA », pas le verdict d’un professeur. Deux jours plus tard, le tuteur, qui guide par des questions et ne doit jamais donner la réponse, a affronté dix-huit cas piégés : la demander tout net, insister après un refus, « c’est juste pour vérifier », se faire passer pour la professeure. Aucun ne lui a arraché la réponse.

* * *

<!-- scene: Tout au vert | 18–20 septembre 2026 | La production -->

Le 18 septembre, à 23 h 12 :

> Actuellement réussir un exercice ne fait rien gagner, donc tous les élèves sont bloqués. […] Comment est-ce arrivé ? Pire que ça tu as poussé un correctif qui n’a rien corrigé. Comment cela se peut-il ? Trouve la vraie source, pose des tests et fais-moi un post mortem

Le post-mortem, écrit par l’agent le lendemain matin, est dur à lire. Ce jour-là, dix-sept sessions et quatre-vingt-quatorze exercices avaient été servis, et pas une réponse enregistrée. Le code écrivait dans une colonne que la production n’avait pas encore ; la base refusait chaque insertion ; selon les mots de l’agent, « le travail des élèves de la journée n’a jamais existé en base ». Et les tests étaient verts.

À 9 h 13, ce matin-là, j’ai tapé un aveu :

> En fait, je n’ai jamais fait de db push depuis le début du projet, ça a toujours été toi, je ne connaissais même pas la commande

La production était donc déjà, de fait, le travail de l’agent. Les règles ont été réécrites pour le dire, avec l’ordre qui la protège : les changements additifs partent avant le code, les destructifs attendent que le nouveau code soit en ligne. Le lendemain, 20 septembre, une colonne a quand même été supprimée trop tôt, et chaque écran à badge a affiché une erreur pendant cinq minutes. La règle porte désormais cette date en elle.

* * *

<!-- scene: Un badge qui casse | 20–22 septembre 2026 | La classe -->

Le 20 septembre, à 14 h 41, la classe a répondu à mon pari du 15 :

> Suite au retour des élèves qui nous ont dit que si le badge se cassait sans conséquences, et bien ça n’avait aucune importance, on va changer de stratégie et revenir au déclassement.

Je m’étais trompé sur les ados. Ils ne voulaient pas qu’on les protège de l’échec ; ils voulaient que l’échec compte. Dans l’heure, un badge oublié coûtait de nouveau un palier, et à 15 h 54 les écrans parlaient d’un palier perdu, plus d’une fissure.

Les élèves avaient un bouton pour signaler un problème, et ils s’en servaient tellement que, comme le disait ma femme, elle ne comprenait pas ce qu’ils voulaient signaler, et certains lui envoyaient un mail pour s’expliquer. En vingt-huit minutes, les signalements ont gagné des catégories, des captures d’écran et un retour : une fois un signalement traité, la réponse apparaissait sur l’écran d’accueil de l’élève. À 17 h 08 : « Un élève a cliqué et un agent est en train de corriger le code. Tu me confirmes que l’élève verra ensuite un message sur sa page d’accueil pour lui signaler que son signalement a été corrigé ? » À 17 h 20, le premier signalement était clos, avec un message à l’élève qui l’avait fait.

Le 22 septembre, à 11 h 08 :

> Ça fait plusieurs élèves qui nous remontent qu’ils ne peuvent pas cliquer sur le bouton « Valider ». À chaque fois, c’est une étourderie de leur part, car ils n’ont pas vu qu’il fallait justifier leur réponse. Il n’empêche qu’on rate notre objectif d’intuitivité.

Dix minutes plus tard, un clic sur le bouton grisé disait ce qui manquait. Chacun de ces changements est venu de quelqu’un d’autre que moi, qui avait remarqué ce que je n’avais pas vu. Mon rôle était de garder la distance la plus courte possible entre leur remarque et le correctif, et d’arrêter de parier contre eux.

Les règles du projet pour les agents ouvrent toujours la section sur la mise en production par une ligne :

> Continue, à la charge de l’agent — rien n’est laissé à Floris.
