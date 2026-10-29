// Shape of a receipt. Each one lives in src/content/receipts/<topic>/: facts.ts (what does not change with the
// language), fr.ts (the texts, source) and en.ts (the texts, translated). src/lib/proofs.ts puts them together.

export type Strength = "measured" | "artifact" | "declared";

/** Who can see the evidence, for the usual cases (texts in src/i18n: receipt.access). Anything else: ProofText.access. */
export type AccessKind = "private-repo" | "public" | "site-repo";

/** The language-neutral part of a receipt. */
export type ProofFacts = {
  /** When it was checked: ISO date (2026-10-29) or a month (2026-10). */
  checked: string;
  strength: Strength;
  /** Public evidence, when there is one (a site path is localized). */
  href?: string;
  /** Who can see the evidence, as a kind. Defaults to "On request". */
  access?: AccessKind;
};

/** The words of a receipt, in one language. */
export type ProofText = {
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
  /** Who can see the evidence, when no AccessKind says it. */
  access?: string;
};

/** A one-off receipt written in an MDX page: facts and words together, in the page's language. */
export type Proof = Omit<ProofFacts, "access"> & ProofText;

/** A receipt as the slip shows it: one language, every text resolved. */
export type ResolvedProof = Omit<ProofText, "access"> & {
  id: string;
  number: string;
  checked: string;
  checkedLabel: string;
  strength: Strength;
  href?: string;
  access?: string;
  /** Set when the text is the other language's (not translated yet). */
  fallback?: boolean;
};
