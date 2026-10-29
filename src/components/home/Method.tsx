import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { SectionHead } from "@/components/SectionHead";
import { receiptCleared } from "@/lib/clearance";

export type Step = { title: string; body: string; proofs: string[] };

const steps: Step[] = [
  {
    title: "Survey the leaders, from their code.",
    body: "I don't start from my idea. I start from what the best products already do, read in their source, a pinned link per claim. On how to show an agent's turn: 20 products, the strongest open-source one read at a pinned commit.",
    proofs: ["survey-products"],
  },
  {
    title: "Name what nobody solves, with data.",
    body: "The survey ends on the gap, measured on real use. Every product folds a finished turn into one line; none puts the conclusion forward. On 2,498 of my own agent turns, 60% ended with something a table or a choice would show better.",
    proofs: ["turns-measured"],
  },
  {
    title: "Build the AI-native answer, small.",
    body: "A testable mechanism, not a platform. Agents now pose a card (tick, rank, choose) and wait for my gesture, returned to them as JSON. In the terminal, the same card falls back to short text.",
    proofs: ["cards-not-text"],
  },
  {
    title: "Prioritise by measured impact.",
    body: "Agents felt slow and the interface looked guilty. Measurement blamed my own tooling: up to 18,000 process launches an hour, queued one by one by the laptop's security agent. Fixed top-down: 255 ms per launch back to 2 ms.",
    proofs: ["exec-storm"],
  },
  {
    title: "A system of proofs, not a promise.",
    body: "What a fact can prove, the machine proves. For each agent commit a judge demands evidence: tests run, screenshots, real sandbox calls. On one feature it asked for 81 proofs, and caught a secret leaking into logs that the diff hid.",
    proofs: ["proof-case", "proof-leak"],
  },
  {
    title: "Independent review, calibrated on me.",
    body: "The reviewer never shares the author's context, and it is measured against my own verdicts: replaying 15 past reviews took agreement from 0 to 9. Research gets a separate verifier too: 45 claims confirmed, 3 corrected.",
    proofs: ["revue-calibration", "sota-verified"],
  },
];

/** Steps whose every receipt is cleared for this build: a step's text is made of its claims. */
export const methodSteps = () => steps.filter((s) => s.proofs.every(receiptCleared));

export function Method({ n, steps, caseHref }: { n: string; steps: Step[]; caseHref?: string }) {
  return (
    <section id="method" className="wrap scroll-mt-20 pb-28">
      <SectionHead
        n={n}
        label="Method"
        title={
          <>
            How I approach <em>a problem.</em>
          </>
        }
        aside="Six steps, each shown on real work from October 2026. The subject here is Jarvis; the same method applies to a client's problem."
      />
      <ol className="mt-14 grid gap-x-10 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="reveal relative border-t border-rule pt-6 pb-12">
            <div className="flex items-baseline justify-between">
              <span className="num font-serif text-[64px] leading-none tracking-[-0.04em] text-ink italic">
                {i + 1}
              </span>
              {i < 2 && (
                <span aria-hidden="true" className="label hidden text-faint lg:inline">
                  then →
                </span>
              )}
            </div>
            <h3 className="mt-4 font-serif text-[25px] leading-[1.12] tracking-[-0.02em] text-balance">
              {s.title}
            </h3>
            <p className="mt-3 text-[16.5px] leading-relaxed text-muted text-pretty">{s.body}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.proofs.map((p) => (
                <Receipt key={p} id={p} className="!ml-0" />
              ))}
            </div>
          </li>
        ))}
      </ol>
      <p className="reveal max-w-[60ch] font-serif text-[23px] leading-snug text-ink text-balance md:text-[26px]">
        The human role moves from reading code to deciding, and to judging a proven summary. Each
        step leaves a file, a commit or a number behind, so the method can be checked rather than
        believed.
      </p>
      {caseHref && (
        <p className="mt-8">
          <Link href={caseHref} className="label link !text-[12.5px] !text-ink">
            The method in full, step by step →
          </Link>
        </p>
      )}
    </section>
  );
}
