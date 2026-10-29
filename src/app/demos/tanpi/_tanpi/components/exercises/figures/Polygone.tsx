/* Ported from tanpi (src/components/exercises/figures/Polygone.tsx), read-only copy for the showroom demo. */
import { angleLabelPoint, bbox, centroid, clampPoint, fitFrame, labelBox, pointLabelPoint, project, rightAngleMark, sideLabelPoint, type Pt } from "@/app/demos/tanpi/_tanpi/lib/figures/geometry";
import type { PolygoneSpec, Sommet } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Svg, Txt, WIDTH, stroke } from "./common";

const PAD = 34;

/** Un côté peut être désigné par l'indice d'un sommet ou par un point libre (pied d'une hauteur). */
function at(spec: PolygoneSpec, ref: number | Sommet): Sommet {
  return typeof ref === "number" ? (spec.sommets[ref] ?? { x: 0, y: 0 }) : ref;
}

/** Figure plane : triangles, quadrilatères, configurations de Thalès, agrandissements. */
export function Polygone({ spec, label }: { spec: PolygoneSpec; label: string }) {
  const others = spec.autre?.sommets ?? [];
  // Un cercle compte dans le cadre par les quatre points extrêmes de son contour.
  const bords = (spec.cercles ?? []).flatMap((c) => {
    const o = at(spec, c.centre);
    return [
      { x: o.x - c.rayon, y: o.y },
      { x: o.x + c.rayon, y: o.y },
      { x: o.x, y: o.y - c.rayon },
      { x: o.x, y: o.y + c.rayon },
    ];
  });
  const f = fitFrame(bbox([...spec.sommets, ...others, ...(spec.points ?? []), ...bords]), { width: WIDTH, pad: PAD, minHeight: 130, maxHeight: 250 });
  const pts = spec.sommets.map((s) => project(f, s));
  const autres = others.map((s) => project(f, s));
  const centre = centroid(pts);
  const dans = (p: Pt) => clampPoint(p, WIDTH, f.height, 26);
  const path = (list: Pt[]) => `${list.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")} Z`;

  return (
    <Svg height={f.height} label={label}>
      {autres.length ? <path d={path(autres)} fill="none" stroke={stroke(spec.autre?.couleur ?? "orange")} strokeWidth={2.5} strokeDasharray="6 4" strokeLinejoin="round" /> : null}
      {(spec.cercles ?? []).map((c, i) => {
        const o = project(f, at(spec, c.centre));
        const r = c.rayon * f.scaleX;
        return (
          <g key={`cercle-${i}`}>
            <circle cx={o.x} cy={o.y} r={r} fill="none" stroke={stroke(c.couleur ?? "encre")} strokeWidth={2.5} strokeDasharray={c.pointille ? "6 4" : undefined} />
            {c.label ? (
              <Txt x={o.x + r * 0.72 + 8} y={o.y - r * 0.72 - 8} color={c.couleur}>
                {c.label}
              </Txt>
            ) : null}
          </g>
        );
      })}
      <path d={path(pts)} fill={spec.rempli ? "var(--color-lilac)" : "none"} stroke="var(--color-ink)" strokeWidth={3} strokeLinejoin="round" />
      {(spec.segments ?? []).map((s, i) => {
        const a = project(f, at(spec, s.de));
        const b = project(f, at(spec, s.a));
        return (
          <g key={`seg-${i}`}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke(s.couleur ?? "violet")} strokeWidth={2.5} strokeDasharray={s.pointille ? "6 4" : undefined} strokeLinecap="round" />
            {s.droit !== undefined && pts[s.droit] ? <path d={rightAngleMark(b, a, pts[s.droit], 11)} fill="none" stroke="var(--color-ink)" strokeWidth={1.8} /> : null}
            {s.label
              ? (() => {
                  const q = dans(sideLabelPoint(a, b, centre, 5, labelBox(s.label)));
                  return (
                    <Txt x={q.x} y={q.y} color={s.couleur ?? "violet"}>
                      {s.label}
                    </Txt>
                  );
                })()
              : null}
          </g>
        );
      })}
      {(spec.anglesDroits ?? []).map((i) => {
        const v = pts[i];
        const prev = pts[(i - 1 + pts.length) % pts.length];
        const next = pts[(i + 1) % pts.length];
        if (!v || !prev || !next) return null;
        return <path key={`ad-${i}`} d={rightAngleMark(v, prev, next, 13)} fill="none" stroke="var(--color-ink)" strokeWidth={1.8} />;
      })}
      {(spec.cotes ?? []).map((c, i) => {
        const a = pts[c.de];
        const b = pts[c.a];
        if (!a || !b) return null;
        const marks = Math.round(c.code ?? 0);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const ux = (b.x - a.x) / (Math.hypot(b.x - a.x, b.y - a.y) || 1);
        const uy = (b.y - a.y) / (Math.hypot(b.x - a.x, b.y - a.y) || 1);
        return (
          <g key={`cote-${i}`}>
            {Array.from({ length: marks }, (_, k) => {
              const off = (k - (marks - 1) / 2) * 5;
              return <line key={k} x1={mid.x + ux * off - uy * 5} y1={mid.y + uy * off + ux * 5} x2={mid.x + ux * off + uy * 5} y2={mid.y + uy * off - ux * 5} stroke="var(--color-ink)" strokeWidth={2} />;
            })}
            {c.label ? (
              (() => {
                const q = dans(sideLabelPoint(a, b, centre, 5, labelBox(c.label)));
                return (
                  <Txt x={q.x} y={q.y} color={c.couleur}>
                    {c.label}
                  </Txt>
                );
              })()
            ) : null}
          </g>
        );
      })}
      {spec.interieur ? (
        <Txt x={centre.x} y={centre.y} size={12}>
          {spec.interieur}
        </Txt>
      ) : null}
      {(spec.angles ?? []).map((a, i) => {
        const v = pts[a.sommet];
        if (!v) return null;
        const q = angleLabelPoint(v, pts[(a.sommet - 1 + pts.length) % pts.length], pts[(a.sommet + 1) % pts.length], centre);
        return (
          <Txt key={`ang-${i}`} x={q.x} y={q.y} color={a.couleur ?? "orange"} size={12}>
            {a.label}
          </Txt>
        );
      })}
      {spec.sommets.map((s, i) =>
        s.nom ? (
          <g key={`nom-${i}`}>
            <circle cx={pts[i].x} cy={pts[i].y} r={3.5} fill="var(--color-ink)" />
            <Txt {...dans(pointLabelPoint(pts[i], [pts[(i - 1 + pts.length) % pts.length], pts[(i + 1) % pts.length]], 5, labelBox(s.nom)))}>
              {s.nom}
            </Txt>
          </g>
        ) : null,
      )}
      {(spec.points ?? []).map((s, i) => {
        const q = project(f, s);
        const couleur = s.couleur ?? "violet";
        return (
          <g key={`libre-${i}`}>
            <circle cx={q.x} cy={q.y} r={3.5} fill={stroke(couleur)} />
            {s.nom ? (
              <Txt x={q.x + 11} y={q.y - 11} color={couleur}>
                {s.nom}
              </Txt>
            ) : null}
          </g>
        );
      })}
      {(spec.autre?.cotes ?? []).map((c, i) => {
        const a = autres[c.de];
        const b = autres[c.a];
        if (!a || !b || !c.label) return null;
        const q = dans(sideLabelPoint(a, b, centroid(autres), 5, labelBox(c.label)));
        return (
          <Txt key={`ac-${i}`} x={q.x} y={q.y} color={spec.autre?.couleur ?? "orange"}>
            {c.label}
          </Txt>
        );
      })}
    </Svg>
  );
}
