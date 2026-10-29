import { Frame, fig } from "../Frame";
import s from "./GridVsTree.module.css";

type Panel = { title: string; sub: string; notes: string[] };

type Grid = Panel & {
  tabs: string[];
  columns: { id: string; title: string; status: string };
  rows: { id: string; title: string; status: string; dot?: boolean }[];
  more: string;
};

/** Words of the brain drawing. The layout is fixed: three spaces, six subjects, five agents (fictional data). */
type Tree = Panel & {
  label: string;
  core: string;
  spaces: [string, string, string];
  /** Two per space, in the order of `spaces`; the last one is asleep. */
  subjects: [string, string, string, string, string, string];
  /** cerveau, mods, checkout, search, flashcards: one agent each (the sleeping subject has none). */
  agents: [string, string, string, string, string];
  tool: string;
  fictional: string;
};

function Call({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g className={s.call}>
      <circle cx={x} cy={y} r={8.5} />
      <text x={x} y={y + 4}>
        {n}
      </text>
    </g>
  );
}

const C = [180, 196] as const;
const polar = (deg: number, r: number) => [C[0] + r * Math.cos((deg * Math.PI) / 180), C[1] + r * Math.sin((deg * Math.PI) / 180)] as const;
const hex = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => [x + r * Math.sin((i * Math.PI) / 3), y - r * Math.cos((i * Math.PI) / 3)].map((v) => v.toFixed(1)).join(",")).join(" ");
const diamond = (x: number, y: number, r: number) => `${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`;

function Brain({ t }: { t: Tree }) {
  const sp = [polar(-90, 50), polar(30, 50), polar(150, 50)];
  const sub = [-120, -60, -5, 60, 120, 172].map((a) => polar(a, 100));
  const ag = [-120, -60, -5, 60, 120].map((a) => polar(a, 146));
  const size = [11, 6, 12.5, 7, 8.5, 4];
  const parent = [0, 0, 1, 1, 2, 2];
  const belt = Array.from({ length: 24 }, (_, i) => polar(i * 15, 176));
  const tool = polar(-15, 176);
  return (
    <svg viewBox="0 0 360 392" className={s.brain} role="img" aria-label={t.label}>
      {[50, 100, 146].map((r) => (
        <circle key={r} cx={C[0]} cy={C[1]} r={r} className={s.ring} />
      ))}
      {belt.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.2} className={s.belt} />
      ))}
      {sp.map(([x, y], i) => (
        <line key={`c${i}`} x1={C[0]} y1={C[1]} x2={x} y2={y} className={s.edge} />
      ))}
      {sub.map(([x, y], i) => (
        <line key={`s${i}`} x1={sp[parent[i]][0]} y1={sp[parent[i]][1]} x2={x} y2={y} className={`${s.edge} ${i === 5 ? s.cold : ""}`} />
      ))}
      {ag.map(([x, y], i) => (
        <line key={`a${i}`} x1={sub[i][0]} y1={sub[i][1]} x2={x} y2={y} className={s.edge} />
      ))}
      {/* two agents that wrote to each other; one tool used by agents of two spaces */}
      <path d={`M${ag[0][0]} ${ag[0][1]} Q${C[0]} ${ag[0][1] - 34} ${ag[1][0]} ${ag[1][1]}`} className={s.peer} />
      <path d={`M${tool[0]} ${tool[1]} L${ag[1][0]} ${ag[1][1]} M${tool[0]} ${tool[1]} L${ag[2][0]} ${ag[2][1]}`} className={s.assoc} />
      <circle cx={tool[0]} cy={tool[1]} r={4.5} className={s.solid} />
      <text x={tool[0] + 6} y={tool[1] - 12} textAnchor="end" className={`${s.sm} ${s.toolLabel}`}>
        {t.tool}
      </text>

      <polygon points={hex(C[0], C[1], 13)} className={s.node} />
      <text x={C[0]} y={C[1] + 36} textAnchor="middle" className={s.agentText}>
        {t.core}
      </text>

      {sp.map(([x, y], i) => (
        <g key={`sp${i}`}>
          <circle cx={x} cy={y} r={7.5} className={s.hollow} />
          <text x={i === 0 ? x + 13 : i === 1 ? x - 6 : x + 6} y={i === 0 ? y + 4.5 : y + 24} textAnchor={i === 0 ? "start" : i === 1 ? "start" : "end"} className={s.sm}>
            {t.spaces[i]}
          </text>
        </g>
      ))}

      {sub.map(([x, y], i) => {
        const place: [number, number, "start" | "middle" | "end"][] = [
          [x - 15, y + 5, "end"],
          [x + 12, y + 5, "start"],
          [x, y - 19, "middle"],
          [x + 13, y + 5, "start"],
          [x - 14, y + 5, "end"],
          [x + 10, y - 13, "middle"],
        ];
        const [lx, ly, anchor] = place[i];
        return (
          <g key={`sub${i}`} className={i === 5 ? s.cold : undefined}>
            <circle cx={x} cy={y} r={size[i]} className={i === 5 ? `${s.hollow} ${s.dashed}` : s.node} />
            <text x={lx} y={ly} textAnchor={anchor} className={s.subText}>
              {t.subjects[i]}
            </text>
          </g>
        );
      })}

      {ag.map(([x, y], i) => {
        const hot = i === 1 || i === 3;
        const place: [number, number, "start" | "middle" | "end"][] = [
          [x, y - 18, "middle"],
          [x, y - 18, "middle"],
          [x + 27, y + 30, "end"],
          [x, y + 31, "middle"],
          [x, y + 31, "middle"],
        ];
        const [lx, ly, anchor] = place[i];
        return (
          <g key={`ag${i}`}>
            {hot && <circle cx={x} cy={y} r={12} className={`${s.accLine} ${s.pulse}`} />}
            <polygon points={diamond(x, y, 9)} className={hot ? s.accShape : s.node} />
            {i === 1 && (
              <text x={x} y={y + 4} textAnchor="middle" className={s.accText}>
                ?
              </text>
            )}
            {i === 3 && (
              <>
                <path d={`M${x - 5} ${y} Q${x} ${y - 5} ${x + 5} ${y} Q${x} ${y + 5} ${x - 5} ${y} Z`} className={s.accLine} />
                <circle cx={x} cy={y} r={1.4} className={s.acc} />
              </>
            )}
            <text x={lx} y={ly} textAnchor={anchor} className={s.agentText}>
              {t.agents[i]}
            </text>
          </g>
        );
      })}

      <Call n={1} x={ag[0][0] - 62} y={ag[0][1] - 23} />
      <Call n={2} x={sub[2][0] + 40} y={sub[2][1] - 24} />
      <Call n={3} x={ag[1][0] + 60} y={ag[1][1] - 23} />
      <Call n={4} x={sub[5][0] - 54} y={sub[5][1] + 10} />
      <text x={352} y={386} textAnchor="end" className={s.sm}>
        {t.fictional}
      </text>
    </svg>
  );
}

function Notes({ notes }: { notes: string[] }) {
  return (
    <ol className={s.notes}>
      {notes.map((n, i) => (
        <li key={n}>
          <span className={`${fig.mono} ${s.callout}`} aria-hidden="true">
            {i + 1}
          </span>
          {n}
        </li>
      ))}
    </ol>
  );
}

/** A tool's grid (repositories in tabs, numbered tickets, a signal on every row) against the brain's tree. */
export function GridVsTree({ grid, tree, caption }: { grid: Grid; tree: Tree; caption?: string }) {
  return (
    <Frame caption={caption}>
      <div className={s.panels}>
        <section className={s.panel}>
          <p className={s.h}>{grid.title}</p>
          <p className={s.sub}>{grid.sub}</p>
          <div className={s.box}>
            <div className={s.tabs}>
              {grid.tabs.map((tab, i) => (
                <span key={tab} className={`${fig.mono} ${s.tab} ${i === 0 ? s.tabOn : ""}`}>
                  {tab}
                </span>
              ))}
              <span className={`${fig.mono} ${s.callout}`} aria-hidden="true">
                2
              </span>
            </div>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>
                    {grid.columns.id}{" "}
                    <span className={`${fig.mono} ${s.callout}`} aria-hidden="true">
                      1
                    </span>
                  </th>
                  <th>{grid.columns.title}</th>
                  <th>{grid.columns.status}</th>
                  <th>
                    <span className={`${fig.mono} ${s.callout}`} aria-hidden="true">
                      3
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {grid.rows.map((r) => (
                  <tr key={r.id}>
                    <td className={fig.mono}>{r.id}</td>
                    <td>{r.title}</td>
                    <td>
                      <span className={s.pill}>{r.status}</span>
                    </td>
                    <td>{r.dot && <span className={s.dot} aria-hidden="true" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={s.more}>{grid.more}</p>
          </div>
          <Notes notes={grid.notes} />
        </section>
        <section className={s.panel}>
          <p className={s.h}>{tree.title}</p>
          <p className={s.sub}>{tree.sub}</p>
          <div className={s.box}>
            <Brain t={tree} />
          </div>
          <Notes notes={tree.notes} />
        </section>
      </div>
    </Frame>
  );
}
