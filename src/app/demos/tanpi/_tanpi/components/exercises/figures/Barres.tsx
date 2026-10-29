/* Ported from tanpi (src/components/exercises/figures/Barres.tsx), read-only copy for the showroom demo. */
import { barLayout, frenchNumber } from "@/app/demos/tanpi/_tanpi/lib/figures/geometry";
import type { BarresSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Svg, Txt, WIDTH, stroke } from "./common";

const PLOT = { top: 30, height: 150, left: 34, bottom: 46 };

/** Diagramme en barres ; jointives, c'est un histogramme. Une barre inconnue est hachurée. */
export function Barres({ spec, label }: { spec: BarresSpec; label: string }) {
  const height = PLOT.top + PLOT.height + PLOT.bottom;
  const inner = WIDTH - PLOT.left - 12;
  const gap = spec.colle ? 0 : Math.max(4, inner / (spec.barres.length * 6));
  const bars = barLayout(spec.barres.map((b) => (b.inconnue ? 0 : b.valeur)), { width: inner, height: PLOT.height, gap });
  const base = PLOT.top + PLOT.height;
  const max = Math.max(...spec.barres.map((b) => (b.inconnue ? 0 : b.valeur)), 0) || 1;

  return (
    <Svg height={height} label={label}>
      <line x1={PLOT.left} y1={base} x2={WIDTH - 8} y2={base} stroke="var(--color-ink)" strokeWidth={2.5} />
      <line x1={PLOT.left} y1={base} x2={PLOT.left} y2={PLOT.top - 6} stroke="var(--color-ink)" strokeWidth={2.5} />
      {[0, 0.5, 1].map((r) => (
        <Txt key={r} x={PLOT.left - 6} y={base - r * PLOT.height} anchor="end" size={11}>
          {frenchNumber(Math.round(max * r * 100) / 100)}
        </Txt>
      ))}
      {spec.barres.map((b, i) => {
        const r = bars[i];
        const x = PLOT.left + r.x;
        return (
          <g key={`b-${i}`}>
            {b.inconnue ? (
              <rect x={x} y={PLOT.top} width={r.w} height={PLOT.height} fill="none" stroke="var(--color-muted)" strokeWidth={2} strokeDasharray="5 4" />
            ) : (
              <rect x={x} y={PLOT.top + r.y} width={r.w} height={r.h} fill={stroke(b.couleur ?? "violet")} stroke="var(--color-ink)" strokeWidth={2} />
            )}
            <Txt x={x + r.w / 2} y={b.inconnue ? PLOT.top + PLOT.height / 2 : PLOT.top + r.y - 9} size={12} color={b.inconnue ? "encre" : undefined}>
              {b.inconnue ? "?" : frenchNumber(b.valeur)}
            </Txt>
            <Txt x={x + r.w / 2} y={base + 14} size={10}>
              {b.label}
            </Txt>
          </g>
        );
      })}
      {spec.yLabel ? (
        <Txt x={PLOT.left - 26} y={9} anchor="start" size={11}>
          {spec.yLabel}
        </Txt>
      ) : null}
      {spec.xLabel ? (
        <Txt x={WIDTH - 10} y={base + 32} anchor="end" size={11}>
          {spec.xLabel}
        </Txt>
      ) : null}
    </Svg>
  );
}
