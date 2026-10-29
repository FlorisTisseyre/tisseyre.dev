import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { SectionHead } from "@/components/SectionHead";
import { receiptCleared } from "@/lib/clearance";

export type Entry = { figure: string; unit?: string; text: string; proof: string };

const entries: Entry[] = [
  { figure: "801", text: "commits on Jarvis in six weeks", proof: "jarvis-commits" },
  { figure: "210", text: "agent commits judged by a model before I read them", proof: "revue-judged" },
  { figure: "81", text: "proofs demanded from an agent on a single feature", proof: "proof-case" },
  { figure: "0 → 9", text: "agreement with my verdicts after recalibrating the judge on 15 replays", proof: "revue-calibration" },
  { figure: "$0.22", text: "average cost of one judgment, over 210", proof: "revue-cost" },
  { figure: "2", unit: "ms", text: "per process launch, down from 255 ms once I found my own launch storm", proof: "exec-storm" },
  { figure: "−97", unit: "%", text: "tokens in a build log, with an output adapter written for agents", proof: "tokens-gradle" },
  { figure: "2,143", text: "of 2,686 maintenance checks closed by a plain script, no agent woken", proof: "ktlo-checks" },
];

export const ledgerEntries = () => entries.filter((e) => receiptCleared(e.proof));

export function Ledger({ n, entries, caseHref }: { n: string; entries: Entry[]; caseHref?: string }) {
  return (
    <section id="proof" className="scroll-mt-20 bg-paper-2 py-24 md:py-28">
      <div className="wrap">
        <SectionHead
          n={n}
          label="Proof in numbers"
          title={
            <>
              Numbers, with <em>their receipts.</em>
            </>
          }
          aside="Only what I can recount. Each receipt says where a figure comes from, how it was measured and when. Most come from private repositories: I'll walk you through any of them."
        />
        <ul className="mt-14 grid grid-cols-2 border-l border-rule lg:grid-cols-4">
          {entries.map((e) => (
            <li
              key={e.text}
              className="reveal flex flex-col justify-between gap-5 border-r border-b border-rule p-4 sm:p-6 [&:nth-child(-n+2)]:border-t lg:[&:nth-child(-n+4)]:border-t"
            >
              <div>
                <div className="num font-serif text-[40px] leading-none tracking-[-0.035em] whitespace-nowrap text-ink sm:text-[52px] xl:text-[60px]">
                  {e.figure}
                  {e.unit && <span className="ml-1 text-[0.45em] tracking-normal text-muted">{e.unit}</span>}
                </div>
                <p className="mt-3 text-[15px] leading-snug text-ink-2 text-pretty sm:mt-4 sm:text-[16px]">{e.text}</p>
              </div>
              <div>
                <Receipt id={e.proof} className="!ml-0" />
              </div>
            </li>
          ))}
        </ul>
        {caseHref && (
          <p className="mt-8">
            <Link href={caseHref} className="label link !text-[12.5px] !text-ink">
              How the judge works, and what it caught →
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
