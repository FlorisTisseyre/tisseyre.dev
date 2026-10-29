import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { SectionHead } from "@/components/SectionHead";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import { receiptCleared } from "@/lib/clearance";

type StepId = keyof ReturnType<typeof dict>["home"]["method"]["steps"];
export type Step = { id: StepId; proofs: string[] };

// Words: home.method.steps.<id> in src/i18n.
const steps: Step[] = [
  { id: "survey", proofs: ["survey-products"] },
  { id: "gap", proofs: ["turns-measured"] },
  { id: "build", proofs: ["cards-not-text"] },
  { id: "prioritise", proofs: ["exec-storm"] },
  { id: "proofs", proofs: ["proof-case", "proof-leak"] },
  { id: "review", proofs: ["revue-calibration", "sota-verified"] },
];

/** Steps whose every receipt is cleared for this build: a step's text is made of its claims. */
export const methodSteps = () => steps.filter((s) => s.proofs.every(receiptCleared));

export function Method({ lang, n, steps, caseHref }: { lang: Lang; n: string; steps: Step[]; caseHref?: string }) {
  const t = dict(lang).home.method;
  return (
    <section id="method" className="wrap scroll-mt-20 pb-28">
      <SectionHead n={n} label={t.label} title={rich(t.title)} aside={t.aside} />
      <ol className="mt-14 grid gap-x-10 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.id} className="reveal relative border-t border-rule pt-6 pb-12">
            <div className="flex items-baseline justify-between">
              <span className="num font-serif text-[64px] leading-none tracking-[-0.04em] text-ink italic">
                {i + 1}
              </span>
              {i < 2 && (
                <span aria-hidden="true" className="label hidden text-faint lg:inline">
                  {t.then}
                </span>
              )}
            </div>
            <h3 className="mt-4 font-serif text-[25px] leading-[1.12] tracking-[-0.02em] text-balance">
              {t.steps[s.id].title}
            </h3>
            <p className="mt-3 text-[16.5px] leading-relaxed text-muted text-pretty">{t.steps[s.id].body}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.proofs.map((p) => (
                <Receipt key={p} id={p} lang={lang} className="!ml-0" />
              ))}
            </div>
          </li>
        ))}
      </ol>
      <p className="reveal max-w-[60ch] font-serif text-[23px] leading-snug text-ink text-balance md:text-[26px]">
        {t.closing}
      </p>
      {caseHref && (
        <p className="mt-8">
          <Link href={localize(lang, caseHref)} className="label link !text-[12.5px] !text-ink">
            {t.more}
          </Link>
        </p>
      )}
    </section>
  );
}
