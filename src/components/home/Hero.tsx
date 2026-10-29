import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { ArrowDown, ArrowRight } from "@/components/icons";
import { dict, fmt, type Dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import { receiptCleared } from "@/lib/clearance";

type Line = { id: keyof Tape["lines"]; proof: string };
type TapeBlock = { title?: keyof Tape["blocks"]; lines: Line[]; strong?: boolean };
type Tape = Dict["home"]["hero"]["tape"];

const tape: TapeBlock[] = [
  {
    title: "sixWeeks",
    lines: [
      { id: "commits", proof: "jarvis-commits" },
      { id: "mods", proof: "jarvis-mods" },
      { id: "judged", proof: "revue-judged" },
      { id: "launch", proof: "exec-storm" },
    ],
  },
  {
    title: "oneFeature",
    lines: [
      { id: "files", proof: "proof-case" },
      { id: "proofs", proof: "proof-case" },
      { id: "leak", proof: "proof-leak" },
    ],
  },
  {
    strong: true,
    lines: [
      { id: "decisions", proof: "proof-case" },
      { id: "read", proof: "proof-case" },
    ],
  },
];

// What the tape says while every measured line is held back: declared, from the CV.
const declaredTape: TapeBlock[] = [
  {
    title: "steel",
    lines: [
      { id: "apps", proof: "arcelor-it" },
      { id: "budget", proof: "arcelor-it" },
      { id: "facilitators", proof: "arcelor-it" },
      { id: "participants", proof: "arcelor-it" },
    ],
  },
  { strong: true, lines: [{ id: "years", proof: "career" }] },
];

/** The tape, minus the lines whose receipt is held back (src/lib/clearance.ts). */
function clearedTape(t: Tape) {
  const blocks = tape
    .map((b) => ({ ...b, lines: b.lines.filter((l) => receiptCleared(l.proof)) }))
    .filter((b) => b.lines.length > 0);
  return blocks.length > 0 ? { blocks, caption: t.agents } : { blocks: declaredTape, caption: t.twenty };
}

export function Hero({ lang, demos }: { lang: Lang; demos: boolean }) {
  const t = dict(lang).home.hero;
  const { blocks, caption } = clearedTape(t.tape);
  const sample = receiptCleared("jarvis-commits")
    ? { id: "jarvis-commits", label: t.sample.commits }
    : { id: "career", label: t.sample.years };
  return (
    <section
      className="wrap grid items-start gap-14 pt-10 pb-24 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-32"
    >
      <div className="lg:col-span-7 lg:pt-4">
        <p className="label rise" style={{ "--i": 0 } as React.CSSProperties}>
          {t.kicker}
        </p>
        <h1
          className="display rise mt-5 text-[clamp(58px,7.6vw,108px)]"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {rich(t.title, { em: "text-ink-2" })}
        </h1>
        <p className="lede rise mt-8 max-w-[42ch]" style={{ "--i": 2 } as React.CSSProperties}>
          {t.lede}
          <span className="mt-3 block text-ink">{t.punch}</span>
        </p>
        <div
          className="rise mt-9 flex flex-wrap items-center gap-3"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          {demos ? (
            <>
              <a href="#demos" className="btn btn-solid">
                {t.walk} <ArrowDown className="arrow" />
              </a>
              <Link href={localize(lang, "/cv")} className="btn">
                {t.cv}
              </Link>
            </>
          ) : (
            <>
              <Link href={localize(lang, "/cv")} className="btn btn-solid">
                {t.cv} <ArrowRight className="arrow" />
              </Link>
              <a href="#contact" className="btn">
                {t.contact}
              </a>
            </>
          )}
        </div>
        <p
          className="rise mt-10 flex max-w-[48ch] flex-wrap items-center gap-x-2 gap-y-2 text-[15px] leading-snug text-muted"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          <span>{t.tryOne}</span>
          <Receipt id={sample.id} lang={lang} label={sample.label} className="!ml-0 !align-baseline" />
        </p>
      </div>

      <div className="flex justify-center lg:col-span-5 lg:justify-end">
        <TapeSlip blocks={blocks} caption={caption} t={t.tape} lang={lang} />
      </div>
    </section>
  );
}

function TapeSlip({ blocks, caption, t, lang }: { blocks: TapeBlock[]; caption: string; t: Tape; lang: Lang }) {
  return (
    <figure className="tape print w-full max-w-[372px]" aria-label={fmt(t.aria, { caption })}>
      <div className="slip-paper torn px-6 pt-6 text-[12.5px] sm:px-7">
        <div className="text-center">
          <div className="text-[13px] font-semibold tracking-[0.22em] uppercase">tisseyre.dev</div>
          <div className="mt-1 text-[11px] tracking-[0.12em] text-[var(--slip-muted)] uppercase">
            {caption}
          </div>
        </div>
        {blocks.map((b, i) => (
          <div key={b.title ?? i}>
            <hr className={`slip-rule ${b.strong ? "!border-solid !border-[var(--slip-ink)]" : ""}`} />
            <Block {...b} t={t} lang={lang} />
          </div>
        ))}
        <hr className="slip-rule" />
        <div className="barcode mt-4" aria-hidden="true" />
        <figcaption className="mt-3 flex justify-between text-[10.5px] tracking-[0.08em] text-[var(--slip-muted)] uppercase">
          <span>{t.hint}</span>
          <span>29·10·26</span>
        </figcaption>
      </div>
    </figure>
  );
}

function Block({ title, lines, strong, t, lang }: TapeBlock & { t: Tape; lang: Lang }) {
  return (
    <div>
      {title && (
        <div className="mb-1.5 text-[10.5px] tracking-[0.12em] text-[var(--slip-muted)] uppercase">
          {t.blocks[title]}
        </div>
      )}
      <ul>
        {lines.map((l) => (
          <li key={l.id}>
            <Receipt id={l.proof} lang={lang} variant="bare">
              <span className={`tape-line ${strong ? "text-[13.5px] font-semibold uppercase tracking-[0.02em]" : ""}`}>
                <span className="lead">{t.lines[l.id].label}</span>
                <span className="val num whitespace-nowrap">{t.lines[l.id].value}</span>
              </span>
            </Receipt>
          </li>
        ))}
      </ul>
    </div>
  );
}
