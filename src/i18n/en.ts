// UI strings in English, translated from src/i18n/fr.ts (the source) by the translator agent. Do not edit by hand
// once the French key exists: change the French, the translation follows (`yarn i18n:status`). A key missing here
// shows in French on the English site; nothing fails (strict check: `yarn i18n:check`).
// Markup inside strings: *em*, [label](href), {slot} (src/i18n/rich.tsx). Keep it in a translation.
// Only `import type` here: scripts/i18n.mjs loads this file with Node's type stripping.

import type { fr } from "./fr";
import type { Translation } from "./types";

export const en = {
  site: {
    role: "Product engineer",
    description:
      "Product engineer, 20 years. A results-driven engineering approach, multiplied by systems of AI agents and the proofs that keep them honest.",
    location: "Gap, French Alps",
    titleDefault: "Floris Tisseyre · Product engineering, multiplied",
  },

  header: {
    skip: "Skip to content",
    navLabel: "Main",
    nav: { demos: "Demos", work: "Work", writing: "Writing", cv: "CV" },
  },

  theme: { label: "Switch light or dark theme", title: "Light / dark" },

  footer: {
    claim: "Every claim on this site carries a receipt. If one doesn't hold, [tell me](mailto:{email}).",
    navLabel: "Footer",
    site: "Site",
    elsewhere: "Elsewhere",
    colophon: "Colophon",
    links: { demos: "Demos", work: "Work", writing: "Writing", cv: "CV", email: "Email", github: "GitHub", linkedin: "LinkedIn", cvPdf: "CV (PDF)" },
    colophonText: "Set in Newsreader and IBM Plex Mono. Built with Next.js by me and a team of Claude Code agents.",
    copyright: "© 2026 {name}",
    checked: "Receipts last checked 29 Oct 2026",
  },

  receipt: {
    number: "No. {n}",
    title: "Proof receipt",
    source: "Source",
    method: "Method",
    ref: "Ref",
    checked: "Checked",
    evidence: "Evidence",
    open: "Open it ↗",
    onRequest: "On request",
    close: "Close receipt",
    chipLabel: "Receipt: {claim}",
    openHint: "(open receipt)",
    dialog: "Receipt No. {n}",
    chip: "receipt",
    strength: { measured: "measured", artifact: "artifact", declared: "declared" },
    strengthNote: {
      measured: "A number you can recount or replay.",
      artifact: "A file, commit or capture you can open.",
      declared: "My word, from the CV. References on request.",
    },
    access: {
      "private-repo": "Private repository · walkthrough on request",
      public: "Public",
      "site-repo": "Repository of this site · on request until it is public",
    },
  },

  entry: {
    back: { work: "All work", writing: "All writing" },
    draft: "draft",
    walkDemo: "Walk into the demo",
    heldBy: "Not public · waits for {flags}",
    heldByTitle: "Shown in dev and review builds only (src/lib/clearance.ts)",
    flags: { "employer-contract": "employer contract", "user-consent": "user consent" },
    kicker: { cases: "Case study", articles: "Writing" },
  },

  notFound: {
    meta: "Not found",
    code: "404",
    title: "No receipt *for this one.*",
    text: "This page doesn’t exist, or it isn’t public yet.",
    back: "Back to the start",
    cv: "Read the CV",
  },

  og: {
    home: { alt: "Floris Tisseyre, product engineer: product engineering, multiplied.", kicker: "Floris Tisseyre · Product engineer", title: "Product engineering,", italic: "multiplied." },
    cv: { alt: "CV of Floris Tisseyre, product engineer.", kicker: "Curriculum vitae", italic: "Software craft, augmented by AI." },
    cases: { alt: "Case study by Floris Tisseyre" },
    articles: { alt: "Writing by Floris Tisseyre" },
    measured: { commits: "Commits on Jarvis", judged: "Agent commits judged", proofs: "Proofs on one feature", read: "Commits I read" },
    declared: {
      years: { label: "Years in software", value: "20" },
      octo: { label: "Crafting lead", value: "OCTO" },
      budget: { label: "Plant IT budget", value: "€16M" },
      now: { label: "Now", value: "Agents" },
    },
  },

  home: {
    hero: {
      kicker: "Product engineer · 20 years in software",
      title: "Product engineering, *multiplied.*",
      lede: "I own the outcome, not just the code. I survey the leaders, name the gap, measure. Then a fleet of coding agents builds, and proves its work before I read any of it.",
      punch: "An engineer, not a coder.",
      walk: "Walk into the demos",
      cv: "Read the CV",
      contact: "Get in touch",
      tryOne: "Every claim here carries a receipt. Try one:",
      sample: { commits: "1,006 commits", years: "20 years" },
      tape: {
        aria: "Receipt: {caption}",
        agents: "One engineer, above the agents",
        twenty: "One engineer, twenty years",
        hint: "Tap a line for its receipt",
        blocks: { sixWeeks: "Jarvis · Sep → Dec 2026", oneFeature: "One feature · two repos", steel: "A steel plant · 2008 → 2014" },
        lines: {
          commits: { label: "Commits on Jarvis, 3 weeks", value: "1,006" },
          mods: { label: "Claude Code mods", value: "23" },
          judged: { label: "Agent commits judged", value: "565" },
          launch: { label: "Process launch", value: "255 → 2 ms" },
          files: { label: "Files changed by the agent", value: "27" },
          proofs: { label: "Proofs demanded by the judge", value: "81" },
          leak: { label: "Leak the diff didn't show", value: "1" },
          decisions: { label: "Decisions made by me", value: "6" },
          read: { label: "Commits I read", value: "2" },
          apps: { label: "Plant applications", value: "50+" },
          budget: { label: "IT budget", value: "€16M" },
          facilitators: { label: "Facilitators trained", value: "35" },
          participants: { label: "Lean plan participants", value: "4,000" },
          years: { label: "Years in software", value: "20" },
        },
      },
    },

    walkIn: {
      label: "Demos",
      title: "Don't read about it. *Walk in.*",
      aside: "{count} of interfaces I built for real people, running here on sample data. Click around.",
      count: { one: "One live extract", two: "Two live extracts", three: "Three live extracts", many: "Live extracts" },
      posterLabel: "Walk into the {name} demo",
      demoKicker: "Demo {n} · {kicker}",
      walkInto: "Walk into {name}",
      readCase: "Read the case study",
      posterAlt: "{name}: {title}",
      film: {
        watch: "Watch the film · {length}",
        aria: "{name}, a {length} film of the real interface on fictional data",
        close: "Close",
        closeLabel: "Close the film",
      },
    },

    method: {
      label: "Method",
      title: "How I approach *a problem.*",
      aside: "Six steps, each shown on real work from October 2026. The subject here is Jarvis; the same method applies to a client's problem.",
      then: "then →",
      steps: {
        survey: {
          title: "Survey the leaders, from their code.",
          body: "I don't start from my idea. I start from what the best products already do, read in their source, a pinned link per claim. On how to show an agent's turn: 20 products, the strongest open-source one read at a pinned commit.",
        },
        gap: {
          title: "Name what nobody solves, with data.",
          body: "The survey ends on the gap, measured on real use. Every product folds a finished turn into one line; none puts the conclusion forward. On 2,498 of my own agent turns, 60% ended with something a table or a choice would show better.",
        },
        build: {
          title: "Build the AI-native answer, small.",
          body: "A testable mechanism, not a platform. Agents now pose a card (tick, rank, choose) and wait for my gesture, returned to them as JSON. In the terminal, the same card falls back to short text.",
        },
        prioritise: {
          title: "Prioritise by measured impact.",
          body: "Agents felt slow and the interface looked guilty. Measurement blamed my own tooling: up to 18,000 process launches an hour, queued one by one by the laptop's security agent. Fixed top-down: 255 ms per launch back to 2 ms.",
        },
        proofs: {
          title: "A system of proofs, not a promise.",
          body: "What a fact can prove, the machine proves. For each agent commit a judge demands evidence: tests run, screenshots, real sandbox calls. On one feature it asked for 81 proofs, and caught a secret leaking into logs that the diff hid.",
        },
        review: {
          title: "Independent review, calibrated on me.",
          body: "The reviewer never shares the author's context, and it is measured against my own verdicts: replaying 15 past reviews took agreement from 0 to 9. Research gets a separate verifier too: 45 claims confirmed, 3 corrected.",
        },
      },
      closing:
        "The human role moves from reading code to deciding, and to judging a proven summary. Each step leaves a file, a commit or a number behind, so the method can be checked rather than believed.",
      more: "The method in full, step by step →",
    },

    ledger: {
      label: "Proof in numbers",
      title: "Numbers, with *their receipts.*",
      aside: "Only what I can recount. Each receipt says where a figure comes from, how it was measured and when. Most come from private repositories: I'll walk you through any of them.",
      entries: {
        commits: { figure: "1,006", unit: "", text: "commits on Jarvis in three weeks" },
        judged: { figure: "565", unit: "", text: "agent commits judged by a model before I read them" },
        proofs: { figure: "81", unit: "", text: "proofs demanded from an agent on a single feature" },
        calibration: { figure: "0 → 9", unit: "", text: "agreement with my verdicts after recalibrating the judge on 15 replays" },
        cost: { figure: "$0.14", unit: "", text: "average cost of one judgment, over 565" },
        launch: { figure: "2", unit: "ms", text: "per process launch, down from 255 ms once I found my own launch storm" },
        recon: { figure: "12", unit: "", text: "frozen production days on which every version of a reconciliation engine is replayed and scored" },
        checks: { figure: "11,269", unit: "", text: "of 15,102 maintenance checks closed by a plain script, no agent woken" },
      },
      more: "How the judge works, and what it caught →",
    },

    convictions: {
      label: "In my own words",
      title: "What I hold to, *working with agents.*",
      aside: "Lines I typed to my agents in 2026, translated from French, and what each one changed in how I work.",
      toAgent: "to an agent",
      quoted: "“{quote}”",
      items: {
        learning: {
          quote: "Building is nearly free now. Learning is what costs.",
          gloss: "So a ticket names what we need to learn, an experiment is sized to settle one hypothesis, and mock-ups are made to be thrown away.",
        },
        split: {
          quote: "Humans for every gut-feeling call. Agents for everything operational.",
          gloss: "Working without agents is suicide; trusting them to build a product end to end is too. My job is to build the system that makes the split work.",
        },
        prove: {
          quote: "Agents must prove what they did.",
          gloss: "An agent grades itself badly. It brings screenshots, measurements and real runs to an independent judge, and I act as the judge after the judge.",
        },
        police: {
          quote: "I can’t be the agents’ police.",
          gloss: "Or I’d always be the bottleneck. I make the system more reliable over time: every failure becomes a mechanical rule, every success a recipe.",
        },
        script: {
          quote: "Why burn tokens when a predictable script will do?",
          gloss: "Deterministic first. A plain script decides whether an agent needs waking at all.",
        },
        measure: {
          quote: "It’s still slower than you say. Measure.",
          gloss: "A doubt calls for facts, evidence and tests, not for permission.",
        },
      },
    },

    writing: {
      label: "Writing",
      title: "Notes *from the work.*",
      aside: "Short essays on working with agents: what held, what broke, and the numbers behind both.",
      all: "All writing →",
    },

    career: {
      label: "Career",
      title: "Twenty years, *from steel plants to agents.*",
      aside: "Developer, project manager, change leader, IT manager, coach, crafting lead. These lines come from my CV {receipt}, so they are declared, not measured here.",
      roles: {
        scaleup: {
          years: "2021 — now",
          role: "Staff Software Engineer",
          org: "sunday, restaurant payments · fully remote from the Alps",
          line: "Designed the initial platform (domain-driven services, CQRS, event-driven), led the internal tooling team, built a reconciliation engine scored at every version on frozen production days, and pioneered AI-augmented engineering: IDE agents, CI agents for review and security, in-house MCP servers.",
        },
        octo: {
          years: "2018 — 2021",
          role: "Software Crafting Lead",
          org: "OCTO Technology · Toulouse",
          line: "Architecture, code quality and team practices for French civil aviation; refactoring of Airbus assembly-planning systems; code audits; TDD and Clean Code training. Built OCTO Toulouse's engineering team.",
        },
        anaqua: {
          years: "2015 — 2018",
          role: "IT Manager, then Agile Coach",
          org: "Anaqua Services · Altran",
          line: "Led an agile transformation and a product roadmap while still writing code; then coached teams in a SAFe context.",
        },
        arcelor: {
          years: "2008 — 2014",
          role: "Project Manager, then Change Leader",
          org: "ArcelorMittal · Fos-sur-Mer",
          line: "IT transformation of a steel plant: more than 50 applications, a €16M budget. Then a Lean improvement plan: 35 facilitators trained for 4,000 participants.",
        },
        steria: {
          years: "2005 — 2008",
          role: "Developer, then Junior Team Lead",
          org: "Steria · Paris, Marseille",
          line: "Migrated a naval combat-management system; built service-management and network-activation systems for telecom operators.",
        },
      },
      more: "Full CV, talks and education →",
    },

    contact: {
      label: "Contact",
      title: "Let's build *the next one.*",
      text: "Applied AI, technical architecture, agents deployed inside a real team: let's talk. I'll walk you through any receipt on this site, live.",
      cvPdf: "CV · PDF",
      github: "GitHub",
      linkedin: "LinkedIn",
      where: "{location} · remote since 2021 · EN / FR",
    },
  },

  work: {
    meta: { title: "Work", description: "Case studies: the need, the approach, the result, and a receipt for every claim." },
    label: "Work",
    title: "Work, *with receipts.*",
    aside: "Each one follows the same shape: the need, the approach, the result, and the proof. Nothing claimed without one.",
    pending: "The case studies are being written. Meanwhile, the interfaces themselves are open:",
    empty: "The case studies are being written.",
  },

  writing: {
    meta: { title: "Writing", description: "Short essays on working with AI agents: what held, what broke, and the numbers behind both." },
    label: "Writing",
    title: "Notes *from the work.*",
    aside: "Short essays on working with agents: what held, what broke, and the numbers behind both.",
    empty: "The first essays are on their way.",
  },

  demos: {
    bar: { back: "← tisseyre.dev", demo: "Demo", live: "Live extract", readCase: "Read the case study", caseShort: "Case study" },
    jarvis: {
      kicker: "An IDE above agents",
      title: "The cockpit I built to run a fleet of Claude Code agents.",
      pitch:
        "Who is working, who is waiting on me, what is proven. A daemon, a visual brain, mods on Claude Code's plugin API and frugal CLIs, so many agents can work in parallel while I keep the decisions.",
      facts: {
        commits: { figure: "1,006", text: "commits in three weeks" },
        mods: { figure: "23", text: "mods on Claude Code's plugin API" },
        clis: { figure: "56", text: "command-line tools built for agents" },
      },
      bar: { long: "Live extract · fictional data", short: "Fictional data" },
      meta: {
        title: "Jarvis — live demo",
        description:
          "Walk through Jarvis, the system Floris Tisseyre built on top of Claude Code to run many agents in parallel: the brain, a subject, the proof-based review of agent commits. Real interface, fictional data.",
        ogTitle: "Jarvis — an IDE above agents (live demo)",
      },
      frame: "Jarvis brain — live demo on fictional data",
    },
    tanpi: {
      kicker: "An AI maths tutor, in a real classroom",
      title: "Built for one teacher and her middle-school class.",
      pitch:
        "Students practise in ten-minute sessions; the teacher sees who is stuck on what. The tutor guides with questions and never gives the answer. Every AI part has an eval harness and a cost ceiling.",
      facts: {
        tutor: { figure: "0", text: "answer leaks across the tutor’s 18 test cases" },
        grader: { figure: "0/40", text: "good answers refused by the calibrated grader" },
        content: { figure: "≈$45", text: "to generate and blind-review three of its four grade levels" },
      },
      bar: { long: "Live extract · fictional class", short: "Fictional class" },
      meta: {
        title: "tanpi demo",
        description:
          "Try tanpi, an AI maths tutor for middle-school students: real exercises, a tutor that won't give the answer, a four-level grader, and the teacher's class view. AI outputs recorded from the real prompts.",
      },
    },
    atelier: {
      kicker: "A writing studio for one novelist",
      title: "An interface made for a single person and a single book.",
      pitch:
        "A non-technical author revises her novel by talking to an agent; every change shows in the page, to accept, refuse or undo. Here it holds a book that tells my own AI journey, 2023 to now.",
      facts: {
        messages: { figure: "191", text: "messages from the author, in 11 days" },
        versions: { figure: "1,250", text: "versions of the manuscript, each one undoable" },
        commits: { figure: "86", text: "commits to build the studio along the need" },
      },
      bar: { long: "Live extract · the real book", short: "Real book" },
      meta: {
        title: "Atelier — a writing studio built for one novelist",
        description:
          "A walkable clone of the writing studio Floris Tisseyre built for a novelist who writes by talking to an agent: every change visible, reviewable and revertible. Here it holds his own story of working with AI.",
      },
    },
  },

  cv: {
    meta: {
      title: "CV",
      description: "Floris Tisseyre, product engineer: twenty years from developer to crafting lead, now designing systems of AI agents.",
    },
    portraitAlt: "Portrait of Floris Tisseyre",
    label: "Curriculum vitae",
    tagline: "Product engineer, AI agents. An outcome-driven method, with agents as the multiplier.",
    download: "Download PDF",
    declared: "Facts on this page are declared, from my CV {receipt}.",
    blocks: {
      contact: "Contact",
      development: "Development",
      ai: "AI engineering",
      leadership: "Leadership",
      languages: "Languages",
      education: "Education",
      certifications: "Certifications",
    },
    remote: "{location} · remote",
    tags: {
      practices: ["eXtreme Programming", "Domain-Driven Design", "CQRS & event-driven", "TDD, Clean Code"],
      stack: ["Kotlin", "Java", "Spring", "TypeScript", "React", "Python", "PostgreSQL", "PHP", "C#", "C++", "Fortran", "Ada"],
      ai: ["Claude Code: plugins, hooks, skills, Agent SDK", "MCP servers, tool design for agents", "Evals: frozen production replays, non-regression, calibrated LLM judge", "Parallel agent fleets: guardrails, quotas, token cost"],
    },
    leadership: "Team motivation and engagement; purpose, continuous improvement, breakthrough innovation.",
    languages: "French, native · English, fluent (daily in remote, international teams)",
    education: "Engineering degree and Master's (M2), ESIGELEC, 2005: generalist school, optical telecoms specialisation.",
    certifications: ["Certified Scrum Master (CSM)", "SAFe Program Consultant (SPC)", "WCM Instructor, Advanced Lean Manufacturing"],
    summaryLabel: "Summary",
    summary:
      "Twenty years: steel plant IT, software-craft consulting, payment platforms. My method: survey the leaders, name the gap, measure, ship. AI agents multiply delivery; I keep the decisions.",
    quote: "“Engineering, augmented by AI, pushes boundaries to tackle tomorrow's challenges.”",
    experienceLabel: "Experience",
    jobs: [
      {
        role: "Staff Software Engineer",
        org: "sunday · payments, FinTech",
        years: "2021 — present",
        place: "Fully remote from Gap",
        intro: "Build robust, scalable systems at high velocity.",
        bullets: [
          "Designed and built the initial platform: domain-driven microservices, CQRS, Kafka and Pub/Sub; in production in 6 weeks across all Big Mamma restaurants.",
          {
            text: "POS integrations:",
            sub: [
              "a POS aggregator for rapid market entry;",
              "a POS simulator and living documentation;",
              "a complex POS integration (Spain).",
            ],
          },
          "Evaluation-driven reconciliation engine: agents generate variants of it at will; each is scored on 12 frozen days of production data and on a non-regression set that grows with every new business case. Piloted in April, in production in all of sunday’s restaurants in December.",
          "Pickup & delivery: from 6 to 70 restaurants in 3 months (2026).",
          {
            text: "Led internal tooling:",
            sub: [
              "15 internal apps in a year, with two people;",
              "an LLM agent console;",
              "an agent that processes walkout refunds under internal rules.",
            ],
          },
          {
            text: "Led AI adoption:",
            sub: [
              "IDE agents;",
              "CI agents for review and security;",
              "in-house MCP servers;",
              "a paid translation SaaS replaced by agents.",
            ],
          },
        ],
      },
      {
        role: "Independent AI work",
        org: "personal projects",
        years: "2023 — present",
        place: "tisseyre.dev",
        bullets: [
          "Jarvis, a layer above my coding agents: Mac app, daemon, 23 Claude Code plugins, 56 frugal CLIs; 1,006 commits in 3 weeks; every night, an agent changes the rules based on the day’s frictions, recounted seven days later.",
          "Proof-based review: an independent LLM judge rates each agent commit. 565 commits across 35 repos, $0.14 each; recalibrated on my own reviews.",
          "tanpi, a self-repairing maths tutor used in a real class: 10,957 generated exercises, tailored to each student's interests; a student's flag sends the exercise to an agent that fixes it.",
          "School apps for my two teenagers: portals, homework and textbooks in one place, so agents tailor revision; my daughter reshaped her app by talking to it.",
          "A writing studio for one novelist: 191 requests → 1,250 manuscript versions in 11 days, each change visible and undoable.",
        ],
      },
      {
        role: "Software Crafting Lead",
        org: "OCTO Technology",
        years: "2018 — 2021",
        place: "Toulouse",
        intro: "Technical leadership, architecture and engineering practices for major clients in aerospace, public sector and retail.",
        bullets: [
          "Led software engineering initiatives for French civil aviation: architecture, code quality, performance modernisation, team practices.",
          "Led the refactoring and optimisation of Airbus assembly-planning systems.",
          "Built and grew OCTO Toulouse's local engineering team.",
          "Performed high-value code audits (ProBTP, DILA, CLS, ADEO, startups); delivered workshops and training on TDD, Clean Code, software design, agility and management.",
          "Recognised for combining pedagogy, deep technical insight and practical engineering rigour.",
        ],
      },
      {
        role: "Agile Coach",
        org: "Altran",
        years: "2017 — 2018",
        place: "Toulouse",
        bullets: [
          "Coached a team in a SAFe® context.",
          "Coached a team technically to deliver better software.",
          "Facilitated agile workshops: ceremonies, Impact Mapping, Event Storming, ideation.",
        ],
      },
      {
        role: "IT Manager 3.0",
        org: "Anaqua Services",
        years: "2015 — 2017",
        place: "Pau",
        intro: "Servant leader and technical contributor of the company's IT department.",
        bullets: [
          "Led the agile transformation: mindset, methods, practices.",
          "Defined and executed the strategic product roadmap.",
          "Contributed to software development across the product suite.",
          "Implemented and maintained the hardware infrastructure, virtualised and standardised (€300k).",
        ],
      },
      {
        role: "Change Leader",
        org: "ArcelorMittal",
        years: "2013 — 2014",
        place: "Fos-sur-Mer",
        intro: "Led the plant's improvement plan, based on Lean Manufacturing and the Theory of Constraints.",
        bullets: [
          "Built cost-deployment matrices and the improvement plan for continuous steel casting, with a €20M/year profit objective by 2020.",
          "Created and coordinated 200 kick-off workshop days; trained 35 facilitators for 4,000 participants, on a €1M budget.",
        ],
      },
      {
        role: "Project Manager",
        org: "ArcelorMittal",
        years: "2008 — 2013",
        place: "Fos-sur-Mer",
        intro: "Led and supported the IT transformation of the steel plant: more than 50 applications, a €16M budget.",
        bullets: [
          "Built the architecture of the new system; industrialised R&D projects.",
          "Organised tenders (€2M); led UI design and development (7 people, 25 applications).",
          "Coached the development teams with continuous-improvement methods; set up facilitation workshops with end users.",
        ],
      },
      {
        role: "Developer, then Junior Team Leader",
        org: "Steria",
        years: "2005 — 2008",
        place: "Paris, Marseille",
        bullets: [
          "Migrated a combat-management system for DCNS.",
          "Built business service management for Orange and Groupama.",
          "Developed a network-activation service for Orange, Neuf Telecom, Axione and Cegetel.",
        ],
      },
    ],
    speakingLabel: "Speaking & writing",
    speaking: [
      "Book: Engineer, Not Coder, 2023–2026.",
      "12 essays on engineering with agents.",
      "Author of the “Culture Test” story, in a technical book by OCTO.",
      "Organiser of the first NewCrafts Toulouse conference.",
      "Speaker on testing, DevOps, developer identity and live coding:",
    ],
    talks: [
      "“Agilité, une histoire de valeurs”, Agile Tour Toulouse 2018",
      "“Craftsmanship vs Agilist”, Agile Tour Toulouse 2019",
      "“Le métier de développeur”, ProBTP",
      "“What is DevOps?”, Orange",
      "“Testing strategies”, CNES",
      "AI at Alpes Craft 2026",
    ],
    liveCoding: "Live coding sessions.",
    beyondLabel: "Beyond engineering",
    beyond: [
      "Round-the-world backpacking trip and two van tours of Europe.",
      "Calisthenics, swimming, water-polo, skiing, mountain biking, hiking.",
      "Student associations: organisation, communication, events.",
    ],
  },

} satisfies Translation<typeof fr>;
