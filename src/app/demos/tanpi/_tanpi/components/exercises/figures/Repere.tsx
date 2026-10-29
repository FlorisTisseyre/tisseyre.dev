/* Ported from tanpi (src/components/exercises/figures/Repere.tsx), read-only copy for the showroom demo. */
import { axesFrame, clampPoint, clipSegment, frenchNumber, labelBox, pointLabelPoint, project, sideLabelPoint, ticks } from "@/app/demos/tanpi/_tanpi/lib/figures/geometry";
import type { RepereSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Arrow, Svg, Txt, WIDTH, stroke } from "./common";

const HEIGHT = 244;
const PAD = { padLeft: 38, padBottom: 44, padTop: 30, padRight: 26 };

/** Repère du plan : points, droites et courbes lues sur un graphique. */
export function Repere({ spec, label }: { spec: RepereSpec; label: string }) {
  const box = { minX: spec.xMin ?? 0, maxX: spec.xMax, minY: spec.yMin ?? 0, maxY: spec.yMax };
  const f = axesFrame(box, { width: WIDTH, height: HEIGHT, ...PAD });
  const xs = ticks(box.minX, box.maxX, spec.xPas ?? (box.maxX - box.minX) / 5);
  const ys = ticks(box.minY, box.maxY, spec.yPas ?? (box.maxY - box.minY) / 5);
  const p = (x: number, y: number) => project(f, { x, y });
  const o = p(Math.max(box.minX, 0), Math.max(box.minY, 0));
  // Les traits qui partent d'un point : droites qui y passent et pointillés de lecture vers les axes.
  const traitsVers = (pt: { x: number; y: number }, c: { x: number; y: number }, guides: boolean) => [
    ...(spec.droites ?? []).filter((d) => Math.abs(d.a * pt.x + d.b - pt.y) <= (box.maxY - box.minY) * 0.02).flatMap((d) => [p(pt.x + 1, pt.y + d.a), p(pt.x - 1, pt.y - d.a)]),
    ...(guides ? [{ x: o.x, y: c.y }, { x: c.x, y: o.y }] : []),
  ];

  return (
    <Svg height={HEIGHT} label={label}>
      {xs.map((v) => (
        <line key={`gx-${v}`} x1={p(v, box.minY).x} y1={p(v, box.minY).y} x2={p(v, box.maxY).x} y2={p(v, box.maxY).y} stroke="var(--color-line)" strokeWidth={1} />
      ))}
      {ys.map((v) => (
        <line key={`gy-${v}`} x1={p(box.minX, v).x} y1={p(box.minX, v).y} x2={p(box.maxX, v).x} y2={p(box.maxX, v).y} stroke="var(--color-line)" strokeWidth={1} />
      ))}
      <line x1={p(box.minX, Math.max(box.minY, 0)).x} y1={o.y} x2={WIDTH - 6} y2={o.y} stroke="var(--color-ink)" strokeWidth={2.5} />
      <line x1={o.x} y1={p(Math.max(box.minX, 0), box.minY).y} x2={o.x} y2={14} stroke="var(--color-ink)" strokeWidth={2.5} />
      <Arrow x={WIDTH - 6} y={o.y} dir="droite" />
      <Arrow x={o.x} y={14} dir="haut" />
      {xs.filter((v) => v !== 0).map((v) => {
        // Une abscisse nommée remplace le nombre : « janvier » plutôt que « 1 ».
        const nom = spec.xLabels?.[Math.round(v) - 1];
        if (spec.xLabels && (!nom || Math.round(v) !== v)) return null;
        return (
          <Txt key={`tx-${v}`} x={p(v, Math.max(box.minY, 0)).x} y={o.y + 14} size={nom ? 10 : 11}>
            {nom ?? frenchNumber(v)}
          </Txt>
        );
      })}
      {ys.filter((v) => v !== 0).map((v) => (
        <Txt key={`ty-${v}`} x={o.x - 6} y={p(Math.max(box.minX, 0), v).y} size={11} anchor="end">
          {frenchNumber(v)}
        </Txt>
      ))}
      {spec.xLabel ? (
        <Txt x={WIDTH - 10} y={o.y + 32} anchor="end" size={12}>
          {spec.xLabel}
        </Txt>
      ) : null}
      {spec.yLabel ? (
        <Txt x={4} y={8} anchor="start" size={11}>
          {spec.yLabel}
        </Txt>
      ) : null}
      {(spec.droites ?? []).map((d, i) => {
        const seg = clipSegment({ x: box.minX, y: d.a * box.minX + d.b }, { x: box.maxX, y: d.a * box.maxX + d.b }, box);
        if (!seg) return null;
        const a = p(seg[0].x, seg[0].y);
        const b = p(seg[1].x, seg[1].y);
        return (
          <g key={`d-${i}`}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke(d.couleur ?? "violet")} strokeWidth={3} strokeLinecap="round" />
            {d.label
              ? (() => {
                  // Au dernier cinquième de la droite, au-dessus d'elle : jamais à cheval sur le trait.
                  const m = { x: a.x + (b.x - a.x) * 0.8, y: a.y + (b.y - a.y) * 0.8 };
                  const q = clampPoint(sideLabelPoint(a, { x: 2 * m.x - a.x, y: 2 * m.y - a.y }, { x: m.x, y: m.y + 100 }, 6, labelBox(d.label)), WIDTH, HEIGHT, 16);
                  return (
                    <Txt x={q.x} y={q.y} color={d.couleur ?? "violet"}>
                      {d.label}
                    </Txt>
                  );
                })()
              : null}
          </g>
        );
      })}
      {spec.courbe ? (
        <polyline
          points={spec.courbe.points.map((q) => `${project(f, q).x},${project(f, q).y}`).join(" ")}
          fill="none"
          stroke={stroke(spec.courbe.couleur ?? "violet")}
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ) : null}
      {(spec.segments ?? []).map((s, i) => {
        const a = p(s.x1, s.y1);
        const b = p(s.x2, s.y2);
        return (
          <g key={`s-${i}`}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke(s.couleur)} strokeWidth={2.5} strokeDasharray={s.pointille ? "5 4" : undefined} strokeLinecap="round" />
            {s.label ? (
              <Txt x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 10} color={s.couleur}>
                {s.label}
              </Txt>
            ) : null}
          </g>
        );
      })}
      {(spec.points ?? []).map((pt, i) => {
        const c = p(pt.x, pt.y);
        return (
          <g key={`p-${i}`}>
            {pt.pointilles !== false ? (
              <>
                <line x1={c.x} y1={c.y} x2={o.x} y2={c.y} stroke={stroke(pt.couleur ?? "violet")} strokeWidth={1.5} strokeDasharray="4 4" />
                <line x1={c.x} y1={c.y} x2={c.x} y2={o.y} stroke={stroke(pt.couleur ?? "violet")} strokeWidth={1.5} strokeDasharray="4 4" />
              </>
            ) : null}
            <circle cx={c.x} cy={c.y} r={5} fill={stroke(pt.couleur ?? "violet")} />
            {/* Avec des abscisses nommées, « (1 ; 2) » ne veut rien dire : seule l'ordonnée se lit. */}
            {(() => {
              const text = pt.nom ?? (spec.xLabels ? frenchNumber(pt.y) : `(${frenchNumber(pt.x)} ; ${frenchNumber(pt.y)})`);
              const q = clampPoint(pointLabelPoint(c, traitsVers(pt, c, pt.pointilles !== false), 6, labelBox(text)), WIDTH, HEIGHT, 16);
              return (
                <Txt x={q.x} y={q.y} color={pt.couleur ?? "violet"}>
                  {text}
                </Txt>
              );
            })()}
          </g>
        );
      })}
    </Svg>
  );
}
