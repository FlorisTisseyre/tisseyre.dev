import type { CSSProperties } from "react";
import { Frame, fig } from "../Frame";
import s from "./CloseBands.module.css";

type Phase = {
  name: string;
  sub: string;
  /** Room the subject takes, 0 to 1: the same on screen and in the head. */
  level: number;
  /** A written handover, or a cue that wakes the subject. */
  mark?: "handover" | "cue";
};

function Mark({ kind }: { kind: "handover" | "cue" }) {
  return kind === "handover" ? (
    <svg viewBox="0 0 16 20" className={s.doc} aria-hidden="true">
      <rect x="1" y="1" width="14" height="18" rx="1.5" />
      <path d="M4 6h8M4 10h8M4 14h5" />
    </svg>
  ) : (
    <span className={`${fig.mono} ${s.cue}`} aria-hidden="true">
      ?
    </span>
  );
}

/** The room a subject takes on screen follows the room it takes in my head: two identical bars per phase. */
export function CloseBands({ screen, mind, phases, caption }: { screen: string; mind: string; phases: Phase[]; caption?: string }) {
  return (
    <Frame caption={caption}>
      <div className={s.grid}>
        <span />
        <span className={fig.label}>{screen}</span>
        <span className={fig.label}>{mind}</span>
        {phases.map((p) => (
          <div key={p.name} className={s.row}>
            <span className={s.phase}>
              <span className={s.name}>{p.name}</span>
              <span className={s.sub}>{p.sub}</span>
            </span>
            {[screen, mind].map((band) => (
              <span key={band} className={s.track} style={{ "--level": p.level } as CSSProperties}>
                {p.level > 0 && <span className={s.bar} />}
                {p.mark && <Mark kind={p.mark} />}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}
