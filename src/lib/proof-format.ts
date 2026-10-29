export type Strength = "measured" | "artifact" | "declared";

export type Proof = {
  /** What the receipt backs, in one or two sentences. */
  claim: string;
  /** Short label shown on the chip. */
  chip: string;
  /** Where the fact comes from. */
  source: string;
  /** How it was obtained, when that matters. */
  method?: string;
  /** Commits or files, for the record. */
  ref?: string;
  /** When it was checked: ISO date (2026-10-29) or a month (2026-10). */
  checked: string;
  strength: Strength;
  /** Public evidence, when there is one. */
  href?: string;
  /** Who can see the evidence. Defaults to "On request". */
  access?: string;
};

export type ResolvedProof = Proof & { id: string; number: string };

export const strengthNote: Record<Strength, string> = {
  measured: "A number you can recount or replay.",
  artifact: "A file, commit or capture you can open.",
  declared: "My word, from the CV. References on request.",
};

export function formatChecked(checked: string) {
  const [y, m, d] = checked.split("-").map(Number);
  const month = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1)).toLocaleString("en-GB", {
    month: "short",
    timeZone: "UTC",
  });
  return d ? `${d} ${month} ${y}` : `${month} ${y}`;
}
