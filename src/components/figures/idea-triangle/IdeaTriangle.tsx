import { Frame } from "../Frame";
import s from "./IdeaTriangle.module.css";

type Vertex = { name: string; sub: string };
type Side = { verb: string; note: string[] };

type Props = {
  /** What the drawing shows, for screen readers. */
  label: string;
  literature: Vertex;
  market: Vertex;
  possible: Vertex;
  /** Literature + market, no 2026 possible. */
  modernise: Side;
  /** Market + possible, no literature. */
  verify: Side;
  /** Literature + possible, no market: the side to build on. */
  build: Side;
  /** All three. */
  centre: Side;
  caption?: string;
};

/** One drawing per width: the wide one keeps a note on each side, the narrow one only the verbs (the table after it has the rest). */
type Geometry = {
  w: number;
  h: number;
  top: [number, number];
  left: [number, number];
  right: [number, number];
  notes: boolean;
};

const WIDE: Geometry = { w: 520, h: 410, top: [260, 84], left: [110, 330], right: [410, 330], notes: true };
const NARROW: Geometry = { w: 340, h: 352, top: [170, 72], left: [62, 284], right: [278, 284], notes: false };

function Drawing({ g, p, className }: { g: Geometry; p: Props; className: string }) {
  const [tx, ty] = g.top;
  const [lx, ly] = g.left;
  const [rx, ry] = g.right;
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const [mlx, mly] = mid(g.top, g.left);
  const [mrx, mry] = mid(g.top, g.right);
  const cy = (ty + ly + ry) / 3 + 6;
  const line = 19;
  const lines = (side: Side, x: number, y: number, anchor: "start" | "middle" | "end", hot = false) => (
    <text x={x} y={y} textAnchor={anchor}>
      <tspan className={`${s.verb} ${hot ? s.hot : ""}`}>{side.verb}</tspan>
      {g.notes &&
        side.note.map((n, i) => (
          <tspan key={i} x={x} dy={i === 0 ? line + 1 : line} className={s.note}>
            {n}
          </tspan>
        ))}
    </text>
  );
  const vertex = (v: Vertex, x: number, y: number) => (
    <text x={x} y={y} textAnchor="middle">
      <tspan className={s.name}>{v.name}</tspan>
      <tspan x={x} dy={19} className={s.sub}>
        {v.sub}
      </tspan>
    </text>
  );
  return (
    <svg className={`${s.svg} ${className}`} viewBox={`0 0 ${g.w} ${g.h}`} role="img" aria-label={p.label}>
      <path className={s.body} d={`M${tx} ${ty} L${lx} ${ly} L${rx} ${ry} Z`} />
      <path className={s.side} d={`M${tx} ${ty} L${lx} ${ly}`} />
      <path className={s.side} d={`M${lx} ${ly} L${rx} ${ry}`} />
      <path className={s.sideHot} d={`M${tx} ${ty} L${rx} ${ry}`} />
      {[g.top, g.left, g.right].map(([x, y]) => (
        <circle key={`${x}-${y}`} className={s.dot} cx={x} cy={y} r={6} />
      ))}
      {vertex(p.literature, tx, ty - 42)}
      {vertex(p.market, lx, ly + 32)}
      {vertex(p.possible, rx, ry + 32)}
      {lines(p.modernise, mlx - (g.notes ? 26 : 18), mly - (g.notes ? 14 : -4), "end")}
      {lines(p.build, mrx + (g.notes ? 26 : 18), mry - (g.notes ? 14 : -4), "start", true)}
      {lines(p.verify, (lx + rx) / 2, ly + 32, "middle")}
      {lines(p.centre, tx, cy, "middle")}
    </svg>
  );
}

/** The idea triangle: literature, market, what 2026 makes possible; a verb per zone, the side to build on in the accent. */
export function IdeaTriangle(props: Props) {
  return (
    <Frame caption={props.caption}>
      <Drawing g={WIDE} p={props} className={s.wide} />
      <Drawing g={NARROW} p={props} className={s.narrow} />
    </Frame>
  );
}
