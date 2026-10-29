"use client";
/* eslint-disable react/no-unescaped-entities -- tanpi's French UI text, ported as is (tanpi turns this rule off). */
/* Ported from tanpi (src/components/exercises/forms.tsx), read-only copy for the showroom demo. */

import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Chip } from "@/app/demos/tanpi/_tanpi/components/ui/Chip";
import { Inline } from "@/app/demos/tanpi/_tanpi/components/ui/RichText";
import { ArrowDownIcon, ArrowUpIcon, CheckIcon, ClockIcon, CloseIcon, GripIcon } from "@/app/demos/tanpi/_tanpi/components/ui/icons";
import { blockColor } from "@/app/demos/tanpi/_tanpi/components/exercises/figures/Scratch";
import { parseNumber } from "@/app/demos/tanpi/_tanpi/lib/exercises/check";
import type { FigureSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import type {
  Answer,
  FigureExercise,
  FillBlanksExercise,
  FindErrorExercise,
  MatchExercise,
  MentalExercise,
  NumericExercise,
  OpenExercise,
  OrderExercise,
  QcmExercise,
  ScratchExercise,
  TrueFalseExercise,
} from "@/app/demos/tanpi/_tanpi/lib/exercises/types";
import { TriangleFigure } from "./figures";
import { PaveInput } from "./Pave";
import { Option, optionState } from "./Option";
import { Statement } from "./Statement";

/** Props communes : la forme est contrôlée par le cadre (ExerciseFrame). */
export type FormProps<E, A extends Answer> = {
  /** La figure vient des métadonnées : toutes les formes peuvent montrer quelque chose. */
  exercise: E & { figure?: FigureSpec };
  value: A;
  onChange: (value: A) => void;
  /** Après validation : la forme se fige et révèle la bonne réponse. */
  revealed: boolean;
  details?: Record<string, boolean>;
};

const textareaClass =
  "control min-h-32 w-full resize-y bg-white p-4 text-base font-semibold leading-relaxed outline-none focus:bg-[#e9e4ff] disabled:opacity-70";

/**
 * Zone de dépôt sous un point, par rectangle plutôt que par `elementFromPoint` : sur une pile arrondie
 * (`rounded-full`), Chrome exclut les coins de son hit-test (la courbe y laisse passer le clic vers
 * l'élément du dessous), donc seul le texte du milieu acceptait le dépôt. Le rectangle visible entier
 * compte, coins compris.
 */
function elementAtPoint(selector: string, x: number, y: number): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    const r = el.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return el;
  }
  return null;
}

export function QcmForm({ exercise, value, onChange, revealed }: FormProps<QcmExercise, Extract<Answer, { kind: "qcm" }>>) {
  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <div className="flex flex-col gap-2.5">
        {exercise.choices.map((c) => (
          <Option
            key={c.id}
            disabled={revealed}
            state={optionState({ selected: value.choiceId === c.id, revealed, isAnswer: c.id === exercise.answerId })}
            onClick={() => onChange({ kind: "qcm", choiceId: c.id })}
            aria-pressed={value.choiceId === c.id}
          >
            <Inline text={c.label} />
          </Option>
        ))}
      </div>
    </div>
  );
}

export function NumericForm({ exercise, value, onChange, revealed }: FormProps<NumericExercise, Extract<Answer, { kind: "numeric" }>>) {
  const [raw, setRaw] = useState(value.value === null ? "" : String(value.value).replace(".", ","));
  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <PaveInput
        label={`${t("Ta réponse", "Your answer")}${exercise.unit ? `, ${t("en", "in")} ${exercise.unit}` : ""}`}
        unit={exercise.unit}
        value={raw}
        disabled={revealed}
        onChange={(next) => {
          setRaw(next);
          onChange({ kind: "numeric", value: parseNumber(next) });
        }}
      />
      {revealed ? (
        <p className="text-sm font-bold text-[#5c5a66]">
          {t("Réponse attendue :", "Expected answer:")} {t(String(exercise.answer).replace(".", ","), String(exercise.answer))}
          {exercise.unit ? ` ${exercise.unit}` : ""}
        </p>
      ) : null}
    </div>
  );
}

export function TrueFalseForm({ exercise, value, onChange, revealed }: FormProps<TrueFalseExercise, Extract<Answer, { kind: "true-false" }>>) {
  const set = (v: boolean) => onChange({ ...value, value: v });
  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <div className="card bg-[#f3efe6] p-4 text-lg font-extrabold">{t("« ", "“")}<Inline text={exercise.claim} />{t(" »", "”")}</div>
      <div className="grid grid-cols-2 gap-3">
        <Option disabled={revealed} state={optionState({ selected: value.value === true, revealed, isAnswer: exercise.answer })} onClick={() => set(true)} className="justify-center">
          {t("Vrai", "True")}
        </Option>
        <Option disabled={revealed} state={optionState({ selected: value.value === false, revealed, isAnswer: !exercise.answer })} onClick={() => set(false)} className="justify-center">
          {t("Faux", "False")}
        </Option>
      </div>
      {exercise.askJustification ? (
        <label className="flex flex-col gap-2">
          <span className="text-sm font-extrabold">{t("Justifie ta réponse, en une ou deux phrases", "Justify your answer in one or two sentences")}</span>
          <textarea data-justification className={textareaClass} disabled={revealed} value={value.justification} onChange={(e) => onChange({ ...value, justification: e.target.value })} />
        </label>
      ) : null}
    </div>
  );
}

export function MatchForm({ exercise, value, onChange, revealed, details }: FormProps<MatchExercise, Extract<Answer, { kind: "match" }>>) {
  const [activeLeft, setActiveLeft] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ leftId: string; x: number; y: number; moved: boolean } | null>(null);
  const [anchors, setAnchors] = useState<Record<string, { x: number; y: number }>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef(new Map<string, HTMLButtonElement>());
  const rightRefs = useRef(new Map<string, HTMLButtonElement>());
  // Plusieurs éléments de gauche peuvent viser le même élément de droite (« positif », « négatif ») :
  // alors un élément de droite reste disponible après un premier trait.
  const shared = new Set(Object.values(exercise.pairs)).size < exercise.left.length;
  const usedRight = new Set(shared ? [] : Object.values(value.pairs));

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const next: Record<string, { x: number; y: number }> = {};
      for (const [id, node] of leftRefs.current) {
        const r = node.getBoundingClientRect();
        next[`L:${id}`] = { x: r.right - box.left, y: r.top + r.height / 2 - box.top };
      }
      for (const [id, node] of rightRefs.current) {
        const r = node.getBoundingClientRect();
        next[`R:${id}`] = { x: r.left - box.left, y: r.top + r.height / 2 - box.top };
      }
      setAnchors(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [exercise, revealed]);

  const pair = (leftId: string, rightId: string) => {
    const pairs = { ...value.pairs };
    if (!shared) for (const [l, r] of Object.entries(pairs)) if (r === rightId) delete pairs[l];
    pairs[leftId] = rightId;
    onChange({ kind: "match", pairs });
    setActiveLeft(null);
  };
  const unpair = (leftId: string) => {
    const pairs = { ...value.pairs };
    delete pairs[leftId];
    onChange({ kind: "match", pairs });
  };

  const onPointerDown = (leftId: string) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const box = containerRef.current!.getBoundingClientRect();
    setDrag({ leftId, x: e.clientX - box.left, y: e.clientY - box.top, moved: false });
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const box = containerRef.current!.getBoundingClientRect();
    setDrag({ ...drag, x: e.clientX - box.left, y: e.clientY - box.top, moved: true });
  };
  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const target = elementAtPoint("[data-right-id]", e.clientX, e.clientY);
    if (drag.moved && target) pair(drag.leftId, target.dataset.rightId!);
    else if (!drag.moved) {
      if (value.pairs[drag.leftId]) unpair(drag.leftId);
      setActiveLeft(activeLeft === drag.leftId ? null : drag.leftId);
    }
    setDrag(null);
  };

  const lines = Object.entries(value.pairs)
    .map(([l, r]) => {
      const a = anchors[`L:${l}`];
      const b = anchors[`R:${r}`];
      if (!a || !b) return null;
      const ok = details?.[l];
      const color = revealed ? (ok ? "#22c55e" : "#1a1a1f") : "#6b4eff";
      return <line key={l} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth="4" strokeLinecap="round" />;
    })
    .filter(Boolean);
  const expected = revealed
    ? exercise.left
        .filter((l) => !details?.[l.id])
        .map((l) => {
          const a = anchors[`L:${l.id}`];
          const b = anchors[`R:${exercise.pairs[l.id]}`];
          if (!a || !b) return null;
          return <line key={`exp-${l.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#22c55e" strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" />;
        })
    : null;
  const dragAnchor = drag?.moved ? anchors[`L:${drag.leftId}`] : undefined;
  const dragLine = drag && dragAnchor ? <line x1={dragAnchor.x} y1={dragAnchor.y} x2={drag.x} y2={drag.y} stroke="#6b4eff" strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round" /> : null;

  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <p className="text-sm font-extrabold text-[#5c5a66]">
        Relie chaque élément de gauche à sa correspondance : trace un trait avec le doigt, ou touche l'un puis l'autre.
        {shared ? " Un élément de droite peut recevoir plusieurs traits." : ""}
      </p>
      <div ref={containerRef} className="relative grid grid-cols-[1fr_56px_1fr] gap-y-2.5">
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          {lines}
          {expected}
          {dragLine}
        </svg>
        {exercise.left.map((l, i) => {
          const r = exercise.right[i];
          const paired = value.pairs[l.id];
          const ok = details?.[l.id];
          const leftState = revealed ? (ok ? "correct" : "incorrect") : activeLeft === l.id || drag?.leftId === l.id ? "selected" : "idle";
          const linked = Object.entries(value.pairs).filter(([, rid]) => rid === r?.id).map(([lid]) => lid);
          const rightState = revealed ? (!linked.length ? "dim" : linked.every((lid) => details?.[lid]) ? "correct" : "incorrect") : (activeLeft || drag?.moved) && !usedRight.has(r?.id ?? "") ? "selected" : "idle";
          return (
            <Fragment key={l.id}>
              <Option
                ref={(el) => {
                  if (el) leftRefs.current.set(l.id, el);
                }}
                disabled={revealed}
                state={leftState}
                style={{ touchAction: "none" }}
                onPointerDown={onPointerDown(l.id)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={() => setDrag(null)}
                aria-pressed={activeLeft === l.id}
              >
                <span className="flex-1">
                  <Inline text={l.label} />
                </span>
                <span className={`size-3 shrink-0 rounded-full border-2 border-[#1a1a1f] ${paired ? "bg-[#6b4eff]" : "bg-white"}`} />
              </Option>
              <span />
              {r ? (
                <Option
                  ref={(el) => {
                    if (el) rightRefs.current.set(r.id, el);
                  }}
                  data-right-id={r.id}
                  disabled={revealed}
                  state={rightState}
                  onClick={() => activeLeft && pair(activeLeft, r.id)}
                >
                  <span className={`size-3 shrink-0 rounded-full border-2 border-[#1a1a1f] ${Object.values(value.pairs).includes(r.id) ? "bg-[#6b4eff]" : "bg-white"}`} />
                  <span className="flex-1">
                    <Inline text={r.label} />
                  </span>
                </Option>
              ) : (
                <span />
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

export function OrderForm({ exercise, value, onChange, revealed, details }: FormProps<OrderExercise, Extract<Answer, { kind: "order" }>>) {
  const byId = new Map(exercise.steps.map((s) => [s.id, s]));
  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const [dragging, setDragging] = useState<{ id: string; dy: number; startY: number } | null>(null);
  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.order.length || from === to) return;
    const order = [...value.order];
    const [item] = order.splice(from, 1);
    order.splice(to, 0, item);
    onChange({ kind: "order", order });
  };
  const onPointerDown = (id: string) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging({ id, dy: 0, startY: e.clientY });
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    const from = value.order.indexOf(dragging.id);
    const centers = value.order.map((id) => {
      const r = itemRefs.current.get(id)?.getBoundingClientRect();
      return r ? r.top + r.height / 2 : 0;
    });
    let to = from;
    if (e.clientY < centers[from] - 24 && from > 0) to = from - 1;
    if (e.clientY > centers[from] + 24 && from < value.order.length - 1) to = from + 1;
    if (to !== from) move(from, to);
    setDragging({ ...dragging, dy: e.clientY - dragging.startY });
  };
  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <p className="text-sm font-extrabold text-[#5c5a66]">Fais glisser les étapes avec la poignée, ou utilise les flèches.</p>
      <ol className="flex flex-col gap-2.5">
        {value.order.map((id, i) => {
          const ok = details?.[id];
          const state = revealed ? (ok ? "correct" : "incorrect") : "idle";
          const isDragging = dragging?.id === id;
          return (
            <li
              key={id}
              ref={(el) => {
                if (el) itemRefs.current.set(id, el);
              }}
              className={`flex min-h-12 items-center gap-3 rounded-[14px] border-[#1a1a1f] px-3 py-2 text-base font-bold transition-shadow ${state === "correct" ? "border-2 bg-[#6ee7b7]" : state === "incorrect" ? "border-[3px] bg-white text-[#1a1a1f]" : "border-2 bg-white"} ${isDragging ? "shadow-[4px_4px_0_#1a1a1f] z-10 bg-[#e9e4ff]" : ""}`}
            >
              {!revealed ? (
                <button
                  type="button"
                  aria-label="Déplacer"
                  className="flex size-10 shrink-0 cursor-grab items-center justify-center rounded-full text-[#5c5a66] active:cursor-grabbing"
                  style={{ touchAction: "none" }}
                  onPointerDown={onPointerDown(id)}
                  onPointerMove={onPointerMove}
                  onPointerUp={() => setDragging(null)}
                  onPointerCancel={() => setDragging(null)}
                >
                  <GripIcon size={20} />
                </button>
              ) : null}
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-[#1a1a1f] bg-[#ffd166] text-sm text-[#1a1a1f]">{i + 1}</span>
              <span className="flex-1">
                <Inline text={byId.get(id)?.label ?? ""} />
              </span>
              {state === "incorrect" ? <CloseIcon size={16} className="shrink-0" /> : null}
              {!revealed ? (
                <span className="flex gap-1">
                  <button type="button" aria-label="Monter" className="flex size-10 items-center justify-center rounded-full border-2 border-[#1a1a1f] bg-white pressable disabled:opacity-30" disabled={i === 0} onClick={() => move(i, i - 1)}>
                    <ArrowUpIcon size={18} />
                  </button>
                  <button type="button" aria-label="Descendre" className="flex size-10 items-center justify-center rounded-full border-2 border-[#1a1a1f] bg-white pressable disabled:opacity-30" disabled={i === value.order.length - 1} onClick={() => move(i, i + 1)}>
                    <ArrowDownIcon size={18} />
                  </button>
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function FillBlanksForm({ exercise, value, onChange, revealed, details }: FormProps<FillBlanksExercise, Extract<Answer, { kind: "fill-blanks" }>>) {
  const [active, setActive] = useState<string | null>(exercise.blanks[0]?.id ?? null);
  const [drag, setDrag] = useState<{ word: string; x: number; y: number; moved: boolean } | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const lines = exercise.template.split("\n").map((l) => l.trim()).filter(Boolean);
  // Mêmes options pour tous les trous (« <, >, = ») : une banque commune, un jeton reste disponible
  // tant qu'un trou vide le propose. Sinon, on ne montre que les options du trou actif : un même mot
  // (« impossible ») peut appartenir à deux trous et la banque commune devient trompeuse.
  const key = (b: { options: string[] }) => [...b.options].sort().join("|");
  const shared = exercise.blanks.every((b) => key(b) === key(exercise.blanks[0]));
  const activeIndex = exercise.blanks.findIndex((b) => b.id === active);
  const options = shared ? Array.from(new Set(exercise.blanks.flatMap((b) => b.options))) : (exercise.blanks[activeIndex]?.options ?? []);
  const used = new Set(shared ? options.filter((o) => exercise.blanks.every((b) => !b.options.includes(o) || value.values[b.id])) : []);

  const fillSlot = (id: string, word: string) => {
    if (!exercise.blanks.find((b) => b.id === id)?.options.includes(word)) return;
    onChange({ kind: "fill-blanks", values: { ...value.values, [id]: word } });
    const next = exercise.blanks.find((b) => b.id !== id && !value.values[b.id]);
    setActive(next?.id ?? null);
  };
  const fill = (word: string) => active && fillSlot(active, word);
  const clear = (id: string) => {
    const values = { ...value.values };
    delete values[id];
    onChange({ kind: "fill-blanks", values });
    setActive(id);
  };

  const onPointerDown = (word: string) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (revealed || used.has(word)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ word, x: e.clientX, y: e.clientY, moved: false });
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const slot = elementAtPoint("[data-blank-id]", e.clientX, e.clientY);
    setHover(slot?.dataset.blankId ?? null);
    setDrag({ ...drag, x: e.clientX, y: e.clientY, moved: true });
  };
  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const slot = elementAtPoint("[data-blank-id]", e.clientX, e.clientY);
    if (drag.moved && slot) fillSlot(slot.dataset.blankId!, drag.word);
    else if (!drag.moved) fill(drag.word);
    setDrag(null);
    setHover(null);
  };

  const slotClass = "mx-1 inline-flex h-9 min-w-24 items-center justify-center gap-1 rounded-full border-[#1a1a1f] px-3 align-middle text-sm font-extrabold leading-none";

  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <p className="text-sm font-extrabold text-[#5c5a66]">{shared ? "Glisse un mot dans un trou, ou touche le trou puis le mot." : "Touche un trou, puis choisis le mot qui convient."}</p>
      <div className="card flex flex-col gap-2 p-5 text-lg leading-loose font-bold">
        {lines.map((line, li) => {
          const item = line.match(/^[-•]\s+(.*)$/);
          const parts = (item ? item[1] : line).split(/(\{\{[^}]+\}\})/g);
          const content = parts.map((part, i) => {
            const m = part.match(/^\{\{([^}]+)\}\}$/);
            if (!m) return <Inline key={i} text={part} />;
            const id = m[1];
            const number = exercise.blanks.findIndex((b) => b.id === id) + 1;
            const word = value.values[id];
            const ok = details?.[id];
            const wrong = revealed && ok === false;
            const bg = revealed
              ? ok
                ? "border-2 bg-[#6ee7b7]"
                : "border-[3px] bg-white text-[#1a1a1f]"
              : hover === id
                ? "border-2 bg-[#ffd166] shadow-[2px_2px_0_#1a1a1f]"
                : active === id
                  ? "border-2 bg-[#e9e4ff] shadow-[2px_2px_0_#1a1a1f]"
                  : "border-2 bg-white";
            return (
              <button key={i} type="button" aria-label={`Trou ${number}${word ? ` : ${word}` : ""}`} data-blank-id={id} disabled={revealed} onClick={() => (word ? clear(id) : setActive(id))} className={`${slotClass} ${bg} ${word ? "" : "border-dashed text-[#5c5a66]"}`}>
                {wrong && word ? <CloseIcon size={14} className="shrink-0" /> : null}
                {word ? <Inline text={word} /> : (shared ? "…" : <span className="flex size-6 items-center justify-center rounded-full border-2 border-[#1a1a1f] bg-[#ffd166] text-xs text-[#1a1a1f]">{number}</span>)}
              </button>
            );
          });
          return item ? (
            <div key={li} className="flex gap-2">
              <span aria-hidden>•</span>
              <span>{content}</span>
            </div>
          ) : (
            <div key={li}>{content}</div>
          );
        })}
      </div>
      {revealed ? (
        <p className="text-sm font-bold text-[#5c5a66]">
          Attendu : <Inline text={exercise.blanks.map((b) => b.answer).join(", ")} />
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {!shared ? <span className="text-sm font-extrabold text-[#5c5a66]">{activeIndex >= 0 ? `Trou ${activeIndex + 1} :` : "Touche un trou pour changer ta réponse."}</span> : null}
          <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              disabled={used.has(o)}
              style={{ touchAction: "none" }}
              onPointerDown={onPointerDown(o)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={() => setDrag(null)}
              className={`inline-flex h-9 items-center rounded-full border-2 border-[#1a1a1f] px-3 text-sm font-extrabold leading-none pressable disabled:opacity-40 ${used.has(o) ? "bg-white text-[#5c5a66]" : "bg-[#ffd166]"} ${drag?.word === o && drag.moved ? "opacity-40" : ""}`}
            >
              <Inline text={o} />
            </button>
          ))}
          </div>
        </div>
      )}
      {drag?.moved ? (
        <span className="pointer-events-none fixed z-50 inline-flex h-9 -translate-x-1/2 -translate-y-1/2 items-center rounded-full border-2 border-[#1a1a1f] bg-[#ffd166] px-3 text-sm font-extrabold leading-none shadow-[3px_3px_0_#1a1a1f]" style={{ left: drag.x, top: drag.y }}>
          <Inline text={drag.word} />
        </span>
      ) : null}
    </div>
  );
}

export function FindErrorForm({ exercise, value, onChange, revealed }: FormProps<FindErrorExercise, Extract<Answer, { kind: "find-error" }>>) {
  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <div className="card flex flex-col gap-1 bg-[#fffdf5] p-4 font-mono text-base">
        {exercise.lines.map((line, i) => {
          const selected = value.lineId === line.id;
          const isAnswer = line.id === exercise.wrongLineId;
          const wrong = revealed && selected && !isAnswer;
          const bg = revealed ? (isAnswer ? "bg-[#6ee7b7]" : wrong ? "border-[3px] border-[#1a1a1f] bg-white text-[#1a1a1f]" : "") : selected ? "bg-[#e9e4ff]" : "hover:bg-[#f3efe6]";
          return (
            <button
              key={line.id}
              type="button"
              disabled={revealed}
              onClick={() => onChange({ ...value, lineId: line.id })}
              className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-left ${bg}`}
              aria-pressed={selected}
            >
              <span className="w-5 text-sm text-[#5c5a66]">{i + 1}</span>
              <span className="flex-1">
                <Inline text={line.label} />
              </span>
              {wrong ? <CloseIcon size={16} className="shrink-0" /> : null}
            </button>
          );
        })}
      </div>
      {exercise.askWhy ? (
        <label className="flex flex-col gap-2">
          <span className="text-sm font-extrabold">{t("Explique ce qui cloche à cette ligne", "Explain what's wrong with this line")}</span>
          <textarea data-justification className={textareaClass} disabled={revealed} value={value.why} onChange={(e) => onChange({ ...value, why: e.target.value })} />
        </label>
      ) : null}
    </div>
  );
}

export function OpenForm({ exercise, value, onChange, revealed }: FormProps<OpenExercise, Extract<Answer, { kind: "open" }>>) {
  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-extrabold text-[#5c5a66]">Rédige ta réponse comme sur une copie : ce que tu sais, ce que tu cherches, ce que tu fais.</span>
        <textarea className={`${textareaClass} min-h-48`} disabled={revealed} value={value.text} onChange={(e) => onChange({ kind: "open", text: e.target.value })} />
      </label>
      {revealed ? (
        <ul className="flex flex-col gap-1.5 text-sm font-bold text-[#5c5a66]">
          {exercise.rubric.map((r) => (
            <li key={r} className="flex items-center gap-2">
              {/* Les attendus portent des formules comme les énoncés : rendus bruts, l'élève lit « $\sqrt{36}$ ». */}
              <CheckIcon size={16} /> <Inline text={r} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function FigureForm({ exercise, value, onChange, revealed }: FormProps<FigureExercise, Extract<Answer, { kind: "figure" }>>) {
  return (
    <div className="flex flex-col gap-4">
      <Statement interactive={<TriangleFigure selectedId={value.targetId} revealedAnswerId={revealed ? exercise.answerId : undefined} disabled={revealed} onSelect={(id) => onChange({ kind: "figure", targetId: id })} />}>
        {exercise.statement}
      </Statement>
      <div className="flex flex-wrap gap-2">
        {exercise.targets.map((t) => (
          <button key={t.id} type="button" disabled={revealed} onClick={() => onChange({ kind: "figure", targetId: t.id })} className="pressable">
            <Chip tone={value.targetId === t.id ? "lilac" : "neutral"} selected={value.targetId === t.id}>{t.label}</Chip>
          </button>
        ))}
      </div>
    </div>
  );
}

const COUNTDOWN = 3;

export function MentalForm({ exercise, value, onChange, revealed, details }: FormProps<MentalExercise, Extract<Answer, { kind: "mental" }>>) {
  const firstEmpty = value.values.findIndex((v) => v === null);
  const [index, setIndex] = useState(value.done || firstEmpty === -1 ? exercise.items.length : firstEmpty);
  const [raw, setRaw] = useState("");
  const [left, setLeft] = useState(exercise.secondsPerItem);
  // Compte à rebours avant la première question : l'élève se prépare avant que le chrono parte.
  const [countdown, setCountdown] = useState(firstEmpty === 0 && !revealed && !value.done ? COUNTDOWN : 0);
  const done = revealed || index >= exercise.items.length;

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const latest = useRef({ raw, value, index });
  useEffect(() => {
    latest.current = { raw, value, index };
  });

  const submit = (v: number | null) => {
    const { value: current, index: i } = latest.current;
    const values = [...current.values];
    values[i] = v;
    onChange({ kind: "mental", values, done: i + 1 >= exercise.items.length });
    setIndex(i + 1);
    setRaw("");
    setLeft(exercise.secondsPerItem);
  };

  useEffect(() => {
    if (done || countdown > 0) return;
    const t = setTimeout(() => {
      if (left <= 1) submit(parseNumber(latest.current.raw));
      else setLeft(left - 1);
    }, 1000);
    return () => clearTimeout(t);
    // submit lit toujours l'état le plus récent via latest
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, left, index, countdown]);

  if (done) {
    return (
      <div className="flex flex-col gap-3">
        <div className="card p-5">
          <div className="font-display text-xl">Terminé</div>
          <p className="text-sm font-bold text-[#5c5a66]">Tes réponses, item par item.</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {exercise.items.map((item, i) => {
            const ok = revealed ? details?.[String(i)] : undefined;
            const v = value.values[i];
            return (
              <li key={i} className={`rounded-[14px] border-[#1a1a1f] p-3 text-sm font-bold ${ok === undefined ? "border-2 bg-white" : ok ? "border-2 bg-[#6ee7b7]" : "border-[3px] bg-white text-[#1a1a1f]"}`}>
                <div className="flex items-center justify-between gap-1">
                  <Inline text={item.prompt} />
                  {ok === false ? <CloseIcon size={14} className="shrink-0" /> : null}
                </div>
                <div className="font-display text-lg">{v === null ? "—" : String(v).replace(".", ",")}</div>
                {ok === false ? <div className="text-xs">attendu {String(item.answer).replace(".", ",")}</div> : null}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (countdown > 0) {
    return (
      <div className="flex flex-col gap-4">
        <div className="card flex flex-col items-center gap-2 p-8 text-center">
          <span className="text-sm font-extrabold text-[#5c5a66]">
            {exercise.items.length} calculs, {exercise.secondsPerItem} s chacun. Prêt ?
          </span>
          <span key={countdown} className="font-display text-7xl" aria-live="assertive">
            {countdown}
          </span>
        </div>
      </div>
    );
  }

  const item = exercise.items[index];
  const pct = Math.round((left / exercise.secondsPerItem) * 100);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm font-extrabold text-[#5c5a66]">
        <span>
          {index + 1} / {exercise.items.length}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon size={16} /> {left} s
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border-2 border-[#1a1a1f] bg-white">
        <div className={`h-full transition-[width] duration-1000 ease-linear ${pct < 30 ? "bg-[#ff7a1a]" : "bg-[#6ee7b7]"}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="card flex items-center justify-center p-8 font-display text-4xl">
        <Inline text={item.prompt} />
      </div>
      <PaveInput autoFocus value={raw} onChange={setRaw} onSubmit={() => submit(parseNumber(raw))} />
    </div>
  );
}


export function ScratchForm({ exercise, value, onChange, revealed }: FormProps<ScratchExercise, Extract<Answer, { kind: "scratch" }>>) {
  const [drag, setDrag] = useState<{ word: string; x: number; y: number; moved: boolean } | null>(null);
  const [hover, setHover] = useState(false);
  const onPointerDown = (word: string) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ word, x: e.clientX, y: e.clientY, moved: false });
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    setHover(Boolean(elementAtPoint("[data-scratch-slot]", e.clientX, e.clientY)));
    setDrag({ ...drag, x: e.clientX, y: e.clientY, moved: true });
  };
  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const slot = elementAtPoint("[data-scratch-slot]", e.clientX, e.clientY);
    if (!drag.moved || slot) onChange({ kind: "scratch", value: drag.word });
    setDrag(null);
    setHover(false);
  };
  const chip = "inline-flex h-11 items-center rounded-full px-4 text-sm font-extrabold leading-none";
  return (
    <div className="flex flex-col gap-4">
      <Statement figure={exercise.figure}>{exercise.statement}</Statement>
      <p className="text-sm font-extrabold text-[#5c5a66]">Glisse le bon bloc dans la fente, ou touche-le.</p>
      <div className="card flex flex-col gap-1 bg-[#f0f4ff] p-4">
        {exercise.blocks.map((b, i) => {
          const indent = b.startsWith("  ") ? "ml-6" : "";
          const text = b.trim();
          if (text === "__") {
            const wrong = revealed && value.value !== exercise.answer;
            const bg = revealed
              ? value.value === exercise.answer
                ? "border-2 border-[#1a1a1f] bg-[#6ee7b7]"
                : "border-[3px] border-[#1a1a1f] bg-white text-[#1a1a1f]"
              : hover
                ? "border-2 border-[#1a1a1f] bg-[#ffd166] shadow-[2px_2px_0_#1a1a1f]"
                : value.value
                  ? `border-2 ${blockColor(value.value)}`
                  : "border-2 border-dashed border-[#1a1a1f] bg-white text-[#5c5a66]";
            return (
              <button key={i} type="button" data-scratch-slot disabled={revealed} onClick={() => value.value && onChange({ kind: "scratch", value: null })} className={`${indent} ${chip} w-fit min-w-48 justify-start ${bg}`}>
                {wrong && value.value ? <CloseIcon size={14} className="shrink-0" /> : null}
                {value.value ?? "…"}
                {wrong ? <span className="ml-3 text-xs">attendu : {exercise.answer}</span> : null}
              </button>
            );
          }
          return (
            <div key={i} className={`${indent} ${chip} w-fit border-2 ${blockColor(text)}`}>
              {text}
            </div>
          );
        })}
      </div>
      {!revealed ? (
        <div className="flex flex-wrap gap-2">
          {exercise.options.map((o) => (
            <button
              key={o}
              type="button"
              style={{ touchAction: "none" }}
              onPointerDown={onPointerDown(o)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={() => setDrag(null)}
              className={`${chip} border-2 pressable ${blockColor(o)} ${value.value === o ? "shadow-[2px_2px_0_#1a1a1f]" : ""} ${drag?.word === o && drag.moved ? "opacity-40" : ""}`}
            >
              {o}
            </button>
          ))}
        </div>
      ) : null}
      {drag?.moved ? (
        <span className={`pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 ${chip} border-2 ${blockColor(drag.word)} shadow-[3px_3px_0_#1a1a1f]`} style={{ left: drag.x, top: drag.y }}>
          {drag.word}
        </span>
      ) : null}
    </div>
  );
}
