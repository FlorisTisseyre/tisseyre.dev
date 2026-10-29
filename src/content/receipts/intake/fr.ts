// Reçus sur la chaîne qui fait d'une découverte un réflexe : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr. Heures de Paris.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "intake-routine": {
    claim: "« Qu'est-ce qui se fait de mieux aujourd'hui ? Je dois pas être le seul à être dans ce cas quand même. » Tapé le 18 oct. 2026 à propos des passations d'un agent à l'autre. Le 29 oct., le même réflexe, écrit en toutes lettres : « Comme d'habitude, […] chercher l'état de l'art du marché en octobre 2026 et des travaux de recherche pour ancrer la démarche sur ce qui se fait de mieux ou encore mieux sur ce qui ne se fait pas encore ».",
    chip: "prompts",
    source: "Historique de mes prompts Claude Code, 18 oct. 2026 (12 h 24) et 29 oct. 2026 (9 h 03)",
    method: "Lecture des prompts, mot pour mot.",
    access: "Historique privé · sur demande",
  },
  "intake-rtk-adopt": {
    claim: "Le 14 juin 2026 à 23 h, je demande à des sous-agents d'installer RTK pour mes deux CLI d'agents ; à 23 h 16, je tape « commit ». Installation vérifiée le soir même : rtk verify passe ses 145 tests de filtres sur 145.",
    chip: "prompts",
    source: "Historique de mes prompts du 14 juin 2026 ; README de l'outil rtk dans le dépôt Jarvis, § vérification faite à l'installation",
  },
  "intake-grill-adopt": {
    claim: "Le 12 oct. 2026 à 16 h 24, en découpant une fonctionnalité au travail, je demande le skill grill-me de Matt Pocock par son nom. L'agent le récupère dans son dépôt et l'installe dans la minute ; à 22 h 20, il m'a posé 23 questions numérotées, chacune avec sa réponse recommandée, et j'y ai répondu en lignes courtes (« Q10. oui »).",
    chip: "session",
    source: "Historique de mes prompts et transcript de la session du 12 oct. 2026 ; date du fichier du skill installé (16 h 25)",
    method: "Prompts listés depuis le transcript, recommandations comptées.",
    access: "Transcript privé · sur demande",
  },
  "ext-amp-handoff": {
    claim: "Amp a retiré la compaction de son agent et l'a remplacée par Handoff : on donne le but du fil suivant, Amp rédige un prompt de départ et la liste des fichiers qui comptent. « We have removed compaction from Amp and replaced it with something that we think works a lot better: Handoff. »",
    chip: "Amp",
    source: "Amp, « Handoff », 23 oct. 2025",
  },
  "intake-handoff": {
    claim: "Question à 12 h 24 le 18 oct. 2026 ; le mod handoff commité à 13 h 14 ; mon premier vrai essai à 13 h 28 : « très rugueux », déroulé en huit points. Le 25 oct., la commande /handoff est retirée : la fin de session réécrit désormais le fichier d'état du sujet.",
    chip: "git log",
    source: "Historique de mes prompts du 18 oct. 2026 ; git log du dépôt Jarvis",
    ref: "jarvis 75da17f (18 oct., 13 h 14), fb21b8e (25 oct.)",
  },
  "intake-evidence-first": {
    claim: "Le 18 juin 2026, un agent me propose ast-grep pour réduire ce que lisent mes agents. Ma réponse : « avant d'y aller, je voudrais que tu me trouves des articles ou des parutions scientifiques sérieuses qui montrent un impact réel sur la consommation de tokens ». Une recherche approfondie suit le soir même.",
    chip: "prompts",
    source: "Historique de mes prompts du 18 juin 2026 (20 h 48, puis 21 h 05)",
    access: "Historique privé · sur demande",
  },
  "ext-token-research": {
    claim: "La recherche a écarté la compression de prompt (LLMLingua et ses suites s'appuient sur un petit modèle local qui note chaque token, une pièce que mon montage d'agents n'avait pas) et gardé une carte du code faite côté outil, sans modèle : l'idée de la repo map d'Aider.",
    chip: "README",
    source: "README de l'outil smap dans le dépôt Jarvis ; publics : la repo map d'Aider, LLMLingua (Microsoft, EMNLP 2023, « a compact, well-trained language model »)",
  },
  "intake-pup-idea": {
    claim: "14 juin 2026, 21 h 18 : « comme pup de Datadog, détecter la variable d'environnement de Claude Code pour changer la sortie quand un agent la lance ». 21 h 53 : « je préfère avoir exactement la même sortie que le sous-agent », pour voir le bruit, ou l'information manquante, que voit l'agent.",
    chip: "prompts",
    source: "Historique de mes prompts du 14 juin 2026 ; README de la sortie Gradle compacte dans le dépôt Jarvis (« Same output for me and for coding-agent CLIs ») ; README de pup (détection des agents par leurs variables d'environnement)",
    method: "Citations résumées de mes prompts ; celle de 21 h 53 mot pour mot.",
  },
  "intake-video-rule": {
    claim: "15 juin 2026, 12 h 09 : je donne à un agent une vidéo YouTube de conseils pour Claude (Austin Marchese) pour voir ce qu'il faut en garder ; 12 h 13 : garder deux de ses idées, plus une phrase pour qu'il passe en mode interview dès qu'une tâche démarre. Une règle de ce sens est toujours dans mes instructions : si la tâche est ambiguë, interviewer avant de coder.",
    chip: "prompts",
    source: "Historique de mes prompts du 15 juin 2026 ; mes instructions versionnées depuis le 25 sept. 2026",
    method: "Le contenu exact des conseils n'est plus lisible (transcript purgé) : le lien entre la vidéo et la règle actuelle est une filiation, pas un texte identique.",
    access: "Historique privé · sur demande",
  },
  "intake-grill-gate": {
    claim: "Dans ma définition d'un ticket qu'un agent peut prendre seul, une mention de « grill » veut dire qu'il n'est pas prêt : il reste quelque chose à trancher.",
    chip: "règle",
    source: "Prompt du 28 oct. 2026 et la liste « agent-ready » de mes notes de travail",
    access: "Notes privées · sur demande",
  },
  "intake-retro-routing": {
    claim: "Mon skill de rétrospective envoie chaque leçon vers un endroit durable : contrôle mécanique, hook, skill, doc du dépôt, mémoire. Sa règle : « Doc is the weakest support: when a lesson fits both a mechanical check and a doc, propose the check and write the doc line as the fallback. »",
    chip: "SKILL.md",
    source: "Skill retro du dépôt Jarvis, § Route et § Gotchas",
  },
  "intake-form-scripts": {
    claim: "18 juin 2026 : « En fait, je ne veux plus de skills mais tu peux installer des scripts et y faire référence dans la section “Lectures & recherches” de mon CLAUDE.md perso (sois minimaliste). »",
    chip: "prompt",
    source: "Historique de mes prompts du 18 juin 2026, 22 h 44",
    method: "Citation mot pour mot, orthographe corrigée.",
    access: "Historique privé · sur demande",
  },
  "intake-rtk-form": {
    claim: "28 oct. 2026, 19 h 08 : la réécriture des commandes par RTK passe d'un hook de réglages (trois programmes par commande, environ 0,25 s chacun sous l'agent de sécurité du portable) à mon mod de garde : un seul programme par commande.",
    chip: "commit",
    source: "Commit du dépôt Jarvis ; README de l'outil rtk, § intégration à la CLI claude",
    ref: "jarvis a0b83e6",
  },
  "intake-rtk-gain": {
    claim: "Le compteur de RTK lui-même : 80 950 commandes, 738,5 millions de tokens économisés (84,2 %). C'est une estimation : il compte un token pour quatre octets, et 670 millions de l'économie viennent de la seule recherche dans les fichiers (grep). Je le lis comme un ordre de grandeur.",
    chip: "rtk gain",
    source: "rtk gain lancé le 29 oct. 2026 ; README public de RTK (tokens estimés à octets ÷ 4)",
    method: "Compteur de l'outil, non recompté.",
  },
  "intake-rtk-gotcha": {
    claim: "Sur deux fichiers d'une seule ligne de quelques Ko, le diff réécrit par RTK a affiché « Files are identical » alors que cmp trouvait une différence à l'octet 474. La règle à côté de l'outil : ne jamais conclure « aucune différence » de lui ; prendre cmp ou un diff brut.",
    chip: "README",
    source: "README de l'outil rtk dans le dépôt Jarvis, § Caveats",
    ref: "jarvis 3743934 (au plus tard le 7 oct. 2026)",
  },
  "intake-grill-usage": {
    claim: "Avant le 12 oct. 2026, aucun de mes prompts ne parlait de grilling. Du 12 au 29 oct., 11 sessions y font appel ou s'y réfèrent, dans 7 dossiers de travail, au travail comme sur des projets personnels.",
    chip: "prompts",
    source: "Historique de mes prompts, comptes professionnel et personnel",
    method: "Expression régulière sur le texte tapé, dédoublonnée par session ; avant le 12 oct., 2 correspondances écartées à la main (« grille 3x3 », « me grille » au sens figuré) ; après, 11 prompts dans 11 sessions, 7 dossiers.",
    access: "Historique privé · sur demande",
  },
  "intake-counter-miss": {
    claim: "Le 27 oct. 2026, en lisant le nouveau compteur d'usage, l'agent propose de supprimer grill-me avec les skills morts : zéro appel. Je réponds que j'avais l'impression de m'en servir. Mon historique de prompts montre au moins trois appels explicites avant ce jour-là : /grill le 13 oct., /grilling le 16 oct., « Grille moi » le 22 oct.",
    chip: "session",
    source: "Transcript de la session du 27 oct. 2026 ; historique de mes prompts ; le compteur d'usage du dépôt Jarvis",
    method: "La cause du raté n'est pas établie ; l'article ne l'avance pas.",
    ref: "jarvis 5e9e52a (le compteur, 27 oct., 8 h 39)",
  },
  "popper-origin": {
    claim: "Popper portait le nom du philosophe de la réfutation ; je voulais que son panneau affiche « Popper the Refuter ».",
    chip: "prompt",
    source: "Historique de mes prompts du 9 oct. 2026, 11 h 15",
    access: "Historique privé · sur demande",
  },
  "popper-plan-mode": {
    claim: "Parmi mes raisons de le supprimer, tapées le 10 oct. 2026 : beaucoup de tâches n'en avaient aucun besoin, et il marchait sur les pieds du mode plan de Claude Code ; je me demandais s'il fallait revenir à « plan », puis « execute ».",
    chip: "prompt",
    source: "Historique de mes prompts du 10 oct. 2026, 10 h 32",
    access: "Historique privé · sur demande",
  },
  "intake-cleanup": {
    claim: "27 oct. 2026 : « Je n'avais pas conscience du nombre impressionnant de mods, de tools et de skills. » Le compteur d'usage est commité à 8 h 39 ; à 10 h 19, deux commits font passer mes skills de 20 à 15 (deux supprimés, trois fondus dans le README de leur outil) et mes mods de 13 à 11.",
    chip: "git log",
    source: "Historique de mes prompts du 27 oct. 2026 ; git log du dépôt Jarvis",
    method: "Dossiers comptés avant et après dans git ls-tree ; entrées de la marketplace des mods avant et après.",
    ref: "jarvis 5e9e52a, 18c1ed8, 4803781",
  },
  "intake-orca-residue": {
    claim: "Deux jours après l'abandon d'Orca, ses 13 hooks étaient encore installés sur chacun de mes quatre comptes, relevés dans un ticket de ménage.",
    chip: "ticket",
    source: "Ticket de ménage des outils du dépôt Jarvis, créé le 28 oct. 2026",
  },
  "ext-egm": {
    claim: "EGM, des skills de conception publiés en open source par Google : « Design with an elephant. Review with a goldfish. » L'éléphant rédige avec tout le contexte ; les relecteurs poissons rouges ne voient que le document.",
    chip: "GitHub",
    source: "Dépôt google/elephant-goldfish-model, README lu le 29 oct. 2026",
  },
  "intake-egm-trial": {
    claim: "Installé le 27 oct. 2026 après une vidéo, essayé le jour même sur un vrai chantier ; le verdict, garder EGM ou le grilling, attend dans un ticket.",
    chip: "ticket",
    source: "Transcript de la session du 27 oct. 2026 ; ticket de ménage des outils du dépôt Jarvis",
    method: "Vérifié le 29 oct. 2026 : le verdict n'est pas encore tombé.",
  },
  "intake-vps-deferred": {
    claim: "29 oct. 2026 : j'ai vu des gens se payer un serveur pour joindre leurs agents jour et nuit. Décision écrite : pas maintenant ; le jour où un de mes agents devra vraiment tourner en continu.",
    chip: "fichier d'état",
    source: "Historique de mes prompts du 29 oct. 2026 ; le fichier d'état d'un sujet personnel",
    access: "Historique privé · sur demande",
  },
};
