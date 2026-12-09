// Reçus sur la revue par preuves des commits d'agent : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "revue-judged": {
    claim: "565 commits d’agent jugés par un modèle indépendant avant que je les lise, sur 35 dépôts, du 6 octobre au 9 décembre 2026. 21 autres ont été enregistrés sans verdict du modèle.",
    chip: "logs du juge",
    source: "Un fichier de verdict par commit jugé",
    method: "Recompté depuis les fichiers de verdict le 9 décembre 2026 : 586 enregistrés, dont 565 portent un coût de modèle. Dépôts comptés par nom de dossier",
    ref: "premier commit jarvis be7c793 (5 oct.)",
  },
  "revue-calibration": {
    claim: "Le juge a été recalibré en rejouant 15 de mes revues passées : l’accord est passé de 0 à 9 sur 15. Des 6 écarts restants, 4 sont des questions produit que je veux qu’il continue à me poser.",
    chip: "rejeu",
    source: "README de l’outil de revue et commit de recalibrage",
    method: "Une leçon n’est adoptée que si, rejouée sur les revues passées, elle n’ajoute aucun raté",
    ref: "jarvis 23bc282",
  },
  "revue-cost": {
    claim: "Juger coûte 80,40 $ pour 565 jugements : 0,14 $ en moyenne, 0,20 $ au p90. Sur les 210 premiers, la moyenne était de 0,22 $.",
    chip: "journal des coûts",
    source: "Coût suivi par jugement par l’outil de revue",
    method: "Somme, moyenne et p90 au rang le plus proche du coût enregistré dans chaque fichier de verdict",
  },
  "revue-tasks": {
    claim: "Depuis le 19 novembre 2026, une tâche d’agent porte un plan de preuves par étape : local avant le commit, alpha après le push, prod en production. Elle finit tenue, non tenue ou non prouvée. 666 tâches enregistrées au 9 décembre.",
    chip: "README",
    source: "README de l’outil de revue, § Tâches prouvées, et registre des tâches",
    ref: "jarvis 01b8ab5 (19 nov.) ; tools/review-cli/README.md",
  },
  "proof-case": {
    claim: "Une fonctionnalité sur deux dépôts : j’ai pris 6 décisions et lu 2 commits ; l’agent a modifié 27 fichiers ; le juge a exigé 81 preuves, en trois tours de demandes au plus par commit.",
    chip: "cas",
    source: "Compte rendu « Faire prouver un agent avant de lire son code », 26 octobre 2026",
    ref: "jarvis 869285a (le juge exige des preuves), 018065a (preuves lisibles)",
  },
  "proof-leak": {
    claim: "Une demande de preuve a attrapé un code secret qui fuitait dans les logs. Dans le diff, il semblait exclu ; les vrais logs de l’environnement de test montraient le framework qui journalisait les champs par réflexion. L’agent l’a corrigé et a ajouté un test qui passe par le vrai logger, rouge sans le correctif.",
    chip: "cas",
    source: "Compte rendu « Faire prouver un agent avant de lire son code », 26 octobre 2026",
  },
  "revue-design": {
    claim: "Le juge est un Sonnet sans contexte de session : le diff, les preuves jointes jusque-là, ses instructions et les leçons adoptées. Il écrit à deux lecteurs : des exigences à l’agent pour tout ce qu’un fait peut trancher, et au plus 3 questions fermées pour moi, seulement quand ma réponse pourrait changer ce que les utilisateurs voient en production, l’argent ou les données. Quatre niveaux (rien à voir, survol, lecture attentive, revue par un collègue) ; un chemin sensible (paiements, migrations, auth, sécurité) vaut au moins une lecture attentive ; une preuve toujours manquante après 3 tours vaut au moins un survol. Ses instructions s’ouvrent sur : « Coding agents over-report confidence; their statements are claims, not evidence. »",
    chip: "prompt du juge",
    source: "README de l’outil de revue et instructions du juge (judge.md)",
    ref: "jarvis 869285a (le juge exige des preuves), 23bc282",
  },
  "revue-catalogue": {
    claim: "Un catalogue de 14 types de preuve, selon le type de changement : test, lint, capture d’écran, contrat d’API, message, secret, appel tiers, cas métier, timeout, exécutions répétées d’un test instable, migration, traductions, valeurs de déploiement, mesure. Une exigence nomme l’écran, le consommateur, l’environnement ou la frontière.",
    chip: "proofs.md",
    source: "Catalogue des preuves de l’outil de revue",
    ref: "jarvis 869285a",
  },
  "revue-loop": {
    claim: "Chaque verdict est étiqueté avec l’avis du juge, ma décision et mon clic, puis le résultat après le push : un revert, un correctif qui réécrit les mêmes lignes sous 7 jours ou une CI rouge le marquent comme mauvais. Un modèle propose au plus 3 leçons par semaine ; chacune est rejouée sur mes revues passées et n’est proposée que si elle n’ajoute aucun raté. La confiance se compte par dépôt sur les 50 derniers commits ; après 20 « rien à voir » sans raté et au résultat connu, le board propose le push automatique pour ce dépôt. Rien ne s’active tout seul.",
    chip: "README",
    source: "README de l’outil de revue, section sur l’apprentissage",
  },
  "revue-replay": {
    claim: "Recalibrage du 25 octobre 2026 : 23 rejeux du juge sur mes revues passées, pour 1,56 $. Le niveau donné par le juge lui-même était juste ; les règles mécaniques qui le relevaient (événements de session, preuves manquantes) étaient fausses et ont été retirées. Les questions pour moi ont été limitées à ce qui pouvait changer la production, l’argent ou les données.",
    chip: "rejeu",
    source: "Fichier d’état de Jarvis et instructions du juge au commit de recalibrage",
    ref: "jarvis 23bc282",
  },
  "revue-lesson": {
    claim: "Une seule leçon adoptée à ce jour (15 octobre 2026) : un commit qui retravaille le démarrage et le chargement d’une application web sur plus d’une dizaine de fichiers demande un collègue, tests ou pas. Rejouée sur 4 revues passées : les ratés sont passés de 1 à 0, les avis trop prudents de 2 à 3.",
    chip: "lessons.json",
    source: "Leçons adoptées de l’outil de revue, avec leurs comptes de rejeu",
  },
  "revue-deps": {
    claim: "Un commit qui ne fait que monter des versions de dépendances dans la même majeure, ne touche que les lockfiles et les champs de version, sans paquet de paiement ni d’accès, est marqué « rien à voir » sans appel au modèle. Tests et lint restent exigés.",
    chip: "README",
    source: "README de l’outil de revue, harnais des dépendances",
  },
  "revue-push-gate": {
    claim: "Un agent ne pousse jamais. Le push se fait sur mon clic, seulement une fois que chaque commit d’agent plus ancien du dépôt a été relu ; un hook local bloque tout git push lancé depuis une session d’agent.",
    chip: "README",
    source: "README de l’outil de revue",
  },
  "revue-limits": {
    claim: "Limites connues : le juge ne voit que le dépôt du commit, il ne peut donc pas savoir comment un autre dépôt consomme une configuration (un faux positif de ce genre vérifié sur un dépôt de déploiement). Une capture ne compte que si elle est plus récente que la dernière modification. Au 28 octobre 2026, un jugement en échec retombait encore sur « survol » sans le dire.",
    chip: "gotchas",
    source: "README de l’outil de revue (Gotchas) ; rapport d’architecture de Jarvis du 28 octobre 2026",
  },
  "revue-orca": {
    claim: "Orca, un IDE d’agents open source, lu dans son code source : la confiance vient des modes de permission, d’une relecture humaine du diff ligne à ligne dont les notes sont renvoyées à l’agent, et des checks de PR hébergés. Pas de modèle relecteur, pas d’exigence de preuve, pas de verrou sur le push.",
    chip: "étude",
    source: "Étude du modèle de revue et de confiance d’Orca, lue à un commit épinglé, 28 octobre 2026",
  },
  "revue-trust-research": {
    claim: "Deux études de 2026 sur la façon dont on lit le travail des modèles et des agents : des traces de raisonnement résumées « preserved task performance at the no-trace baseline while significantly elevating trust » (Fernandes et al., N=559) ; pour des traces d’agent, un court résumé avec une liste de vérification des hypothèses et des captures a rendu la recherche d’erreurs un peu plus rapide, pas plus juste, et a bien plus augmenté la confiance (Grunde-McLaughlin et al., Microsoft Research, février 2026).",
    chip: "publications",
    source: "arXiv 2605.25856 (résumé relu le 29 octobre 2026) et 2602.16844, tirés de mon panorama du rendu des tours d’agent, 28 octobre 2026",
    ref: "jarvis 4d95238",
    access: "Publications publiques",
  },
  "proof-pin-detail": {
    claim: "Sur la fonctionnalité du code PIN de livraison : 17 preuves sur le commit backend, 64 sur le front. Le juge a exigé la migration appliquée sur une base avec des données et rejouée sur une base vide, les consommateurs de l’API cherchés dans toute l’organisation, des captures mobile et desktop avec et sans PIN, et le PIN absent de tous les logs. Encore non prouvé à la fin : un vrai callback de PIN, que le bac à sable du partenaire n’émet pas.",
    chip: "cas",
    source: "Compte rendu interne du cas, 26 octobre 2026 (vocabulaire de l’employeur, non public)",
    access: "Compte rendu privé · visite guidée sur demande",
  },
  "proof-one-commit": {
    claim: "Ma remarque « pourquoi autant de commits pour un seul sujet ? » est devenue une règle de l’outil le soir même : un commit par fonctionnalité et par dépôt, correctifs et tests demandés fondus dedans. Les 7 commits backend de la fonctionnalité sont devenus 1.",
    chip: "commit",
    source: "Changement de l’outil de revue et compte rendu du cas",
    ref: "jarvis 2bb4869",
  },
};
