"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import { revealInScrollArea } from "./scroll";

export type TourStep = {
  /** `data-tour` of the element to point at; several = the first one present. */
  targets: string[];
  title: string;
  body: string;
  /** Where the card goes: beside the target when there is room (default), or forced above it. */
  placement?: "auto" | "above";
};

type Rect = { top: number; left: number; width: number; height: number };

const PAD = 8;

/** A light guided overlay: a spotlight on one element of the demo and a card next to it. Nothing is blocked. */
export function Tour({ root, step, index, count, onNext, onBack, onClose }: { root: RefObject<HTMLDivElement | null>; step: TourStep; index: number; count: number; onNext: () => void; onBack: () => void; onClose: () => void }) {
  const [rect, setRect] = useState<Rect | null>(null);
  const [box, setBox] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const card = useRef<HTMLDivElement>(null);
  const [cardH, setCardH] = useState(180);
  const [hoodLeft, setHoodLeft] = useState<number | null>(null);

  // Scroll the target into view, then follow it while the demo animates (tutor reply, grader verdict…).
  useEffect(() => {
    const r = root.current;
    const find = () => {
      for (const name of step.targets) {
        const el = r?.querySelector<HTMLElement>(`[data-tour="${name}"]`);
        if (el && el.getClientRects().length) return el;
      }
      return null;
    };
    const measure = () => {
      if (!r) return;
      const rr = r.getBoundingClientRect();
      setBox({ w: rr.width, h: rr.height });
      const hood = r.querySelector<HTMLElement>('[data-tour="inspector"]')?.getBoundingClientRect();
      setHoodLeft(hood && hood.width ? hood.left - rr.left : null);
      const el = find();
      if (!el) {
        setRect(null);
        return;
      }
      const e = el.getBoundingClientRect();
      // Never over the demo's own header: the target may be scrolled half under it.
      const head = r.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const top = Math.max(e.top - rr.top - PAD, head);
      const bottom = Math.min(e.bottom - rr.top + PAD, rr.height);
      setRect({ top, left: Math.max(e.left - rr.left - PAD, 0), width: Math.min(e.width + 2 * PAD, rr.width), height: Math.max(bottom - top, 0) });
    };
    const ids = [0, 120, 450, 900, 1500, 2300, 3200].map((ms) =>
      window.setTimeout(() => {
        const el = ms === 450 ? find() : null;
        if (el) revealInScrollArea(el);
        measure();
      }, ms),
    );
    r?.addEventListener("scroll", measure, true);
    window.addEventListener("resize", measure);
    return () => {
      ids.forEach((id) => window.clearTimeout(id));
      r?.removeEventListener("scroll", measure, true);
      window.removeEventListener("resize", measure);
    };
  }, [root, step]);

  useLayoutEffect(() => {
    if (card.current) setCardH(card.current.offsetHeight);
  }, [step, box.w]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack, onClose, onNext]);

  const width = Math.min(360, Math.max(box.w - 32, 200));
  let cardTop = box.h - cardH - 16;
  let cardLeft = (box.w - width) / 2;
  const right = rect ? rect.left + rect.width + 16 : 0;
  const leftRoom = rect ? rect.left - 16 - width : 0;
  // Beside the target, so the card never hides what it points at — but never over the "under the hood" panel.
  const limit = Math.min(box.w, hoodLeft ?? box.w) - 12;
  if (rect && step.placement !== "above" && box.w >= 900 && (right + width < limit || leftRoom > 12)) {
    cardLeft = right + width < limit ? right : leftRoom;
    cardTop = Math.min(Math.max(rect.top + 8, 60), box.h - cardH - 16);
  } else if (rect) {
    const below = rect.top + rect.height + 12;
    const above = rect.top - cardH - 12;
    const tall = rect.height > box.h * 0.55;
    if (!tall && below + cardH < box.h - 8) cardTop = below;
    else if (!tall && above > 8) cardTop = above;
    else cardTop = box.h - cardH - 16;
    const centre = rect.left + rect.width / 2 - width / 2;
    cardLeft = Math.min(Math.max(centre, 16), box.w - width - 16);
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-50" aria-live="polite">
      {rect ? (
        <div className="tp-spot absolute rounded-[16px] border-2 border-[#ffd166]" style={{ ...rect, boxShadow: "0 0 0 9999px rgba(26,26,31,0.45)" }} />
      ) : (
        <div className="absolute inset-0 bg-[#1a1a1f]/45" />
      )}
      <div
        ref={card}
        role="dialog"
        aria-label={step.title}
        className="tp-spot tp-rise pointer-events-auto absolute flex flex-col gap-2 rounded-[16px] border-2 border-[#1a1a1f] bg-white p-4 shadow-[4px_4px_0_#1a1a1f]"
        style={{ top: Math.max(cardTop, 8), left: cardLeft, width }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold tracking-wide text-[#5c5a66] uppercase">
            {t("Visite", "Tour")} · {index}/{count}
          </span>
          <button type="button" onClick={onClose} className="text-xs font-bold text-[#5c5a66] underline">
            {t("Passer", "Skip")}
          </button>
        </div>
        <h2 className="font-display text-lg leading-tight">{step.title}</h2>
        <p className="text-sm leading-relaxed font-bold">{step.body}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <button type="button" onClick={onBack} disabled={index <= 1} className="text-sm font-extrabold text-[#5c5a66] disabled:opacity-0">
            ← {t("Retour", "Back")}
          </button>
          <button type="button" onClick={onNext} className="control font-display inline-flex h-10 items-center bg-[#6b4eff] px-4 text-white pressable" data-tour-next>
            {index === count ? t("Terminer", "Done") : t("Suivant →", "Next →")}
          </button>
        </div>
      </div>
    </div>
  );
}
