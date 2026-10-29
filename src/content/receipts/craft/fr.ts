// Reçus sur le métier (ingénieur, pas codeur) : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "orosz-product-minded": {
    claim: "Gergely Orosz, « The Product-Minded Software Engineer » (5 sept. 2019, mis à jour le 1er févr. 2022) : « Product-minded engineers are developers with lots of interest in the product itself. » Neuf traits, dont « End-to-end product feature ownership » et « Quick product validation cycles ».",
    chip: "Pragmatic Engineer",
    source: "The Pragmatic Engineer, le blog de Gergely Orosz",
    method: "Page lue le 29 oct. 2026 ; les titres des neuf traits relevés mot pour mot.",
  },
  "posthog-handbook": {
    claim: "PostHog, Product Engineer Handbook, « What is a product engineer? » : « a product engineer's job goes beyond shipping code… Product engineers talk to users. They decide what to build. They own pricing, revenue, and user experience. They support customers directly. » En termes généraux, « a product engineer is a software developer who: », suivi de « Builds products for real users » et « Writes full stack code ». Et : « anyone can pay $20 for a machine that spits out code that works well enough… code is not enough on its own to create an advantage. But here's the good news: it never was. »",
    chip: "PostHog",
    source: "PostHog, Product Engineer Handbook, page non datée, consultée en octobre 2026",
    method: "Texte lu le 29 oct. 2026, citations recopiées. L'adresse est archivée depuis décembre 2022 ; le texte actuel cite Claude et Codex, il a donc été révisé en 2025-2026.",
  },
  "koen-method": {
    claim: "Billy Vaughn Koen, Definition of the Engineering Method (American Society for Engineering Education, 1985, p. 5) : la méthode de l'ingénieur est « the strategy for causing the best change in a poorly understood or uncertain situation within the available resources ». Reprise dans Discussion of the Method (Oxford University Press, 2003).",
    chip: "Koen 1985",
    source: "Citation reprise par John Allspaw, « Engineering's relationship to science », kitchensoap.com, 5 mai 2014",
    method: "Texte de 1985 non lu : citation vérifiée chez Allspaw, avec la page, et recoupée par plusieurs sources (« or uncertain » est la version de 1985).",
  },
  "career-start": {
    claim: "Diplôme d'ingénieur généraliste (ESIGELEC, option télécoms optiques) et master en 2005 ; développeur, puis chef d'équipe junior chez Steria, 2005-2008 : migration d'un système de conduite de combat, services pour des opérateurs télécoms.",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
  "arcelor-users": {
    claim: "Chef de projet chez ArcelorMittal, 2008-2013 : ateliers avec les utilisateurs finaux ; direction du design et du développement des interfaces, 7 personnes, 25 applications.",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
  "arcelor-operator": {
    claim: "À l'aciérie, j'ai vu un opérateur expérimenté entendre qu'une machine allait casser, et déclencher l'arrêt d'urgence quelques secondes avant la casse.",
    chip: "souvenir",
    source: "Notes personnelles, 2026",
    access: "Ma parole · aucune preuve extérieure",
  },
  "toyota-genchi": {
    claim: "Jeffrey K. Liker, The Toyota Way (2004), principe 12 : « Go and see for yourself to thoroughly understand the situation (genchi genbutsu). »",
    chip: "Toyota Way",
    source: "Wikipédia, « The Toyota Way » (liste des 14 principes)",
    method: "Source secondaire ; le livre n'a pas été relu. Suffisant pour un principe aussi largement cité.",
  },
  "arcelor-lean": {
    claim: "Change leader chez ArcelorMittal, 2013-2014 : plan d'amélioration de la coulée continue fondé sur le Lean Manufacturing et la Théorie des contraintes, avec des matrices de déploiement des coûts et un objectif de gain de 20 M€ par an à l'horizon 2020 ; 200 journées d'atelier de lancement, 1 M€ de budget.",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
  "anaqua-roadmap": {
    claim: "IT manager chez Anaqua Services, 2015-2017 : définition et conduite de la roadmap produit, contribution au développement sur toute la suite, mise en place et exploitation de l'infrastructure virtualisée et standardisée (300 k€).",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
  "altran-workshops": {
    claim: "Coach agile chez Altran, 2017-2018 : animation d'ateliers d'Impact Mapping et d'Event Storming, dans un contexte SAFe.",
    chip: "CV",
    source: "Mon CV",
    access: "Références sur demande",
  },
  "adzic-impact-mapping": {
    claim: "Gojko Adzic, Impact Mapping: Making a Big Impact with Software Products and Projects (Provoking Thoughts, 2012). La carte part de l'objectif (pourquoi), puis des acteurs (qui), puis des impacts, définis comme des changements de comportement des acteurs (comment), et seulement ensuite des livrables (quoi).",
    chip: "Impact Mapping",
    source: "impactmapping.org, page sur le tracé d'une carte ; le livre est sur Leanpub",
    method: "Structure relevée sur impactmapping.org le 29 oct. 2026 (« How should our actors' behaviour change? »).",
  },
  "anthropic-work-study": {
    claim: "Anthropic, « How AI is transforming work at Anthropic », 2 déc. 2025 : une enquête auprès de 132 ingénieurs et chercheurs et 53 entretiens approfondis, en août 2025. « Many engineers describe their role shifting from writing code to managing AIs. » « Everyone is becoming more “full-stack”. » Le « paradox of supervision » : « supervising Claude requires the very coding skills that may atrophy from AI overuse. »",
    chip: "Anthropic",
    source: "Anthropic, page de recherche du 2 déc. 2025",
    method: "Page lue le 29 oct. 2026 ; citations et effectifs relevés mot pour mot.",
  },
  "workshop-augmented": {
    claim: "Atelier « IA = Ingénieur Augmenté / Ingénieur Aliéné » : dépôts publics créés le 2 juin 2026, documents de conception le 3 juin, atelier animé le 4 juin 2026, de 10 h 30 à 12 h 15. Une codebase (« Conduit », un clone de Medium, en Spring Boot et React), un backlog plus long que le créneau, deux phases : la livraison en déléguant à l'agent, puis la métacognition, où l'humain tranche à chaque sortie d'agent ; un quiz entre les deux. L'idée centrale du document de conception : « produire devient de moins en moins coûteux ; comprendre devient la ressource rare ».",
    chip: "GitHub",
    source: "Dépôt public de l'atelier (README, backlog.md) ; dates de création lues dans l'API GitHub ; tenue datée par mes prompts du 4 juin 2026",
    method: "Le nom de l'événement, Alpes Craft, est déclaré (CV) : aucun programme public trouvé. Aucun résultat de l'atelier n'a été enregistré, et l'article n'en revendique aucun.",
  },
  "workshop-tag-trap": {
    claim: "La question 4 du quiz demande où un article publié devient visible. Le système de tags de la codebase n'enregistre rien (table des tags vide, bug B5 du backlog) : aucun article n'est jamais atteignable par tag. Cocher « par tag », c'est supposer que le produit marche sans l'avoir vérifié.",
    chip: "quiz",
    source: "backlog.md du dépôt de l'atelier (B5 : la liste Popular Tags reste toujours vide) ; le quiz et sa note d'animation",
    method: "Lecture des deux fichiers.",
  },
  "workshop-quote": {
    claim: "4 juin 2026, 7 h 44, moins de trois heures avant l'atelier, tapé à mon agent comme idée centrale : « on revient à notre métier d'ingénieur qui consiste à comprendre des problèmes et à y trouver des solutions innovantes. On passe alors en position méta très souvent […] si on en profite pour apprendre au passage, on devient nous-même superpuissant ».",
    chip: "prompt",
    source: "Historique de mes prompts Claude Code (compte personnel), 4 juin 2026",
    method: "Citation mot pour mot ; orthographe corrigée, coupe marquée […].",
    access: "Journal de session · sur demande",
  },
  "posture-agents": {
    claim: "Je ne tape presque plus de code : je conçois, je pilote des agents, je relis et je relève le niveau d'exigence.",
    chip: "note",
    source: "Note de positionnement, août 2026",
    method: "Déclaré, pas mesuré.",
    access: "Note privée · sur demande",
  },
};
