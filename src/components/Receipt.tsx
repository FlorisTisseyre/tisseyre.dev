import type { ReactNode } from "react";
import type { Proof, ResolvedProof } from "@/lib/proof-format";
import { receiptCleared } from "@/lib/clearance";
import { getProof } from "@/lib/proofs";
import { ReceiptTrigger, type ReceiptVariant } from "./ReceiptTrigger";

type ReceiptProps = {
  /** Key in src/lib/proofs.ts. An unknown id fails the build. */
  id?: string;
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
 *                                                          one-off receipt, for MDX
 */
export function Receipt({ id, label, variant, children, className, ...override }: ReceiptProps) {
  const base = id ? getProof(id) : null;
  if (id && !base) throw new Error(`Unknown receipt id "${id}" (src/lib/proofs.ts)`);
  // A claim whose receipt is held back must not ship without it: gate the section that shows it.
  if (!receiptCleared(id)) throw new Error(`Receipt "${id}" is not cleared for this build (src/lib/clearance.ts)`);
  if (!base && !(override.claim && override.source && override.checked && override.strength)) {
    throw new Error("A one-off <Receipt> needs claim, source, checked and strength");
  }
  const proof: ResolvedProof = {
    ...(base ?? {}),
    ...(override as Proof),
    chip: override.chip ?? base?.chip ?? "receipt",
    id: id ?? `adhoc-${slugify(override.claim ?? "")}`,
    number: base?.number ?? "—",
  };
  return (
    <ReceiptTrigger
      proof={proof}
      variant={variant ?? (children ? "inline" : "chip")}
      label={label}
      className={className}
    >
      {children}
    </ReceiptTrigger>
  );
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 32);
}
