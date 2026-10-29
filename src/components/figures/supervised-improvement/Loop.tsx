import type { ReactNode } from "react";
import { Frame, fig } from "../Frame";
import s from "./Loop.module.css";

type Step = { title: string; sub: string };

type Props = {
  /** Seven steps; the last is the human decision. */
  steps: Step[];
  /** The case set in the middle. */
  set: { title: string; lines: string[] };
  /** Arrow from step 3 into the set, and from the set to step 5. */
  add: string;
  replay: string;
  /** Under the narrow list: back to the first step. */
  loop: string;
  caption?: string;
};

function Box({ step, n, human }: { step: Step; n: number; human?: boolean }) {
  return (
    <div className={`${s.box} ${human ? s.human : ""}`}>
      <span className={`${fig.mono} ${s.n}`}>{n}</span>
      <span className={s.title}>{step.title}</span>
      <span className={s.sub}>{step.sub}</span>
    </div>
  );
}

function CaseSet({ set, children }: { set: Props["set"]; children?: ReactNode }) {
  return (
    <div className={s.set}>
      <svg viewBox="0 0 40 46" className={s.db} aria-hidden="true">
        <ellipse cx="20" cy="8" rx="17" ry="6" />
        <path d="M3 8v30c0 3.3 7.6 6 17 6s17-2.7 17-6V8M3 18c0 3.3 7.6 6 17 6s17-2.7 17-6M3 28c0 3.3 7.6 6 17 6s17-2.7 17-6" />
      </svg>
      <span className={s.setTitle}>{set.title}</span>
      {set.lines.map((l) => (
        <span key={l} className={s.setLine}>
          {l}
        </span>
      ))}
      {children}
    </div>
  );
}

const Arrow = ({ dir, className }: { dir: "right" | "down" | "left" | "up"; className?: string }) => (
  <span className={`${s.arrow} ${s[dir]} ${className ?? ""}`} aria-hidden="true" />
);

/** Seven steps around the case set: added to, never emptied, replayed whole. One column on a phone. */
export function Loop({ steps, set, add, replay, loop, caption }: Props) {
  const [o, d, a, c, r, m, k] = steps;
  return (
    <Frame caption={caption}>
      <div className={s.wide}>
        <div className={s.ring}>
          <div style={{ gridArea: "s1" }}><Box step={o} n={1} /></div>
          <Arrow dir="right" className={s.a12} />
          <div style={{ gridArea: "s2" }}><Box step={d} n={2} /></div>
          <Arrow dir="right" className={s.a23} />
          <div style={{ gridArea: "s3" }}><Box step={a} n={3} /></div>
          <Arrow dir="down" className={s.a34} />
          <div style={{ gridArea: "s4" }}><Box step={c} n={4} /></div>
          <Arrow dir="left" className={s.a45} />
          <div style={{ gridArea: "s5" }}><Box step={r} n={5} /></div>
          <Arrow dir="left" className={s.a56} />
          <div style={{ gridArea: "s6" }}><Box step={m} n={6} /></div>
          <Arrow dir="up" className={s.a67} />
          <div style={{ gridArea: "s7" }} className={s.mid}><Box step={k} n={7} human /></div>
          <Arrow dir="up" className={s.a71} />
          <div className={s.centre}>
            <span className={s.link}>
              {add} <span aria-hidden="true">↙</span>
            </span>
            <CaseSet set={set} />
            <span className={s.link}>
              <span aria-hidden="true">↓</span> {replay}
            </span>
          </div>
        </div>
      </div>
      <ol className={s.narrow}>
        {[o, d, a].map((step, i) => (
          <li key={step.title}><Box step={step} n={i + 1} /></li>
        ))}
        <li className={s.setItem}>
          <span className={s.link}>{add}</span>
          <CaseSet set={set} />
          <span className={s.link}>{replay}</span>
        </li>
        {[c, r, m].map((step, i) => (
          <li key={step.title}><Box step={step} n={i + 4} /></li>
        ))}
        <li><Box step={k} n={7} human /></li>
        <li className={s.back}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className={s.backIcon}>
            <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4.5h-4.5" />
          </svg>
          {loop}
        </li>
      </ol>
    </Frame>
  );
}
