/* Ported from tanpi (src/components/exercises/figures/Secteurs.tsx), read-only copy for the showroom demo. */
import { sectorLabel, sectorPath, sectorRanges } from "@/app/demos/tanpi/_tanpi/lib/figures/geometry";
import { plainLabel } from "@/app/demos/tanpi/_tanpi/lib/figures/label";
import type { SecteursSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Svg, WIDTH, stroke } from "./common";

const R = 78;

/** Roue de la fortune ou camembert : les parts marquées sont celles dont parle l'énoncé. */
export function Secteurs({ spec, label }: { spec: SecteursSpec; label: string }) {
  const height = 2 * R + 40;
  const cx = WIDTH / 2;
  const cy = R + 24;
  const ranges = sectorRanges(spec.parts.map((p) => p.valeur));

  return (
    <Svg height={height} label={label}>
      {spec.parts.map((p, i) => {
        const { from, to } = ranges[i];
        const mid = sectorLabel(cx, cy, R, from, to);
        return (
          <g key={i}>
            <path d={sectorPath(cx, cy, R, from, to)} fill={p.marque ? stroke(p.couleur ?? "violet") : "var(--color-paper)"} stroke="var(--color-ink)" strokeWidth={2} />
            {p.label ? (
              <text x={mid.x} y={mid.y} fontSize={12} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={p.marque ? "var(--color-paper)" : "var(--color-ink)"}>
                {plainLabel(p.label)}
              </text>
            ) : null}
          </g>
        );
      })}
      {spec.roue ? <path d={`M ${cx - 9} ${cy - R - 16} L ${cx + 9} ${cy - R - 16} L ${cx} ${cy - R + 6} Z`} fill="var(--color-tangerine)" stroke="var(--color-ink)" strokeWidth={2} /> : null}
    </Svg>
  );
}
