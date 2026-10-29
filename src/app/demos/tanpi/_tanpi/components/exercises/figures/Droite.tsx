/* Ported from tanpi (src/components/exercises/figures/Droite.tsx), read-only copy for the showroom demo. */
import { chiffreTous, frenchNumber, ticks } from "@/app/demos/tanpi/_tanpi/lib/figures/geometry";
import type { DroiteSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Arrow, Svg, Txt, WIDTH, stroke } from "./common";

const PAD = 22;

/** Droite graduée : relatifs, fractions, abscisses. Les points nommés se posent dessus. */
export function Droite({ spec, label }: { spec: DroiteSpec; label: string }) {
  const hasSauts = Boolean(spec.sauts?.length);
  const axeY = hasSauts ? 64 : 34;
  const height = axeY + (hasSauts ? 54 : 42);
  const span = spec.max - spec.min || 1;
  const scale = (WIDTH - 2 * PAD) / span;
  const X = (v: number) => PAD + (v - spec.min) * scale;
  const all = ticks(spec.min, spec.max, spec.pas);
  const every = Math.max(1, Math.round(spec.chiffreTous ?? chiffreTous(all.length, WIDTH - 2 * PAD)));

  return (
    <Svg height={height} label={label}>
      <line x1={PAD - 12} y1={axeY} x2={WIDTH - PAD + 12} y2={axeY} stroke="var(--color-ink)" strokeWidth={2.5} />
      <Arrow x={WIDTH - PAD + 12} y={axeY} dir="droite" />
      {all.map((v, i) => {
        const chiffre = i % every === 0;
        return (
          <g key={v}>
            <line x1={X(v)} y1={axeY - (chiffre ? 7 : 4)} x2={X(v)} y2={axeY + (chiffre ? 7 : 4)} stroke="var(--color-ink)" strokeWidth={chiffre ? 2 : 1.5} />
            {chiffre ? (
              <Txt x={X(v)} y={axeY + 20}>
                {frenchNumber(v) + (spec.unite && v === spec.max ? ` ${spec.unite}` : "")}
              </Txt>
            ) : null}
          </g>
        );
      })}
      {(spec.sauts ?? []).map((s, i) => {
        const x1 = X(s.de);
        const x2 = X(s.a);
        const top = axeY - 34;
        return (
          <g key={`saut-${i}`}>
            <path d={`M ${x1} ${axeY - 10} C ${x1} ${top} ${x2} ${top} ${x2} ${axeY - 10}`} fill="none" stroke={stroke(s.couleur ?? "violet")} strokeWidth={2.5} />
            <Arrow x={x2} y={axeY - 10} dir="haut" color={s.couleur ?? "violet"} />
            {s.label ? (
              <Txt x={(x1 + x2) / 2} y={top - 2} color={s.couleur ?? "violet"}>
                {s.label}
              </Txt>
            ) : null}
          </g>
        );
      })}
      {(spec.points ?? []).map((p, i) => (
        <g key={`pt-${i}`}>
          <circle cx={X(p.x)} cy={axeY} r={5} fill={stroke(p.couleur ?? "violet")} />
          <Txt x={X(p.x)} y={hasSauts ? axeY + 36 : axeY - 16} color={p.couleur ?? "violet"}>
            {p.inconnu ? `${p.label ?? ""} ?`.trim() : (p.label ?? frenchNumber(p.x))}
          </Txt>
        </g>
      ))}
    </Svg>
  );
}
