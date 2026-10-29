import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { SectionHead } from "@/components/SectionHead";

type Role = { years: string; role: string; org: string; line: string };

export const career: Role[] = [
  {
    years: "2021 — now",
    role: "Senior Software Engineer",
    org: "A Paris scale-up · fully remote from the Alps",
    line: "Designed the initial platform (domain-driven services, CQRS, event-driven), led the internal tooling team, and pioneered AI-augmented engineering: IDE agents, CI agents for review and security, in-house MCP servers.",
  },
  {
    years: "2018 — 2021",
    role: "Software Crafting Lead",
    org: "OCTO Technology · Toulouse",
    line: "Architecture, code quality and team practices for French civil aviation; refactoring of Airbus assembly-planning systems; code audits; TDD and Clean Code training. Built OCTO Toulouse's engineering team.",
  },
  {
    years: "2015 — 2018",
    role: "IT Manager, then Agile Coach",
    org: "Anaqua Services · Altran",
    line: "Led an agile transformation and a product roadmap while still writing code; then coached teams in a SAFe context.",
  },
  {
    years: "2008 — 2014",
    role: "Project Manager, then Change Leader",
    org: "ArcelorMittal · Fos-sur-Mer",
    line: "IT transformation of a steel plant: more than 50 applications, a €16M budget. Then a Lean improvement plan: 35 facilitators trained for 4,000 participants.",
  },
  {
    years: "2005 — 2008",
    role: "Developer, then Junior Team Lead",
    org: "Steria · Paris, Marseille",
    line: "Migrated a naval combat-management system; built service-management and network-activation systems for telecom operators.",
  },
];

export function Career({ n }: { n: string }) {
  return (
    <section id="career" className="wrap scroll-mt-20 pt-28 pb-28">
      <SectionHead
        n={n}
        label="Career"
        title={
          <>
            Twenty years, <em>from steel plants to agents.</em>
          </>
        }
        aside={
          <>
            Developer, project manager, change leader, IT manager, coach, crafting lead. These lines
            come from my CV <Receipt id="career" />, so they are declared, not measured here.
          </>
        }
      />
      <ol className="mt-14 border-t border-ink">
        {career.map((r) => (
          <li key={r.years} className="reveal grid gap-2 border-b border-rule py-6 md:grid-cols-12 md:gap-8">
            <div className="label num pt-1 md:col-span-2">{r.years}</div>
            <div className="md:col-span-4">
              <div className="font-serif text-[22px] leading-tight tracking-[-0.01em]">{r.role}</div>
              <div className="mt-1 text-[15px] text-muted">{r.org}</div>
            </div>
            <p className="text-[16px] leading-relaxed text-ink-2 text-pretty md:col-span-6">{r.line}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8">
        <Link href="/cv" className="label link !text-[12.5px] !text-ink">
          Full CV, talks and education →
        </Link>
      </p>
    </section>
  );
}
