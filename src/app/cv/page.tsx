import type { Metadata } from "next";
import Image from "next/image";
import { Receipt } from "@/components/Receipt";
import { Shell } from "@/components/Shell";
import { site } from "@/lib/site";
import portrait from "@/lib/media/portrait.jpg";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Floris Tisseyre, product engineer: twenty years from developer to crafting lead, now designing systems of AI agents.",
  alternates: { canonical: "/cv" },
};

type Job = { role: string; org: string; years: string; place: string; intro?: string; bullets: (string | { text: string; sub: string[] })[] };

const jobs: Job[] = [
  {
    role: "Senior Software Engineer",
    org: "A Paris scale-up",
    years: "2021 — present",
    place: "Fully remote from Gap",
    intro: "Build robust, scalable systems at high velocity.",
    bullets: [
      "Designed and implemented the initial platform: domain-driven microservices, a CQRS framework, an event-based system (Kafka, Google Pub/Sub), Redis, engineering practices.",
      "Delivered the first production-ready version of the platform.",
      {
        text: "Contributed to the POS integration ecosystem:",
        sub: [
          "integrated a POS aggregator for rapid market entry;",
          "built a POS simulator to speed up development cycles;",
          "automated testing and living documentation;",
          "implemented a complex POS integration (Spain).",
        ],
      },
      "Put in place the loyalty system.",
      {
        text: "Led the internal tooling team:",
        sub: [
          "introduced a Retool-based low-code platform;",
          "experimented with n8n automations and AI blocks;",
          "developed an AI agent that processes reimbursement cases securely, under internal rules.",
        ],
      },
      "Improved the financial platform and pipelines: reliability, performance, reconciliation accuracy.",
      {
        text: "Pioneered AI-augmented engineering:",
        sub: [
          "advocated IDE agents: Cline, Cursor, Augment Code;",
          "experimented with autonomous CI/CD agents for reviews, pull requests and security;",
          "integrated Notion, Linear and in-house MCP servers;",
          "orchestrated a full codebase transformation for reconciliation with a continuous AI agent.",
        ],
      },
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
];

const talks = [
  "“Agilité, une histoire de valeurs”, Agile Tour Toulouse 2018",
  "“Craftsmanship vs Agilist”, Agile Tour Toulouse 2019",
  "“Le métier de développeur”, ProBTP",
  "“What is DevOps?”, Orange",
  "“Testing strategies”, CNES",
  "AI at Alpes Craft 2026",
];

export default function CvPage() {
  return (
    <Shell>
      <div className="wrap pt-12 pb-32 md:pt-20">
        <header className="grid gap-10 border-b border-ink pb-12 md:grid-cols-12 md:gap-10">
          <div className="flex items-start gap-6 md:col-span-8 md:gap-8">
            <Image
              src={portrait}
              alt="Portrait of Floris Tisseyre"
              width={132}
              height={132}
              priority
              className="size-[92px] shrink-0 rounded-full object-cover grayscale-[0.85] contrast-[1.05] md:size-[132px]"
            />
            <div>
              <p className="label">Curriculum vitae</p>
              <h1 className="display mt-3 text-[clamp(44px,6vw,80px)]">{site.name}</h1>
              <p className="mt-3 font-serif text-[22px] leading-snug text-ink-2 italic md:text-[26px]">
                Product engineer. Software craft, augmented by AI.
              </p>
            </div>
          </div>
          <div className="no-print flex flex-col gap-4 md:col-span-4 md:items-end md:justify-end">
            <a href={site.cvPdf} className="btn btn-solid" download>
              Download PDF
            </a>
            <p className="text-[14px] leading-snug text-muted md:text-right">
              Facts on this page are declared, from my CV <Receipt id="career" />.
            </p>
          </div>
        </header>

        <div className="mt-12 grid gap-14 md:grid-cols-12 md:gap-10">
          <aside className="order-2 space-y-10 md:order-1 md:col-span-4 lg:col-span-3">
            <Block title="Contact">
              <ul className="space-y-1 text-[16px]">
                <li>
                  <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <a className="link" href={site.github}>github.com/FlorisTisseyre</a>
                </li>
                {site.linkedin && (
                  <li>
                    <a className="link" href={site.linkedin}>LinkedIn</a>
                  </li>
                )}
                <li className="text-muted">{site.location} · remote</li>
              </ul>
            </Block>
            <Block title="Development">
              <Tags items={["eXtreme Programming", "Domain-Driven Design", "CQRS & event-driven", "TDD, Clean Code"]} />
              <Tags items={["Kotlin", "Java", "Spring", "TypeScript", "React", "Python", "PostgreSQL", "PHP", "C#", "C++", "Fortran", "Ada"]} />
            </Block>
            <Block title="AI engineering">
              <Tags items={["Claude Code: plugins, hooks, skills", "Agent SDK", "MCP servers", "Model-as-judge evals", "Cline", "Augment Code", "Remote AI agents"]} />
            </Block>
            <Block title="Leadership">
              <p className="text-[16px] leading-relaxed text-ink-2">
                Team motivation and engagement; purpose, continuous improvement, breakthrough
                innovation.
              </p>
            </Block>
            <Block title="Languages">
              <p className="text-[16px] leading-relaxed text-ink-2">
                French, native · English, fluent (daily in remote, international teams)
              </p>
            </Block>
            <Block title="Education">
              <p className="text-[16px] leading-relaxed text-ink-2">
                Engineering degree and Master&apos;s (M2), ESIGELEC, 2005: generalist school,
                optical telecoms specialisation.
              </p>
            </Block>
            <Block title="Certifications">
              <ul className="space-y-1 text-[16px] text-ink-2">
                <li>Certified Scrum Master (CSM)</li>
                <li>SAFe Program Consultant (SPC)</li>
                <li>WCM Instructor, Advanced Lean Manufacturing</li>
              </ul>
            </Block>
          </aside>

          <div className="order-1 md:order-2 md:col-span-8 lg:col-span-9">
            <section>
              <h2 className="label">Summary</h2>
              <p className="mt-4 max-w-[60ch] font-serif text-[22px] leading-[1.45] text-ink text-pretty md:text-[24px]">
                Senior engineer with twenty years of designing robust architectures, mastering
                complex domains and driving transformation. I turn ambiguity into clear models and
                scalable systems. An early adopter of AI-augmented engineering, I use LLMs and
                autonomous agents to amplify delivery, code quality and team capabilities.
              </p>
              <blockquote className="mt-6 border-l-2 border-accent pl-5 font-serif text-[19px] text-muted italic">
                “Engineering, augmented by AI, pushes boundaries to tackle tomorrow&apos;s challenges.”
              </blockquote>
            </section>

            <section className="mt-16">
              <h2 className="label">Experience</h2>
              <ol className="mt-4 border-t border-rule">
                {jobs.map((j) => (
                  <li key={`${j.org}-${j.years}`} className="grid gap-3 border-b border-rule py-8 lg:grid-cols-9 lg:gap-8">
                    <div className="lg:col-span-2">
                      <div className="label num">{j.years}</div>
                      <div className="mt-1 text-[14px] text-muted">{j.place}</div>
                    </div>
                    <div className="lg:col-span-7">
                      <h3 className="font-serif text-[25px] leading-tight tracking-[-0.015em]">
                        {j.role} <span className="text-muted">· {j.org}</span>
                      </h3>
                      {j.intro && <p className="mt-2 text-[16.5px] leading-relaxed text-ink">{j.intro}</p>}
                      <ul className="mt-3 space-y-1.5 text-[16px] leading-relaxed text-ink-2">
                        {j.bullets.map((b) =>
                          typeof b === "string" ? (
                            <Bullet key={b}>{b}</Bullet>
                          ) : (
                            <Bullet key={b.text}>
                              {b.text}
                              <ul className="mt-1 space-y-1 text-muted">
                                {b.sub.map((s) => (
                                  <li key={s} className="pl-4">– {s}</li>
                                ))}
                              </ul>
                            </Bullet>
                          ),
                        )}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-16 grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="label">Speaking &amp; writing</h2>
                <ul className="mt-4 space-y-1.5 text-[16px] leading-relaxed text-ink-2">
                  <Bullet>Author of the “Culture Test” story, in a technical book by OCTO.</Bullet>
                  <Bullet>Organiser of the first NewCrafts Toulouse conference.</Bullet>
                  <Bullet>Speaker on testing, DevOps, developer identity and live coding:</Bullet>
                  {talks.map((t) => (
                    <li key={t} className="pl-8 text-muted">– {t}</li>
                  ))}
                  <Bullet>Live coding sessions.</Bullet>
                </ul>
              </div>
              <div>
                <h2 className="label">Beyond engineering</h2>
                <ul className="mt-4 space-y-1.5 text-[16px] leading-relaxed text-ink-2">
                  <Bullet>Round-the-world backpacking trip and two van tours of Europe.</Bullet>
                  <Bullet>Calisthenics, swimming, water-polo, skiing, mountain biking, hiking.</Bullet>
                  <Bullet>Student associations: organisation, communication, events.</Bullet>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="label border-b border-rule pb-2">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-rule px-2.5 py-0.5 text-[14px] text-ink-2">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-4 before:absolute before:top-[0.72em] before:left-0 before:size-1 before:rounded-full before:bg-faint">
      {children}
    </li>
  );
}
