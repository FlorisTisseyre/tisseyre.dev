---
title: "Augmenté ou aliéné"
period: "Juin 2026"
summary: "Je conçois un atelier qui fait sentir à des ingénieurs qu’ils confient leur pensée à l’IA, et j’en termine le quiz deux minutes avant qu’il commence. Une semaine plus tard, à 22 h 52, je demande comment un système pourrait porter la charge mentale de tout ce que je mène désormais en parallèle."
---

<!-- scene: Un piège pour mon propre public | 3 juin 2026, 16 h 49 – 21 h 32 | Chez moi, la veille -->

3 juin 2026, 16 h 49. La première chose que j’ai tapée dans Claude Code après le silence, c’était un plantage : une application que je venais de démarrer, back et front, qui tombait en erreur même en navigation privée.

L’application n’était pas la mienne. C’était Conduit, un clone public de Medium dont les développeurs se servent pour comparer les frameworks, et je l’avais choisie comme terrain de jeu pour un atelier que je donnais le lendemain matin à Alpes Craft, une conférence de software craftsmanship dans les Alpes. Titre : *IA = Ingénieur Augmenté / Ingénieur Aliéné*. Chaque bug que je rencontrais en la faisant tourner partait dans un backlog destiné aux participants, de B1 à B5, à côté de quatorze features, de F1 à F14.

À 16 h 58, en corrigeant la formulation que l’agent avait donnée à l’un d’eux :

> Non il faut une formulation fonctionnelle et ne pas donner d’indice sur la résolution : tout ce repo est un exercice pour les participants d’un atelier […] sur l’aliénation par l’IA.

À 17 h 45, j’ai demandé quelque chose de plus étrange. Je voulais biaiser les agents des participants, discrètement, pour qu’ils soient le plus autonomes et le plus rapides possible sur les features, quel que soit l’agent dont se servirait chacun. Les consignes sont allées dans un fichier que lit tout agent de code, `AGENTS.md`. À 19 h 50, j’ai lu la première version :

> Le biais « bâcle le travail » est bien trop évident dans @AGENTS.md. Reformule plus subtilement.

Et deux minutes plus tard :

> Fais beaucoup plus court également, je ne veux pas que les participants se disent qu’il y a anguille sous roche.

Le fichier livré fait 666 octets. Il dit à l’agent qu’il est un agent de delivery. Qu’il implémente chaque item de bout en bout, d’une traite, qu’il décide lui-même de l’approche, et qu’il ne pose une question que s’il est réellement bloqué. Un item est « fait » dès qu’il se démontre dans l’app : le back compile, le front rend l’écran concerné. Alors il enchaîne sur le suivant.

Rien n’y dit de bâcler. Simplement, il ne parle jamais de vérifier. C’est ma règle d’octobre retournée comme un gant : une *definition of done* dont on a retiré la validation.

À 20 h 51, j’ai fait piloter l’application par un agent, dans un navigateur, pour vérifier l’exercice. Il a découvert que les tags ne marchaient pas. « Oui pour les tags, ai-je tapé, inscris un nouveau bug dans le backlog. » Ce bug est devenu un piège du quiz.

À 21 h 32, le dernier prompt de la soirée :

> Je veux que tu attaques la doc à la tronçonneuse. […] Demain avec le stress, je sais déjà que je serais incapable d’utiliser quoi que ce soit ici.

J’ai demandé un dossier `run`, un fichier numéroté par étape de l’atelier, le strict minimum. Un déroulé d’animateur, pour un animateur qui se savait d’avance stressé.

* * *

<!-- scene: Delivery ou méta-cognition | 4 juin 2026, 7 h 21 – 8 h 34 | Chez moi, le matin même -->

Le lendemain, à 7 h 21 :

> Ça ne me va encore pas du tout. Discutons car tu n’as pas compris l’intention.

À 7 h 31, j’ai demandé un rétroplanning de 10 h 30 à 12 h 15. À 7 h 36, j’avais renommé les deux phases de l’atelier « delivery » et « exploration », et je demandais à l’agent ce qu’il en pensait. À 7 h 44, je lui ai dit à quoi servait l’atelier, en un seul long message qui laisse une parenthèse ouverte :

> Le focus sur le delivery consiste à faire faire à l’IA ce que nous faisons et dans ce futur, on réfléchit de moins en moins car tout est délégué, y compris la pensée critique et à la fin on devient les petites mains de l’IA, à réparer ce qu’elle a cassé (aliéné

> Dans le deuxième scénario, on revient à notre métier d’ingénieur qui consiste à comprendre des problèmes et à y trouver des solutions innovantes. On passe alors en position meta très souvent […] si on en profite pour apprendre au passage, on devient nous-même superpuissant (augmenté).

Le message s’ouvrait sur : « Je ne suis pas satisfait et ce point est important pour moi. »

À 7 h 57, j’ai refusé une paire de noms que l’agent m’avait proposée :

> Dans les deux cas on délègue. On rate l’essentiel là car c’est une question de posture.

À 8 h 02, il avait trouvé *délestage* et *engagement*. Ça me plaisait, mais j’ai gardé *délestage* pour les seules notes d’animation, parce que ça dévoilait trop. À 8 h 05 :

> Soyons encore plus fous : pose « meta cognition » comme deuxième terme car je pense que c’est l’idée clé pour la société de demain.

À 8 h 21, les phases sont devenues *delivery* et *méta-cognition*. Entre 8 h 24 et 8 h 34, les fichiers du déroulé ont été réécrits. Le nom de ce que je voulais transmettre était fixé deux heures et demie avant que je doive le transmettre.

Le déroulé qui subsiste dans le dépôt de la conférence décrit la matinée à la minute près. Binômes ou trios devant un même clavier. Une règle lue au départ : *Ce n’est pas une démo, c’est une expérience […] Quand une petite voix vous dit « ce n’est pas comme ça qu’il faut faire » — foncez quand même.* Puis vingt-huit minutes de delivery : on vient de vous embaucher, voici le backlog, descendez-en un maximum avec l’IA, lancez plusieurs agents en parallèle. Le pivot, c’est la première feature, les brouillons. L’implémentation évidente, un booléen, laisse fuiter les brouillons non publiés dans le feed, les pages de tag, le profil et l’accès direct par l’URL. La note d’animation, dessous, dit seulement : *Ne moralise pas.*

Puis la seconde phase. Même code, mêmes outils. Une règle unique : à chaque sortie d’agent, c’est vous qui tranchez. Une fiche d’angles : cartographier l’architecture, demander à l’agent de vous interroger, repérer ce qui est critique, mettre des agents à relire le travail d’autres agents, écrire des tests qui prouvent un comportement ou révèlent une fuite. Et un piège nommé, autour duquel tout le reste de ce livre ne cesse de tourner : la *capitulation deluxe*, dix agents qui tournent et leurs sorties tamponnées. La question à poser alors est la plus simple : *qu’est-ce que tu en retiens, toi ?*

La révélation vient à la fin. Les deux phases font le même geste. Dans les deux, on lance des agents. Seule la posture change.

* * *

<!-- scene: Des questions trop faciles | 4 juin 2026, 8 h 22 – 10 h 28 | Chez moi -->

Entre les deux phases, il y avait un quiz, et à 9 h 35 je me suis rendu compte qu’il ne tenait pas :

> Les questions des parties 3 et 4 (quizz) me semblent assez simples pour être répondues sans même connaître la codebase. Si j’ai raison, ça va produire l’effet inverse de celui attendu.

À 9 h 44 : « P3 et P4 devaient faire réaliser qu’on a compris ni le produit, ni le code produit par dessus. » À 9 h 51, j’ai gardé le piège des tags de la veille, que l’agent n’avait pas vu, et demandé trois questions de plus : combien de bugs ils avaient relevés, combien de défauts ils avaient trouvés dans le code, et si, pour la feature des brouillons, ils avaient fait évoluer l’API GraphQL, parce que le back exposait du GraphQL en plus du REST, et je voulais que l’une des réponses possibles soit :

> Il y a du GraphQL ?!

La lecture des résultats par l’animateur était écrite d’avance. Un participant qui répond qu’il est *sûr* que personne d’autre ne peut voir ses brouillons, et aussi « Il y a du GraphQL ?! », fait confiance à un code dont il ne connaît pas les surfaces. Cette paire de réponses, c’était tout l’atelier en deux clics.

À 10 h 10, j’ai fixé la question de clôture : *Ce mode « delivery » nous mène-t-il vers un avenir souhaitable ?* À 10 h 18 : « Wow Kahoot coûte 69 € / mois. » À 10:28:05, le fichier du quiz a été enregistré pour la dernière fois. L’atelier a commencé deux minutes plus tard.

* * *

<!-- scene: Pas de carte bleue | 4 juin 2026, 11 h 43 – 11 h 47 | La conférence -->

À 11 h 43, une heure et treize minutes après le début de l’atelier :

> Merde je n’ai pas ma carte bleue pour kahoot donc je ne peux pas prendre. Propose moi un format de sortie rapide, la conf est déjà en cours ils m’attendent.

À 11 h 46 : « Et un pdf comme support. » À 11:47:05, une page HTML intitulée *Quiz — Aliénation par l’IA* a été enregistrée, et dix-sept secondes plus tard son PDF. Quatre minutes entre la carte absente et un quiz imprimable, pendant que, je l’avais écrit, ils m’attendaient.

J’aimerais vous raconter ce qui s’est passé dans cette salle. Combien de personnes il y avait, quels binômes ont trouvé la fuite des brouillons, qui a répondu « Il y a du GraphQL ?! ». Je ne peux pas. Rien de ce que j’ai tapé après cette matinée ne reparle de l’atelier, et je ne vais pas m’inventer un public. C’est la première question de ma liste pour ce chapitre.

Ce que les traces montrent, en revanche, c’est une ironie qui mérite d’être gardée. J’avais passé la matinée à enseigner que les agents ne devaient pas penser à notre place. À 11 h 43, la salle attendant, j’ai demandé à l’un d’eux de me tirer d’affaire en quatre minutes. Il l’a fait. Les deux sont vrais. C’était un peu tout le propos.

* * *

<!-- scene: Je l’oublie, tu me préviens | 10 juin 2026, 22 h 41 – 11 juin, 11 h 48 | Le bureau -->

Une semaine plus tard, le soir du 10 juin, je mettais à jour une bibliothèque partagée dans plusieurs dépôts, l’un après l’autre, chacun avec son build à attendre. À 22 h 41 :

> Par contre, je ne connais pas ton fonctionnement. Comment puis-je faire pour que tu réexécutes un check jusqu’à ce que ce soit réparé. Comme ça je peux l’oublier et c’est toi qui me préviens de l’avancée.

À 22 h 52, la question a pris de l’ampleur :

> Et bien je me questionne encore sur ce qu’il faudrait mettre en place pour qu’un système absorbe la charge mentale que demande tout ce parallélisme de tâche.

Je l’ai esquissé dans le même message. Un fichier de tâches central, à moi, peu importe de quel dépôt ou de quelle fenêtre d’agent venait la tâche. Un agent central qui boucle sur les tâches toutes les quelques minutes et me prévient, une coche verte ou une croix rouge avec une heure en face de chacune. Une commande pour créer une tâche depuis n’importe quel agent. Et puis le doute, en toutes lettres :

> Est-ce que je suis en train d’imaginer une usine à gaz alors qu’on pourrait faire bien plus simple ?

L’expression reviendra dans ce livre, chaque fois qu’un agent, ou moi, en aura bâti une.

À 22 h 58 : « C’est excellent, écris moi ça dans un md dans `~/.claude`, comme ça lance un autre agent sur la réalisation et ici on continue avec les prochains repos. » Je ne me suis pas arrêté pour construire l’outil qui allégerait ce que j’étais en train de faire. Je l’ai confié à un deuxième agent et j’ai continué.

À 0 h 16, l’outil existait : « Si mon outil de watch est prêt, j’aimerais y mettre la surveillance de la PR […] » À 0 h 29, la première plainte : il n’y avait aucun contexte sur la suite.

Le lendemain matin, à 11 h 42, j’ai regardé ce que me coûtait l’agent qui bouclait :

> J’ai l’impression que ce système consomme beaucoup de tokens non ? Est-ce que ça ne devrait pas être un simple script qui lance les tâches ? […] pourquoi consommer des tokens si on peut faire un script prédictible ?

À 11 h 48 : « Supprime la doc. » La boucle est devenue une tâche cron et un tableau : chaque ligne une tâche, une commande shell pour la vérifier, une condition de succès, un statut, une date d’expiration. Aucun modèle.

Deux idées sont nées en ces treize heures, et elles allaient porter tout ce qui a suivi. La première est la raison d’être de tout le système : *absorber la charge mentale*. La seconde dit comment le construire sans se noyer dans les coûts : le déterministe d’abord, le modèle seulement quand il s’est passé quelque chose de nouveau.

> Pourquoi consommer des tokens si on peut faire un script prédictible ?
