"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { fmt } from "@/i18n/fmt";
import type { ResolvedProof, Strength } from "@/lib/proof-format";
import { ReceiptGlyph } from "./icons";

/** The slip's words in the page's language, set once by the root layout (src/views/root.tsx). */
export type ReceiptLabels = {
  number: string;
  title: string;
  source: string;
  method: string;
  ref: string;
  checked: string;
  evidence: string;
  open: string;
  close: string;
  chipLabel: string;
  openHint: string;
  dialog: string;
  fallback: string;
  strength: Record<Strength, string>;
  strengthNote: Record<Strength, string>;
};

const Labels = createContext<ReceiptLabels | null>(null);

export function ReceiptLabelsProvider({ labels, children }: { labels: ReceiptLabels; children: ReactNode }) {
  return <Labels.Provider value={labels}>{children}</Labels.Provider>;
}

function useLabels() {
  const labels = useContext(Labels);
  if (!labels) throw new Error("A receipt renders outside ReceiptLabelsProvider (src/views/root.tsx)");
  return labels;
}

export type ReceiptVariant = "chip" | "inline" | "bare";

type Props = {
  proof: ResolvedProof;
  variant: ReceiptVariant;
  label?: string;
  children?: ReactNode;
  className?: string;
};

const SLIP_WIDTH = 352;
const noop = () => () => {};
const isClient = () => true;
const isServer = () => false;
const GAP = 10;

/**
 * The clickable mark and its slip. The slip is a native popover
 * (light dismiss, Escape, top layer) portalled to <body> so it never
 * inherits the typography of the claim it sits in.
 */
export function ReceiptTrigger({ proof, variant, label, children, className }: Props) {
  const t = useLabels();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const slipId = `receipt-${proof.id}-${uid}`;
  const trigger = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);
  const slip = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(noop, isClient, isServer);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = slip.current;
    if (!mounted || !el) return;

    const place = () => {
      const btn = trigger.current;
      if (!btn) return;
      if (window.innerWidth < 600) {
        el.style.top = "";
        el.style.left = "";
        return;
      }
      // an inline claim can wrap: anchor the slip on its last line, where the mark is
      const rects = btn.getClientRects();
      const r = rects.length ? rects[rects.length - 1] : btn.getBoundingClientRect();
      const w = el.offsetWidth || SLIP_WIDTH;
      const h = el.offsetHeight;
      const left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12);
      let top = r.bottom + GAP;
      if (h && top + h > window.innerHeight - 12 && r.top - h - GAP > 12) top = r.top - h - GAP;
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
    };

    const onBefore = (e: Event) => {
      if ((e as Event & { newState: string }).newState === "open") place();
    };
    const onToggle = (e: Event) => {
      const isOpen = (e as Event & { newState: string }).newState === "open";
      setOpen(isOpen);
      if (isOpen) place();
    };
    const onMove = () => {
      if (el.matches(":popover-open")) place();
    };

    el.addEventListener("beforetoggle", onBefore);
    el.addEventListener("toggle", onToggle);
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      el.removeEventListener("beforetoggle", onBefore);
      el.removeEventListener("toggle", onToggle);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    };
  }, [mounted]);

  const common = {
    ref: trigger as React.RefObject<HTMLButtonElement | null>,
    type: "button" as const,
    popoverTarget: slipId,
    "aria-expanded": open,
    "aria-haspopup": "dialog" as const,
  };

  let button: ReactNode;
  if (variant === "chip") {
    button = (
      <button {...common} className={`rc-chip ${className ?? ""}`} aria-label={fmt(t.chipLabel, { claim: proof.claim })}>
        <ReceiptGlyph />
        {label ?? proof.chip}
      </button>
    );
  } else if (variant === "inline") {
    // A <button> is always inline-block, so a long claim would wrap as one box and leave its
    // trailing punctuation alone on the next line. A span flows with the text; it opens the
    // same popover by script (the light dismiss has already closed it when the claim is clicked again).
    const toggle = () => {
      const el = slip.current;
      if (!el) return;
      if (wasOpen.current) el.hidePopover();
      else el.showPopover();
    };
    button = (
      <span
        ref={trigger}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={slipId}
        className={`rc-inline ${className ?? ""}`}
        onPointerDown={() => {
          wasOpen.current = !!slip.current?.matches(":popover-open");
        }}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          wasOpen.current = !!slip.current?.matches(":popover-open");
          toggle();
        }}
      >
        {children}
        <span className="rc-mark" aria-hidden="true">{"\u00a0"}</span>
        <span className="sr-only"> {t.openHint}</span>
      </span>
    );
  } else {
    button = (
      <button {...common} className={`rc-bare ${className ?? ""}`}>
        {children}
      </button>
    );
  }

  return (
    <>
      {button}
      {mounted &&
        createPortal(
          <div
            id={slipId}
            ref={slip}
            popover="auto"
            role="dialog"
            aria-label={fmt(t.dialog, { n: proof.number })}
            className="rc-slip"
          >
            <Slip proof={proof} slipId={slipId} t={t} />
          </div>,
          document.body,
        )}
    </>
  );
}

function Slip({ proof, slipId, t }: { proof: ResolvedProof; slipId: string; t: ReceiptLabels }) {
  return (
    <div className="slip-paper torn relative px-[18px] pt-4">
      <div className="flex items-baseline justify-between gap-4 pr-7 text-[11px] tracking-[0.12em] uppercase">
        <span className="font-semibold">tisseyre.dev</span>
        <span className="text-[var(--slip-muted)]">{fmt(t.number, { n: proof.number })}</span>
      </div>
      <div className="mt-0.5 text-[11px] tracking-[0.12em] text-[var(--slip-muted)] uppercase">
        {t.title}
      </div>
      <hr className="slip-rule" />
      <p className="font-serif text-[16px] leading-[1.42] text-pretty">{proof.claim}</p>
      {proof.fallback && <p className="mt-1.5 text-[10.5px] leading-snug text-[var(--slip-muted)]">{t.fallback}</p>}
      <hr className="slip-rule" />
      <dl className="grid grid-cols-[68px_1fr] gap-x-3 gap-y-1.5">
        <Row k={t.source} v={proof.source} />
        {proof.method && <Row k={t.method} v={proof.method} />}
        {proof.ref && <Row k={t.ref} v={proof.ref} />}
        <Row k={t.checked} v={proof.checkedLabel} />
        <Row
          k={t.evidence}
          v={
            proof.href ? (
              <a href={proof.href} className="underline underline-offset-2">
                {t.open}
              </a>
            ) : (
              proof.access
            )
          }
        />
      </dl>
      <hr className="slip-rule" />
      <div className="flex items-center justify-between gap-4">
        <span className="stamp" data-strength={proof.strength}>
          {t.strength[proof.strength]}
        </span>
        <span className="max-w-[62%] text-right text-[10.5px] leading-snug text-[var(--slip-muted)]">
          {t.strengthNote[proof.strength]}
        </span>
      </div>
      <button
        type="button"
        popoverTarget={slipId}
        popoverTargetAction="hide"
        aria-label={t.close}
        className="absolute top-2 right-2 grid size-8 place-items-center rounded-full text-[18px] leading-none text-[var(--slip-muted)] hover:text-[var(--slip-ink)]"
      >
        ×
      </button>
    </div>
  );
}

function Row({ k, v }: { k: string; v: ReactNode }) {
  return (
    <>
      <dt className="text-[10.5px] tracking-[0.1em] text-[var(--slip-muted)] uppercase">{k}</dt>
      <dd className="break-words">{v}</dd>
    </>
  );
}
