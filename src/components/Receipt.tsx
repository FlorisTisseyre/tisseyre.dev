import type { ReactNode } from "react";
import type { Lang } from "@/i18n/config";
import { dict } from "@/i18n";
import { formatShortDate, localize } from "@/i18n/config";
import { receiptCleared } from "@/lib/clearance";
import type { Proof, ResolvedProof } from "@/lib/proof-format";
import { getProof } from "@/lib/proofs";
import { ReceiptTrigger, type ReceiptVariant } from "./ReceiptTrigger";

type ReceiptProps = {
  /** Key in src/content/receipts/<topic>/facts.ts. An unknown id fails the build. */
  id?: string;
  /** Language of the page: the receipt's texts come in it (or in the other one, marked, until translated). */
  lang: Lang;
  /** Text on the chip (defaults to the proof's chip label). */
  label?: string;
  /** "chip" (default without children), "inline" (default with children: the claim itself is the trigger), "bare". */
  variant?: ReceiptVariant;
  children?: ReactNode;
  className?: string;
} & Partial<Proof>;

/**
 * A claim's receipt.
 *
 *   <Receipt id="jarvis-commits" />                       chip after a claim
 *   <Receipt id="jarvis-commits">801 commits</Receipt>    the claim opens its receipt
 *   <Receipt claim="…" source="…" checked="2026-10-29" strength="measured" chip="git log" />
 *                                                          one-off receipt, for MDX (written in the page's language)
 * In MDX the page's language is bound (src/components/EntryPage.tsx); in TSX pass `lang`.
 */
export function Receipt({ id, lang, label, variant, children, className, ...override }: ReceiptProps) {
  const base = id ? getProof(id, lang) : null;
  if (id && !base) throw new Error(`Unknown receipt id "${id}" (src/content/receipts/*/facts.ts)`);
  // A claim whose receipt is held back must not ship without it: gate the section that shows it.
  if (!receiptCleared(id)) throw new Error(`Receipt "${id}" is not cleared for this build (src/lib/clearance.ts)`);
  if (!base && !(override.claim && override.source && override.checked && override.strength)) {
    throw new Error("A one-off <Receipt> needs claim, source, checked and strength");
  }
  const t = dict(lang).receipt;
  const checked = override.checked ?? base?.checked ?? "";
  const proof: ResolvedProof = {
    ...(base ?? {}),
    ...(override as Proof),
    chip: override.chip ?? base?.chip ?? t.chip,
    id: id ?? `adhoc-${slugify(override.claim ?? "")}`,
    number: base?.number ?? "—",
    checked,
    checkedLabel: formatShortDate(checked, lang),
    strength: override.strength ?? base!.strength,
    href: override.href ? localize(lang, override.href) : base?.href,
    access: override.access ?? base?.access ?? t.onRequest,
  };
  return (
    <ReceiptTrigger proof={proof} variant={variant ?? (children ? "inline" : "chip")} label={label} className={className}>
      {children}
    </ReceiptTrigger>
  );
}

/** <Receipt> with the page's language bound, for MDX and for components that pass it down once. */
export const receiptIn = (lang: Lang) =>
  function LocalReceipt(props: Omit<ReceiptProps, "lang">) {
    return <Receipt {...props} lang={lang} />;
  };

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 32);
}
