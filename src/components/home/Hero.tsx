import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { ArrowDown, ArrowRight } from "@/components/icons";
import { receiptCleared } from "@/lib/clearance";

type Line = { label: string; value: string; proof: string };
type TapeBlock = { title?: string; lines: Line[]; strong?: boolean };

const tape: TapeBlock[] = [
  {
    title: "Six weeks · 15 Sep → 29 Oct 2026",
    lines: [
      { label: "Commits on Jarvis", value: "801", proof: "jarvis-commits" },
      { label: "Claude Code mods", value: "15", proof: "jarvis-mods" },
      { label: "Agent commits judged", value: "229", proof: "revue-judged" },
      { label: "Process launch", value: "255 → 2 ms", proof: "exec-storm" },
    ],
  },
  {
    title: "One feature · two repos",
    lines: [
      { label: "Files changed by the agent", value: "27", proof: "proof-case" },
      { label: "Proofs demanded by the judge", value: "81", proof: "proof-case" },
      { label: "Leak caught, hidden in the diff", value: "1", proof: "proof-leak" },
    ],
  },
  {
    strong: true,
    lines: [
      { label: "Decisions made by me", value: "6", proof: "proof-case" },
      { label: "Commits I read", value: "2", proof: "proof-case" },
    ],
  },
];

/** The tape, minus the lines whose receipt is held back (src/lib/clearance.ts). */
function clearedTape() {
  return tape
    .map((b) => ({ ...b, lines: b.lines.filter((l) => receiptCleared(l.proof)) }))
    .filter((b) => b.lines.length > 0);
}

export function Hero({ demos }: { demos: boolean }) {
  const blocks = clearedTape();
  const sample = receiptCleared("jarvis-commits")
    ? { id: "jarvis-commits", label: "801 commits" }
    : { id: "career", label: "20 years" };
  return (
    <section
      className={`wrap grid items-start gap-14 pt-10 pb-24 md:pt-20 lg:gap-10 lg:pt-16 lg:pb-32 ${blocks.length ? "lg:grid-cols-12" : ""}`}
    >
      <div className={blocks.length ? "lg:col-span-7 lg:pt-4" : "max-w-[900px]"}>
        <p className="label rise" style={{ "--i": 0 } as React.CSSProperties}>
          Product engineer · 20 years in software
        </p>
        <h1
          className="display rise mt-5 text-[clamp(58px,7.6vw,108px)]"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          Product engineering, <em className="text-ink-2">multiplied.</em>
        </h1>
        <p className="lede rise mt-8 max-w-[40ch]" style={{ "--i": 2 } as React.CSSProperties}>
          I apply a results-driven engineering approach and multiply it with systems of AI agents:
          I decide what they may do alone, what they must prove, and what comes back to me. Agents
          write most of the code.
          <span className="mt-3 block text-ink">An engineer, not a coder.</span>
        </p>
        <div
          className="rise mt-9 flex flex-wrap items-center gap-3"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          {demos ? (
            <>
              <a href="#demos" className="btn btn-solid">
                Walk into the demos <ArrowDown className="arrow" />
              </a>
              <Link href="/cv" className="btn">
                Read the CV
              </Link>
            </>
          ) : (
            <>
              <Link href="/cv" className="btn btn-solid">
                Read the CV <ArrowRight className="arrow" />
              </Link>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </>
          )}
        </div>
        <p
          className="rise mt-10 flex max-w-[48ch] flex-wrap items-center gap-x-2 gap-y-2 text-[15px] leading-snug text-muted"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          <span>Every claim here carries a receipt. Try one:</span>
          <Receipt id={sample.id} label={sample.label} className="!ml-0 !align-baseline" />
        </p>
      </div>

      {blocks.length > 0 && (
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <Tape blocks={blocks} />
        </div>
      )}
    </section>
  );
}

function Tape({ blocks }: { blocks: TapeBlock[] }) {
  return (
    <figure className="tape print w-full max-w-[372px]" aria-label="Receipt: six weeks above the agents">
      <div className="slip-paper torn px-6 pt-6 text-[12.5px] sm:px-7">
        <div className="text-center">
          <div className="text-[13px] font-semibold tracking-[0.22em] uppercase">tisseyre.dev</div>
          <div className="mt-1 text-[11px] tracking-[0.12em] text-[var(--slip-muted)] uppercase">
            One engineer, above the agents
          </div>
        </div>
        {blocks.map((b, i) => (
          <div key={b.title ?? i}>
            <hr className={`slip-rule ${b.strong ? "!border-solid !border-[var(--slip-ink)]" : ""}`} />
            <Block {...b} />
          </div>
        ))}
        <hr className="slip-rule" />
        <div className="barcode mt-4" aria-hidden="true" />
        <figcaption className="mt-3 flex justify-between text-[10.5px] tracking-[0.08em] text-[var(--slip-muted)] uppercase">
          <span>Tap a line for its receipt</span>
          <span>29·10·26</span>
        </figcaption>
      </div>
    </figure>
  );
}

function Block({ title, lines, strong }: TapeBlock) {
  return (
    <div>
      {title && (
        <div className="mb-1.5 text-[10.5px] tracking-[0.12em] text-[var(--slip-muted)] uppercase">
          {title}
        </div>
      )}
      <ul>
        {lines.map((l) => (
          <li key={l.label}>
            <Receipt id={l.proof} variant="bare">
              <span className={`tape-line ${strong ? "text-[13.5px] font-semibold uppercase tracking-[0.02em]" : ""}`}>
                <span className="lead">{l.label}</span>
                <span className="val num whitespace-nowrap">{l.value}</span>
              </span>
            </Receipt>
          </li>
        ))}
      </ul>
    </div>
  );
}
