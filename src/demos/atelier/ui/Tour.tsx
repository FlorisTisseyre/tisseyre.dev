"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { button } from "./common";
import { useAtelier } from "./store";

/**
 * The intro. Its words (ui/strings.ts `steps`, `realUse`) are the only place that speaks of the real atelier.
 * `realUse` quotes the novelist's own usage: it needs her consent before publication (see the report).
 */
type Step = { target?: string[]; place?: "left" | "right" | "below" | "above" };
const STEPS: Step[] = [
  {},
  { target: ["conversation", "chat-button"], place: "left" },
  { target: ["history-tab"], place: "below" },
  { target: ["proposals", "proposals-badge", "chat-button"], place: "left" },
];
const KEY = "atl-tour-seen";

function visible(names: string[] | undefined): HTMLElement | null {
  for (const n of names ?? []) {
    for (const el of document.querySelectorAll<HTMLElement>(`[data-tour="${n}"]`)) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight) return el;
    }
  }
  return null;
}

export function useTour() {
  const [step, setStep] = useState<number | null>(null);
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1" || new URLSearchParams(location.search).get("tour") === "0";
    } catch {
      /* storage unavailable: show the intro */
    }
    if (!seen) {
      const t = setTimeout(() => setStep(0), 500);
      return () => clearTimeout(t);
    }
  }, []);
  const close = useCallback(() => {
    setStep(null);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* the intro will show again next time */
    }
  }, []);
  return { step, setStep, close, start: () => setStep(0) };
}

export function Tour({ step, setStep, close, onReview }: { step: number; setStep: (n: number) => void; close: () => void; onReview: () => void }) {
  const s = useAtelier();
  const { t } = s;
  const def = STEPS[step];
  const words = t.steps[step];
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [size, setSize] = useState({ w: 1200, h: 800 });

  useLayoutEffect(() => {
    const measure = () => {
      setSize({ w: window.innerWidth, h: window.innerHeight });
      const el = visible(def.target);
      setRect(el ? el.getBoundingClientRect() : null);
    };
    measure();
    const frame = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [def, s.section, s.historyLoaded]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight" || e.key === "Enter") {
        if (step < STEPS.length - 1) setStep(step + 1);
        else close();
      }
      if (e.key === "ArrowLeft" && step > 0) setStep(step - 1);
      e.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [step, setStep, close]);

  const pad = 6;
  const card = { w: Math.min(360, size.w - 32), h: 230 };
  let pos: { top: number; left: number };
  if (!rect) pos = { top: Math.max(16, size.h / 2 - 170), left: size.w / 2 - card.w / 2 };
  else {
    const place = size.w < 700 ? (rect.top > size.h / 2 ? "above" : "below") : def.place;
    pos =
      place === "left"
        ? { top: rect.top + 24, left: rect.left - card.w - 18 }
        : place === "right"
          ? { top: rect.top + 24, left: rect.right + 18 }
          : place === "above"
            ? { top: rect.top - card.h - 18, left: rect.left + rect.width / 2 - card.w / 2 }
            : { top: rect.bottom + 16, left: rect.left + rect.width / 2 - card.w / 2 };
    if (pos.left < 16) pos.left = Math.min(size.w - card.w - 16, rect.right + 18) < 16 ? 16 : Math.max(16, Math.min(size.w - card.w - 16, pos.left));
  }
  pos.left = Math.max(16, Math.min(size.w - card.w - 16, pos.left));
  pos.top = Math.max(16, Math.min(size.h - card.h - 16, pos.top));
  const last = step === STEPS.length - 1;

  return (
    <>
      <div className="tour-veil" onClick={close} aria-hidden />
      {rect ? (
        <div className="tour-hole" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + 2 * pad, height: rect.height + 2 * pad }} />
      ) : (
        <div className="tour-hole" style={{ top: size.h / 2, left: size.w / 2, width: 0, height: 0, boxShadow: "0 0 0 9999px var(--shade)" }} />
      )}
      <section role="dialog" aria-modal="true" aria-labelledby="atl-tour-title" className="tour-card rise rounded-xl border border-(--line) bg-(--surface) p-5 shadow-2xl" style={{ top: pos.top, left: pos.left }} key={step}>
        <p className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.12em] text-(--accent)">
          <span>{step === 0 ? t.tourName : t.tourStep(step, STEPS.length - 1)}</span>
          <button type="button" onClick={close} className="normal-case tracking-normal text-(--faint) hover:text-(--ink)">
            {t.skip}
          </button>
        </p>
        <h2 id="atl-tour-title" className="font-book text-[21px] leading-snug">
          {words.title}
        </h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-(--muted)">{words.body(t.realUse)}</p>
        <div className="mt-4 flex items-center gap-2">
          {step === 0 ? (
            <>
              <button className={button.primary} onClick={() => setStep(1)} autoFocus>
                {t.showAround}
              </button>
              <button className={button.ghost} onClick={close}>
                {t.justRead}
              </button>
            </>
          ) : (
            <>
              <button className={button.ghost} onClick={() => setStep(step - 1)}>
                {t.back}
              </button>
              {last ? (
                <>
                  <button
                    className={button.primary}
                    onClick={() => {
                      close();
                      onReview();
                    }}
                    autoFocus
                    disabled={!s.pending.length}
                  >
                    {t.reviewChanges}
                  </button>
                  <button className={button.ghost} onClick={close}>
                    {t.done}
                  </button>
                </>
              ) : (
                <button className={button.primary} onClick={() => setStep(step + 1)} autoFocus>
                  {t.next}
                </button>
              )}
            </>
          )}
          <span className="ml-auto flex gap-1" aria-hidden>
            {STEPS.map((_, i) => (
              <span key={i} className={`size-1.5 rounded-full ${i === step ? "bg-(--accent)" : "bg-(--line)"}`} />
            ))}
          </span>
        </div>
      </section>
    </>
  );
}
