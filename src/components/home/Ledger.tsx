import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { SectionHead } from "@/components/SectionHead";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import { receiptCleared } from "@/lib/clearance";

type EntryId = keyof ReturnType<typeof dict>["home"]["ledger"]["entries"];
export type Entry = { id: EntryId; proof: string };

// Words (figure, unit, text): home.ledger.entries.<id> in src/i18n.
const entries: Entry[] = [
  { id: "commits", proof: "jarvis-commits" },
  { id: "judged", proof: "revue-judged" },
  { id: "proofs", proof: "proof-case" },
  { id: "calibration", proof: "revue-calibration" },
  { id: "cost", proof: "revue-cost" },
  { id: "launch", proof: "exec-storm" },
  { id: "tokens", proof: "tokens-gradle" },
  { id: "checks", proof: "ktlo-checks" },
];

export const ledgerEntries = () => entries.filter((e) => receiptCleared(e.proof));

export function Ledger({ lang, n, entries, caseHref }: { lang: Lang; n: string; entries: Entry[]; caseHref?: string }) {
  const t = dict(lang).home.ledger;
  return (
    <section id="proof" className="scroll-mt-20 bg-paper-2 py-24 md:py-28">
      <div className="wrap">
        <SectionHead n={n} label={t.label} title={rich(t.title)} aside={t.aside} />
        <ul className="mt-14 grid grid-cols-2 border-l border-rule lg:grid-cols-4">
          {entries.map((e) => {
            const w = t.entries[e.id];
            return (
              <li
                key={e.id}
                className="reveal flex flex-col justify-between gap-5 border-r border-b border-rule p-4 sm:p-6 [&:nth-child(-n+2)]:border-t lg:[&:nth-child(-n+4)]:border-t"
              >
                <div>
                  <div className="num font-serif text-[40px] leading-none tracking-[-0.035em] whitespace-nowrap text-ink sm:text-[52px] xl:text-[60px]">
                    {w.figure}
                    {w.unit && <span className="ml-1 text-[0.45em] tracking-normal text-muted">{w.unit}</span>}
                  </div>
                  <p className="mt-3 text-[15px] leading-snug text-ink-2 text-pretty sm:mt-4 sm:text-[16px]">{w.text}</p>
                </div>
                <div>
                  <Receipt id={e.proof} lang={lang} className="!ml-0" />
                </div>
              </li>
            );
          })}
        </ul>
        {caseHref && (
          <p className="mt-8">
            <Link href={localize(lang, caseHref)} className="label link !text-[12.5px] !text-ink">
              {t.more}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
