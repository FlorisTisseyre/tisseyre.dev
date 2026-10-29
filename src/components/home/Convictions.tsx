import { SectionHead } from "@/components/SectionHead";

type Conviction = { said: string; quote: string; gloss: string };

// Verbatim from my own prompts to Claude Code, translated from French (halo: recherche/vision-monde.md).
const convictions: Conviction[] = [
  {
    said: "4 Oct 2026",
    quote: "Building is nearly free now. Learning is what costs.",
    gloss:
      "So a ticket names what we need to learn, an experiment is sized to settle one hypothesis, and mock-ups are made to be thrown away.",
  },
  {
    said: "4 Oct 2026",
    quote: "Humans for every gut-feeling call. Agents for everything operational.",
    gloss:
      "Working without agents is suicide; trusting them to build a product end to end is too. My job is to build the system that makes the split work.",
  },
  {
    said: "5 Oct 2026",
    quote: "Agents must prove what they did.",
    gloss:
      "An agent grades itself badly. It brings screenshots, measurements and real runs to an independent judge, and I act as the judge after the judge.",
  },
  {
    said: "8 Oct 2026",
    quote: "I can’t be the agents’ police.",
    gloss:
      "Or I’d always be the bottleneck. I make the system more reliable over time: every failure becomes a mechanical rule, every success a recipe.",
  },
  {
    said: "11 Jun 2026",
    quote: "Why burn tokens when a predictable script will do?",
    gloss: "Deterministic first. A plain script decides whether an agent needs waking at all.",
  },
  {
    said: "19 Oct 2026",
    quote: "It’s still slower than you say. Measure.",
    gloss: "A doubt calls for facts, evidence and tests, not for permission.",
  },
];

export function Convictions({ n }: { n: string }) {
  return (
    <section id="convictions" className="wrap scroll-mt-20 pt-28">
      <SectionHead
        n={n}
        label="In my own words"
        title={
          <>
            What I hold to, <em>working with agents.</em>
          </>
        }
        aside="Lines I typed to my agents in 2026, translated from French, and what each one changed in how I work."
      />
      <ul className="mt-14 grid gap-x-10 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {convictions.map((c) => (
          <li key={c.quote} className="reveal border-t border-rule pt-6 pb-12">
            <p className="label">
              <time>{c.said}</time> · to an agent
            </p>
            <blockquote className="mt-4 font-serif text-[27px] leading-[1.14] tracking-[-0.02em] text-ink italic text-balance md:text-[30px]">
              “{c.quote}”
            </blockquote>
            <p className="mt-4 text-[16.5px] leading-relaxed text-muted text-pretty">{c.gloss}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
