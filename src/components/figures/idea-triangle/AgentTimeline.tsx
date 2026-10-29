import type { CSSProperties } from "react";
import { Frame, fig } from "../Frame";
import s from "./AgentTimeline.module.css";

type Row = {
  /** Shown time, in the page's language ("9 h 05", "9:05"). */
  at: string;
  who: string;
  what: string;
  /** Clock times "HH:MM" or "HH:MM:SS", not translated: where the mark sits on the track. */
  start: string;
  /** A bar from start to end. */
  end?: string;
  /** Diamonds instead of a dot (messages between agents). */
  marks?: string[];
  hot?: boolean;
};

type Props = {
  from: string;
  to: string;
  ticks: { at: string; label: string }[];
  /** A band across every track, e.g. from the idea to the commit. */
  span: { from: string; to: string; label: string };
  rows: Row[];
  caption?: string;
};

const sec = (t: string) => t.split(":").reduce((acc, n, i) => acc + Number(n) * [3600, 60, 1][i], 0);

/** One line per event, each with its own small track over the same half hour: parallel agents overlap. */
export function AgentTimeline({ from, to, ticks, span, rows, caption }: Props) {
  const t0 = sec(from);
  const total = sec(to) - t0;
  const pct = (t: string) => `${(((sec(t) - t0) / total) * 100).toFixed(2)}%`;
  const band = { left: pct(span.from), width: `${(((sec(span.to) - sec(span.from)) / total) * 100).toFixed(2)}%` };
  return (
    <Frame caption={caption}>
      <div className={s.grid}>
        <div className={`${s.row} ${s.head}`} aria-hidden="true">
          <span className={s.text} />
          <span className={s.track}>
            {ticks.map((tick, i) => (
              <span
                key={tick.at}
                className={`${fig.mono} ${s.tick} ${i === 0 ? s.first : i === ticks.length - 1 ? s.lastTick : s.inner}`}
                style={{ left: pct(tick.at) }}
              >
                {tick.label}
              </span>
            ))}
          </span>
        </div>
        <ol className={s.rows}>
          {rows.map((r, i) => (
            <li key={i} className={`${s.row} ${r.hot ? s.isHot : ""}`}>
              <span className={s.text}>
                <span className={`${fig.mono} ${s.at}`}>{r.at}</span>
                <span className={`${fig.mono} ${s.who}`}>{r.who}</span>
                <span className={s.what}>{r.what}</span>
              </span>
              <span className={s.track} aria-hidden="true">
                <span className={s.band} style={band} />
                {r.end ? (
                  <span className={s.bar} style={{ left: pct(r.start), width: `calc(${pct(r.end)} - ${pct(r.start)})` }} />
                ) : r.marks ? (
                  r.marks.map((m) => <span key={m} className={s.diamond} style={{ left: pct(m) } as CSSProperties} />)
                ) : (
                  <span className={s.dot} style={{ left: pct(r.start) }} />
                )}
              </span>
            </li>
          ))}
        </ol>
        <p className={s.legend}>
          <span className={s.swatch} aria-hidden="true" />
          {span.label}
        </p>
      </div>
    </Frame>
  );
}
