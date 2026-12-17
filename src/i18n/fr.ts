// Les textes de l'interface, en français : la source, complète (sa forme est celle du dictionnaire). L'anglais
// (src/i18n/en.ts) en est traduit à chaque commit par l'agent traducteur ; une clé qu'il n'a pas encore s'affiche en
// français sur le site anglais (`yarn i18n:status`).
// Balises dans les textes : *em*, [libellé](lien), {emplacement} (src/i18n/rich.tsx). Espaces ordinaires avant : ; ? !
// et dans « » : les insécables sont posées au rendu (src/i18n/typography.ts).
// Rien que des données ici : scripts/i18n.mjs charge ce fichier tel quel (type stripping de Node).

export const fr = {
  site: {
    role: "Ingénieur produit",
    description:
      "Ingénieur produit, 20 ans de métier. Une démarche d’ingénieur orientée résultat, démultipliée par des systèmes d’agents IA et par les preuves qui les gardent honnêtes.",
    location: "Gap, Hautes-Alpes",
    titleDefault: "Floris Tisseyre · L’ingénierie produit, démultipliée",
  },

  header: {
    skip: "Aller au contenu",
    navLabel: "Principale",
    nav: { demos: "Démos", work: "Réalisations", writing: "Notes", cv: "CV" },
  },

  theme: { label: "Passer en thème clair ou sombre", title: "Clair / sombre" },

  footer: {
    claim: "Chaque affirmation de ce site porte un reçu. Si l’un d’eux ne tient pas, [dites-le-moi](mailto:{email}).",
    navLabel: "Pied de page",
    site: "Site",
    elsewhere: "Ailleurs",
    colophon: "Colophon",
    links: { demos: "Démos", work: "Réalisations", writing: "Notes", cv: "CV", email: "E-mail", github: "GitHub", linkedin: "LinkedIn", cvPdf: "CV (PDF)" },
    colophonText: "Composé en Newsreader et IBM Plex Mono. Construit avec Next.js, par moi et une équipe d’agents Claude Code.",
    copyright: "© 2026 {name}",
    checked: "Dernière vérification des reçus : 29 oct. 2026",
  },

  receipt: {
    number: "N° {n}",
    title: "Reçu de preuve",
    source: "Source",
    method: "Méthode",
    ref: "Réf.",
    checked: "Vérifié",
    evidence: "Preuve",
    open: "L’ouvrir ↗",
    onRequest: "Sur demande",
    close: "Fermer le reçu",
    chipLabel: "Reçu : {claim}",
    openHint: "(ouvrir le reçu)",
    dialog: "Reçu n° {n}",
    chip: "reçu",
    strength: { measured: "mesuré", artifact: "artefact", declared: "déclaré" },
    strengthNote: {
      measured: "Un chiffre que vous pouvez recompter ou rejouer.",
      artifact: "Un fichier, un commit ou une capture que vous pouvez ouvrir.",
      declared: "Ma parole, tirée du CV. Références sur demande.",
    },
    access: {
      "private-repo": "Dépôt privé · visite guidée sur demande",
      public: "Public",
      "site-repo": "Dépôt de ce site · sur demande tant qu’il n’est pas public",
    },
  },

  entry: {
    back: { work: "Tous les projets", writing: "Toutes les notes" },
    draft: "brouillon",
    walkDemo: "Entrer dans la démo",
    heldBy: "Non public · attend {flags}",
    heldByTitle: "Visible seulement en dev et dans les builds de relecture (src/lib/clearance.ts)",
    flags: { "employer-contract": "le contrat employeur", "user-consent": "l’accord des utilisateurs" },
    kicker: { cases: "Étude de cas", articles: "Article" },
  },

  notFound: {
    meta: "Page introuvable",
    code: "404",
    title: "Pas de reçu *pour celle-ci.*",
    text: "Cette page n’existe pas, ou elle n’est pas encore publique.",
    back: "Retour au début",
    cv: "Lire le CV",
  },

  og: {
    home: { alt: "Floris Tisseyre, ingénieur produit : l’ingénierie produit, démultipliée.", kicker: "Floris Tisseyre · Ingénieur produit", title: "L’ingénierie produit,", italic: "démultipliée." },
    cv: { alt: "CV de Floris Tisseyre, ingénieur produit.", kicker: "Curriculum vitae", italic: "Le craft logiciel, augmenté par l’IA." },
    cases: { alt: "Étude de cas de Floris Tisseyre" },
    articles: { alt: "Article de Floris Tisseyre" },
    measured: { commits: "Commits sur Jarvis", judged: "Commits d’agent jugés", proofs: "Preuves, 1 fonctionnalité", read: "Commits que j’ai lus" },
    declared: {
      years: { label: "Ans de logiciel", value: "20" },
      octo: { label: "Crafting lead", value: "OCTO" },
      budget: { label: "Budget SI d’usine", value: "16 M€" },
      now: { label: "Aujourd’hui", value: "Agents" },
    },
  },

  home: {
    hero: {
      kicker: "Ingénieur produit · 20 ans dans le logiciel",
      title: "L’ingénierie produit, *démultipliée.*",
      lede: "Je réponds du résultat, pas seulement du code. Je fais le panorama des leaders, je nomme ce qui manque, je mesure. Puis une flotte d’agents de code construit, et prouve son travail avant que j’en lise quoi que ce soit.",
      punch: "Un ingénieur, pas un codeur.",
      walk: "Entrer dans les démos",
      cv: "Lire le CV",
      contact: "Me contacter",
      tryOne: "Ici, chaque affirmation porte un reçu. Essayez :",
      sample: { commits: "1 006 commits", years: "20 ans" },
      tape: {
        aria: "Reçu : {caption}",
        agents: "Un ingénieur, au-dessus des agents",
        twenty: "Un ingénieur, vingt ans",
        hint: "Chaque ligne ouvre son reçu",
        blocks: { sixWeeks: "Jarvis · sept. → déc. 2026", oneFeature: "Une fonctionnalité · deux dépôts", steel: "Une aciérie · 2008 → 2014" },
        lines: {
          commits: { label: "Commits sur Jarvis, 3 semaines", value: "1 006" },
          mods: { label: "Mods Claude Code", value: "23" },
          judged: { label: "Commits d’agent jugés", value: "565" },
          launch: { label: "Lancement de processus", value: "255 → 2 ms" },
          files: { label: "Fichiers modifiés par l’agent", value: "27" },
          proofs: { label: "Preuves exigées par le juge", value: "81" },
          leak: { label: "Fuite cachée par le diff", value: "1" },
          decisions: { label: "Décisions prises par moi", value: "6" },
          read: { label: "Commits que j’ai lus", value: "2" },
          apps: { label: "Applications de l’usine", value: "50+" },
          budget: { label: "Budget SI", value: "16 M€" },
          facilitators: { label: "Facilitateurs formés", value: "35" },
          participants: { label: "Participants au plan Lean", value: "4 000" },
          years: { label: "Années dans le logiciel", value: "20" },
        },
      },
    },

    walkIn: {
      label: "Démos",
      title: "Ne lisez pas, *entrez.*",
      aside: "{count} d’interfaces que j’ai construites pour de vraies personnes, qui tournent ici sur des données d’exemple. Cliquez partout.",
      count: { one: "Un extrait vivant", two: "Deux extraits vivants", three: "Trois extraits vivants", many: "Des extraits vivants" },
      posterLabel: "Entrer dans la démo {name}",
      demoKicker: "Démo {n} · {kicker}",
      walkInto: "Entrer dans {name}",
      readCase: "Lire l’étude de cas",
      posterAlt: "{name} : {title}",
      film: {
        watch: "Voir le film · {length}",
        aria: "{name}, un film de {length} sur l’interface réelle, avec des données fictives",
        close: "Fermer",
        closeLabel: "Fermer le film",
      },
    },

    method: {
      label: "Méthode",
      title: "Comment j’aborde *un problème.*",
      aside: "Six étapes, chacune montrée sur un vrai travail d’octobre 2026. Le sujet ici est Jarvis ; la même méthode s’applique au problème d’un client.",
      then: "puis →",
      steps: {
        survey: {
          title: "Faire le panorama des leaders, dans leur code.",
          body: "Je ne pars pas de mon idée. Je pars de ce que font déjà les meilleurs produits, lu dans leurs sources, un lien épinglé par affirmation. Sur la façon de montrer le tour d’un agent : 20 produits, et le plus solide des open source lu à un commit épinglé.",
        },
        gap: {
          title: "Nommer ce que personne ne résout, données à l’appui.",
          body: "Le panorama se termine sur le manque, mesuré sur un usage réel. Chaque produit replie un tour terminé en une ligne ; aucun ne met la conclusion en avant. Sur 2 498 de mes propres tours d’agent, 60 % se terminaient sur quelque chose qu’un tableau ou un choix montrerait mieux.",
        },
        build: {
          title: "Construire la réponse native IA, en petit.",
          body: "Un mécanisme testable, pas une plateforme. Les agents posent désormais une carte (cocher, classer, choisir) et attendent mon geste, qui leur revient en JSON. Dans le terminal, la même carte se replie en texte court.",
        },
        prioritise: {
          title: "Prioriser par l’impact mesuré.",
          body: "Les agents semblaient lents et l’interface avait l’air coupable. La mesure a désigné mon propre outillage : jusqu’à 18 000 lancements de processus par heure, mis en file un par un par l’agent de sécurité du portable. Corrigé en commençant par le plus gros : de 255 ms par lancement à 2 ms.",
        },
        proofs: {
          title: "Un système de preuves, pas une promesse.",
          body: "Ce qu’un fait peut prouver, la machine le prouve. Pour chaque commit d’agent, un juge exige des preuves : tests lancés, captures d’écran, vrais appels en bac à sable. Sur une fonctionnalité, il a demandé 81 preuves, et attrapé un secret qui fuitait dans les logs, caché par le diff.",
        },
        review: {
          title: "Une relecture indépendante, calibrée sur moi.",
          body: "Le relecteur ne partage jamais le contexte de l’auteur, et il est mesuré contre mes propres verdicts : rejouer 15 revues passées a fait passer l’accord de 0 à 9. La recherche a aussi son vérificateur séparé : 45 affirmations confirmées, 3 corrigées.",
        },
      },
      closing:
        "Le rôle de l’humain passe de la lecture du code à la décision, et au jugement d’une synthèse prouvée. Chaque étape laisse un fichier, un commit ou un chiffre : la méthode se vérifie au lieu de se croire.",
      more: "La méthode en entier, étape par étape →",
    },

    ledger: {
      label: "Preuves en chiffres",
      title: "Des chiffres, *avec leurs reçus.*",
      aside: "Seulement ce que je peux recompter. Chaque reçu dit d’où vient un chiffre, comment il a été mesuré et quand. La plupart viennent de dépôts privés : je vous fais visiter n’importe lequel.",
      entries: {
        commits: { figure: "1 006", unit: "", text: "commits sur Jarvis en trois semaines" },
        judged: { figure: "565", unit: "", text: "commits d’agent jugés par un modèle avant que je les lise" },
        proofs: { figure: "81", unit: "", text: "preuves exigées d’un agent sur une seule fonctionnalité" },
        calibration: { figure: "0 → 9", unit: "", text: "accords avec mes verdicts sur 15 revues rejouées, après recalibrage du juge" },
        cost: { figure: "0,14 $", unit: "", text: "coût moyen d’un jugement, sur 565" },
        launch: { figure: "2", unit: "ms", text: "par lancement de processus, contre 255 ms avant que je trouve ma propre tempête de lancements" },
        recon: { figure: "12", unit: "", text: "journées de production figées, où chaque version d’un moteur de réconciliation est rejouée et notée" },
        checks: { figure: "11 269", unit: "", text: "des 15 102 vérifications de maintenance closes par un simple script, sans réveiller d’agent" },
      },
      more: "Comment fonctionne le juge, et ce qu’il a attrapé →",
    },

    convictions: {
      label: "Dans mes mots",
      title: "Ce à quoi je tiens, *avec des agents.*",
      aside: "Des phrases tapées telles quelles à mes agents en 2026, et ce que chacune a changé dans ma façon de travailler.",
      toAgent: "à un agent",
      quoted: "« {quote} »",
      items: {
        learning: {
          quote: "La réalisation ne coûte presque rien, par contre l’apprentissage peut coûter énormément.",
          gloss: "Alors un ticket dit ce qu’il nous faut apprendre, une expérience est taillée pour trancher une hypothèse, et les maquettes sont faites pour être jetées.",
        },
        split: {
          quote: "On fait appel à l’humain sur toutes les décisions qui impliquent du gut feeling, et aux agents pour toute la mise en œuvre opérationnelle.",
          gloss: "Se passer des agents est du suicide ; penser qu’ils vont construire un produit de A à Z l’est tout autant. Mon rôle : bâtir le système qui rend ce partage possible.",
        },
        prove: {
          quote: "Les agents doivent prouver ce qu’ils ont fait.",
          gloss: "Un agent est assez mauvais pour s’auto-évaluer. Il apporte captures, mesures et vraies exécutions à un juge indépendant, et je n’agis plus que comme un juge après le juge.",
        },
        police: {
          quote: "Je ne peux pas être la police des agents.",
          gloss: "Sinon je serais toujours le facteur limitant. Je fais gagner le système en fiabilité au fil du temps : chaque échec devient une règle mécanique, chaque réussite une recette.",
        },
        script: {
          quote: "Pourquoi consommer des tokens si on peut faire un script prédictible ?",
          gloss: "Le déterministe d’abord. Un simple script décide s’il y a lieu de réveiller un agent.",
        },
        measure: {
          quote: "C’est toujours bien plus lent que tu ne dis. Mesure.",
          gloss: "Un doute appelle des faits, des preuves et des tests, pas une demande de permission.",
        },
      },
    },

    writing: {
      label: "Notes",
      title: "Notes *de terrain.*",
      aside: "De courts textes sur le travail avec des agents : ce qui a tenu, ce qui a cassé, et les chiffres derrière les deux.",
      all: "Toutes les notes →",
    },

    career: {
      label: "Parcours",
      title: "Vingt ans, *des aciéries aux agents.*",
      aside: "Développeur, chef de projet, change leader, IT manager, coach, crafting lead. Ces lignes viennent de mon CV {receipt} : elles sont déclarées, pas mesurées ici.",
      roles: {
        scaleup: {
          years: "2021 — aujourd’hui",
          role: "Staff Software Engineer",
          org: "sunday, paiement au restaurant · en full remote depuis les Alpes",
          line: "Conception de la plateforme initiale (services orientés domaine, CQRS, événementiel), direction de l’équipe d’outillage interne, moteur de réconciliation noté à chaque version sur des journées de production figées, et pionnier de l’ingénierie augmentée par l’IA : agents dans l’IDE, agents de CI pour la revue et la sécurité, serveurs MCP maison.",
        },
        octo: {
          years: "2018 — 2021",
          role: "Software Crafting Lead",
          org: "OCTO Technology · Toulouse",
          line: "Architecture, qualité de code et pratiques d’équipe pour l’aviation civile française ; refonte des systèmes de planification d’assemblage d’Airbus ; audits de code ; formations TDD et Clean Code. Construction de l’équipe d’ingénierie d’OCTO Toulouse.",
        },
        anaqua: {
          years: "2015 — 2018",
          role: "IT Manager, puis coach agile",
          org: "Anaqua Services · Altran",
          line: "Conduite d’une transformation agile et d’une roadmap produit, tout en continuant à écrire du code ; puis coaching d’équipes en contexte SAFe.",
        },
        arcelor: {
          years: "2008 — 2014",
          role: "Chef de projet, puis Change Leader",
          org: "ArcelorMittal · Fos-sur-Mer",
          line: "Transformation du SI d’une aciérie : plus de 50 applications, 16 M€ de budget. Puis un plan d’amélioration Lean : 35 facilitateurs formés pour 4 000 participants.",
        },
        steria: {
          years: "2005 — 2008",
          role: "Développeur, puis team leader junior",
          org: "Steria · Paris, Marseille",
          line: "Migration d’un système naval de conduite de combat ; systèmes de gestion de services et d’activation réseau pour des opérateurs télécoms.",
        },
      },
      more: "CV complet, conférences et formation →",
    },

    contact: {
      label: "Contact",
      title: "Construisons *le prochain.*",
      text: "IA appliquée, architecture technique, agents déployés au sein d’une vraie équipe : parlons-en. Je vous fais visiter en direct n’importe quel reçu de ce site.",
      cvPdf: "CV · PDF",
      github: "GitHub",
      linkedin: "LinkedIn",
      where: "{location} · en remote depuis 2021 · FR / EN",
    },
  },

  work: {
    meta: { title: "Réalisations", description: "Études de cas : le besoin, l’approche, le résultat, et un reçu pour chaque affirmation." },
    label: "Réalisations",
    title: "Réalisations, *avec leurs reçus.*",
    aside: "Chacune suit la même forme : le besoin, l’approche, le résultat, et la preuve. Rien n’est affirmé sans elle.",
    pending: "Les études de cas sont en cours d’écriture. En attendant, les interfaces elles-mêmes sont ouvertes :",
    empty: "Les études de cas sont en cours d’écriture.",
  },

  writing: {
    meta: { title: "Notes", description: "De courts textes sur le travail avec des agents IA : ce qui a tenu, ce qui a cassé, et les chiffres derrière les deux." },
    label: "Notes",
    title: "Notes *de terrain.*",
    aside: "De courts textes sur le travail avec des agents : ce qui a tenu, ce qui a cassé, et les chiffres derrière les deux.",
    empty: "Les premières notes arrivent.",
  },

  demos: {
    bar: { back: "← tisseyre.dev", demo: "Démo", live: "Extrait vivant", readCase: "Lire l’étude de cas", caseShort: "Étude de cas" },
    jarvis: {
      kicker: "Un IDE au-dessus des agents",
      title: "Le cockpit que j’ai construit pour piloter une flotte d’agents Claude Code.",
      pitch:
        "Qui travaille, qui m’attend, ce qui est prouvé. Un démon, un cerveau visuel, des mods sur l’API de plugins de Claude Code et des CLI frugales : beaucoup d’agents travaillent en parallèle, et je garde les décisions.",
      facts: {
        commits: { figure: "1 006", text: "commits en trois semaines" },
        mods: { figure: "23", text: "mods sur l’API de plugins de Claude Code" },
        clis: { figure: "56", text: "outils en ligne de commande construits pour les agents" },
      },
      bar: { long: "Extrait vivant · données fictives", short: "Données fictives" },
      meta: {
        title: "Jarvis — démo interactive",
        description:
          "Parcourez Jarvis, le système que Floris Tisseyre a construit au-dessus de Claude Code pour faire travailler beaucoup d’agents en parallèle : le cerveau, un sujet, la revue par preuves des commits d’agent. Vraie interface, données fictives.",
        ogTitle: "Jarvis — un IDE au-dessus des agents (démo interactive)",
      },
      frame: "Cerveau de Jarvis — démo interactive sur données fictives",
    },
    tanpi: {
      kicker: "Un tuteur de maths IA, dans une vraie classe",
      title: "Construit pour une professeure et sa classe de collège.",
      pitch:
        "Les élèves s’entraînent par séances de dix minutes ; la professeure voit qui bloque sur quoi. Le tuteur guide par des questions et ne donne jamais la réponse. Chaque brique IA a son harnais d’évaluation et un plafond de coût.",
      facts: {
        tutor: { figure: "0", text: "réponse divulguée sur les 18 cas de test du tuteur" },
        grader: { figure: "0/40", text: "bonnes réponses refusées par le correcteur calibré" },
        content: { figure: "≈45 $", text: "pour générer et relire à l’aveugle trois de ses quatre niveaux" },
      },
      bar: { long: "Extrait vivant · classe fictive", short: "Classe fictive" },
      meta: {
        title: "Démo de tanpi",
        description:
          "Essayez tanpi, un tuteur de maths IA pour collégiens : de vrais exercices, un tuteur qui ne donne pas la réponse, un correcteur à quatre niveaux et la vue classe de la professeure. Sorties IA enregistrées à partir des vrais prompts.",
      },
    },
    atelier: {
      kicker: "Un atelier d’écriture pour une romancière",
      title: "Une interface faite pour une seule personne et un seul livre.",
      pitch:
        "Une autrice non technique révise son roman en parlant à un agent ; chaque modification apparaît dans la page, à accepter, refuser ou annuler. Ici, l’atelier contient un livre qui raconte mon propre parcours avec l’IA, de 2023 à aujourd’hui.",
      facts: {
        messages: { figure: "191", text: "messages de l’autrice, en 11 jours" },
        versions: { figure: "1 250", text: "versions du manuscrit, chacune annulable" },
        commits: { figure: "86", text: "commits pour construire l’atelier au fil du besoin" },
      },
      bar: { long: "Extrait vivant · le vrai livre", short: "Vrai livre" },
      meta: {
        title: "Atelier — un atelier d’écriture construit pour une romancière",
        description:
          "Un clone navigable de l’atelier d’écriture que Floris Tisseyre a construit pour une romancière qui écrit en parlant à un agent : chaque modification visible, relisible et réversible. Ici, il contient sa propre histoire de travail avec l’IA.",
      },
    },
  },

  cv: {
    meta: {
      title: "CV",
      description: "Floris Tisseyre, ingénieur produit : vingt ans, de développeur à crafting lead, et aujourd’hui la conception de systèmes d’agents IA.",
    },
    portraitAlt: "Portrait de Floris Tisseyre",
    label: "Curriculum vitae",
    tagline: "Ingénieur produit, agents IA. Une méthode tournée vers le résultat, des agents pour démultiplier.",
    download: "Télécharger le PDF",
    declared: "Les faits de cette page sont déclarés, tirés de mon CV {receipt}.",
    blocks: {
      contact: "Contact",
      development: "Développement",
      ai: "Ingénierie IA",
      leadership: "Leadership",
      languages: "Langues",
      education: "Formation",
      certifications: "Certifications",
    },
    remote: "{location} · en remote",
    tags: {
      practices: ["eXtreme Programming", "Domain-Driven Design", "CQRS et événementiel", "TDD, Clean Code"],
      stack: ["Kotlin", "Java", "Spring", "TypeScript", "React", "Python", "PostgreSQL", "PHP", "C#", "C++", "Fortran", "Ada"],
      ai: ["Claude Code : plugins, hooks, skills, Agent SDK", "Serveurs MCP, outils conçus pour les agents", "Évals : rejeux figés de la production, non-régression, juge LLM calibré", "Flottes d’agents en parallèle : garde-fous, quotas, coût en tokens"],
    },
    leadership: "Motivation et engagement des équipes ; sens, amélioration continue, innovation de rupture.",
    languages: "Français, langue maternelle · Anglais, courant (au quotidien, en équipes internationales à distance)",
    education: "Diplôme d’ingénieur et master (M2), ESIGELEC, 2005 : école généraliste, spécialité télécoms optiques.",
    certifications: ["Certified Scrum Master (CSM)", "SAFe Program Consultant (SPC)", "WCM Instructor, Lean Manufacturing avancé"],
    summaryLabel: "Profil",
    summary:
      "Vingt ans : l’informatique d’une aciérie, le conseil en craft logiciel, des plateformes de paiement. Ma méthode : faire le panorama des leaders, nommer le manque, mesurer, livrer. Les agents IA démultiplient la livraison ; je garde les décisions.",
    quote: "« L’ingénierie, augmentée par l’IA, repousse les limites pour relever les défis de demain. »",
    experienceLabel: "Expérience",
    jobs: [
      {
        role: "Staff Software Engineer",
        org: "sunday · paiement, FinTech",
        years: "2021 — aujourd’hui",
        place: "En full remote depuis Gap",
        intro: "Construire des systèmes robustes, qui tiennent la charge, à grande vitesse.",
        bullets: [
          "Conception et construction de la plateforme initiale : micro-services orientés domaine, CQRS, Kafka et Pub/Sub ; en production en 6 semaines dans tous les restaurants Big Mamma.",
          {
            text: "Intégrations de caisses (POS) :",
            sub: [
              "un agrégateur de POS pour entrer vite sur le marché ;",
              "un simulateur de POS et une documentation vivante ;",
              "une intégration POS complexe (Espagne).",
            ],
          },
          "Moteur de réconciliation piloté par l’évaluation : les agents en génèrent des variantes à volonté ; chacune est notée sur 12 journées figées de données de production et sur un jeu de non-régression qui grandit à chaque nouveau cas métier. Pilote en avril, en production dans tous les restaurants de sunday en décembre.",
          "Retrait et livraison : de 6 à 70 restaurants en 3 mois (2026).",
          {
            text: "Direction de l’outillage interne :",
            sub: [
              "15 applications internes en un an, à deux ;",
              "une console d’agents LLM ;",
              "un agent qui traite les remboursements de clients partis sans payer, selon les règles internes.",
            ],
          },
          {
            text: "Pilote de l’adoption de l’IA :",
            sub: [
              "agents dans l’IDE ;",
              "agents de CI pour la revue et la sécurité ;",
              "serveurs MCP maison ;",
              "un SaaS de traduction payant remplacé par des agents.",
            ],
          },
        ],
      },
      {
        role: "Travail IA indépendant",
        org: "projets personnels",
        years: "2023 — aujourd’hui",
        place: "tisseyre.dev",
        bullets: [
          "Jarvis, une couche au-dessus de mes agents de code : app Mac, démon, 23 plugins Claude Code, 56 CLI frugales ; 1 006 commits en 3 semaines ; chaque nuit, un agent change les règles d’après les frictions du jour, recomptées sept jours plus tard.",
          "Revue par preuves : un juge LLM indépendant évalue chaque commit d’agent. 565 commits sur 35 dépôts, 0,14 $ chacun ; recalibré sur mes propres revues.",
          "tanpi, un tuteur de maths qui se répare, utilisé dans une vraie classe : 10 957 exercices générés, adaptés aux centres d’intérêt de chaque élève ; le signalement d’un élève envoie l’exercice à un agent qui le corrige.",
          "Des apps scolaires pour mes deux ados : portails, devoirs et manuels au même endroit, pour que des agents adaptent les révisions ; ma fille a remodelé son app en lui parlant.",
          "Un atelier d’écriture pour une romancière : 191 demandes → 1 250 versions du manuscrit en 11 jours, chaque changement visible et annulable.",
        ],
      },
      {
        role: "Software Crafting Lead",
        org: "OCTO Technology",
        years: "2018 — 2021",
        place: "Toulouse",
        intro: "Leadership technique, architecture et pratiques d’ingénierie pour de grands comptes de l’aéronautique, du secteur public et du retail.",
        bullets: [
          "Pilotage d’initiatives d’ingénierie logicielle pour l’aviation civile française : architecture, qualité de code, modernisation des performances, pratiques d’équipe.",
          "Pilotage de la refonte et de l’optimisation des systèmes de planification d’assemblage d’Airbus.",
          "Construction et développement de l’équipe d’ingénierie locale d’OCTO Toulouse.",
          "Audits de code à forte valeur (ProBTP, DILA, CLS, ADEO, startups) ; ateliers et formations sur le TDD, le Clean Code, le design logiciel, l’agilité et le management.",
          "Reconnu pour allier pédagogie, profondeur technique et rigueur pratique.",
        ],
      },
      {
        role: "Coach agile",
        org: "Altran",
        years: "2017 — 2018",
        place: "Toulouse",
        bullets: [
          "Coaching d’une équipe en contexte SAFe®.",
          "Coaching technique d’une équipe pour livrer du meilleur logiciel.",
          "Animation d’ateliers agiles : cérémonies, Impact Mapping, Event Storming, idéation.",
        ],
      },
      {
        role: "IT Manager 3.0",
        org: "Anaqua Services",
        years: "2015 — 2017",
        place: "Pau",
        intro: "Leader serviteur et contributeur technique du département informatique de l’entreprise.",
        bullets: [
          "Conduite de la transformation agile : état d’esprit, méthodes, pratiques.",
          "Définition et exécution de la roadmap produit stratégique.",
          "Contribution au développement sur toute la suite produit.",
          "Mise en place et maintien de l’infrastructure matérielle, virtualisée et standardisée (300 k€).",
        ],
      },
      {
        role: "Change Leader",
        org: "ArcelorMittal",
        years: "2013 — 2014",
        place: "Fos-sur-Mer",
        intro: "Pilotage du plan d’amélioration de l’usine, fondé sur le Lean Manufacturing et la théorie des contraintes.",
        bullets: [
          "Matrices de déploiement des coûts et plan d’amélioration de la coulée continue, avec un objectif de gain de 20 M€ par an à horizon 2020.",
          "Création et coordination de 200 journées d’ateliers de lancement ; formation de 35 facilitateurs pour 4 000 participants, sur un budget de 1 M€.",
        ],
      },
      {
        role: "Chef de projet",
        org: "ArcelorMittal",
        years: "2008 — 2013",
        place: "Fos-sur-Mer",
        intro: "Pilotage et accompagnement de la transformation du système d’information de l’aciérie : plus de 50 applications, 16 M€ de budget.",
        bullets: [
          "Architecture du nouveau système ; industrialisation des projets de R&D.",
          "Organisation d’appels d’offres (2 M€) ; direction du design et du développement des interfaces (7 personnes, 25 applications).",
          "Coaching des équipes de développement par l’amélioration continue ; ateliers de facilitation avec les utilisateurs finaux.",
        ],
      },
      {
        role: "Développeur, puis team leader junior",
        org: "Steria",
        years: "2005 — 2008",
        place: "Paris, Marseille",
        bullets: [
          "Migration d’un système de conduite de combat pour DCNS.",
          "Business service management pour Orange et Groupama.",
          "Développement d’un service d’activation réseau pour Orange, Neuf Telecom, Axione et Cegetel.",
        ],
      },
    ],
    speakingLabel: "Conférences et écrits",
    speaking: [
      "Livre : Ingénieur, pas codeur, 2023–2026.",
      "12 essais sur l’ingénierie avec des agents.",
      "Auteur de l’histoire « Culture Test », dans un livre technique d’OCTO.",
      "Organisateur de la première conférence NewCrafts Toulouse.",
      "Speaker sur les tests, le DevOps, l’identité du développeur et le live coding :",
    ],
    talks: [
      "« Agilité, une histoire de valeurs », Agile Tour Toulouse 2018",
      "« Craftsmanship vs Agilist », Agile Tour Toulouse 2019",
      "« Le métier de développeur », ProBTP",
      "« What is DevOps? », Orange",
      "« Testing strategies », CNES",
      "L’IA à Alpes Craft 2026",
    ],
    liveCoding: "Des sessions de live coding.",
    beyondLabel: "Au-delà de l’ingénierie",
    beyond: [
      "Un tour du monde en sac à dos et deux tours d’Europe en van.",
      "Callisthénie, natation, water-polo, ski, VTT, randonnée.",
      "Associations étudiantes : organisation, communication, événements.",
    ],
  },
};
