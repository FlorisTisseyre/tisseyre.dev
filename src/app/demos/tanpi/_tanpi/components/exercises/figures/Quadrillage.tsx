/* Ported from tanpi (src/components/exercises/figures/Quadrillage.tsx), read-only copy for the showroom demo. */
import type { QuadrillageSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Svg, Txt, WIDTH, stroke } from "./common";

const PAD = 18;

/** Quadrillage sans axes : on compte des carreaux, on ne lit pas des coordonnées. */
export function Quadrillage({ spec, label }: { spec: QuadrillageSpec; label: string }) {
  const c = Math.min((WIDTH - 2 * PAD) / spec.colonnes, 30);
  const w = spec.colonnes * c;
  const x0 = (WIDTH - w) / 2;
  const height = spec.rangees * c + 2 * PAD;
  const px = (x: number) => x0 + x * c;
  const py = (y: number) => PAD + (spec.rangees - y) * c;
  const lignes = [];
  for (let i = 0; i <= spec.colonnes; i++) lignes.push(<line key={`v${i}`} x1={px(i)} y1={py(0)} x2={px(i)} y2={py(spec.rangees)} />);
  for (let j = 0; j <= spec.rangees; j++) lignes.push(<line key={`h${j}`} x1={px(0)} y1={py(j)} x2={px(spec.colonnes)} y2={py(j)} />);
  const tete = (x1: number, y1: number, x2: number, y2: number) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const l = 9;
    return `M ${x2} ${y2} L ${x2 - l * Math.cos(a - 0.45)} ${y2 - l * Math.sin(a - 0.45)} M ${x2} ${y2} L ${x2 - l * Math.cos(a + 0.45)} ${y2 - l * Math.sin(a + 0.45)}`;
  };
  return (
    <Svg height={height} label={label}>
      <g stroke="var(--color-ink)" strokeOpacity={0.18} strokeWidth={1}>
        {lignes}
      </g>
      {(spec.motifs ?? []).map((m, i) => (
        <path
          key={`m${i}`}
          d={`${m.sommets.map((s, k) => `${k ? "L" : "M"} ${px(s.x)} ${py(s.y)}`).join(" ")} Z`}
          fill={m.pointille ? "none" : "var(--color-lilac)"}
          stroke={stroke(m.couleur)}
          strokeWidth={2.5}
          strokeDasharray={m.pointille ? "6 4" : undefined}
          strokeLinejoin="round"
        />
      ))}
      {(spec.trajets ?? []).map((t, i) => {
        // Le chemin se trace à l'horizontale puis à la verticale, comme on le compte au doigt.
        const coude = { x: px(t.x + t.dx), y: py(t.y) };
        const col = stroke(t.couleur ?? "violet");
        return (
          <g key={`t${i}`} stroke={col} strokeWidth={2.5} fill="none" strokeLinecap="round">
            <line x1={px(t.x)} y1={py(t.y)} x2={coude.x} y2={coude.y} strokeDasharray="5 4" />
            <line x1={coude.x} y1={coude.y} x2={px(t.x + t.dx)} y2={py(t.y + t.dy)} strokeDasharray="5 4" />
            <Txt x={(px(t.x) + coude.x) / 2} y={py(t.y) + (t.dy >= 0 ? 13 : -13)} color={t.couleur ?? "violet"} size={12}>
              {`${Math.abs(t.dx)} →`.replace("→", t.dx < 0 ? "←" : "→")}
            </Txt>
            <Txt x={coude.x + (t.dx >= 0 ? 16 : -16)} y={(coude.y + py(t.y + t.dy)) / 2} color={t.couleur ?? "violet"} size={12}>
              {`${Math.abs(t.dy)} ${t.dy < 0 ? "↓" : "↑"}`}
            </Txt>
          </g>
        );
      })}
      {(spec.fleches ?? []).map((a, i) => {
        const col = stroke(a.couleur ?? "orange");
        const [x1, y1, x2, y2] = [px(a.x1), py(a.y1), px(a.x2), py(a.y2)];
        return (
          <g key={`f${i}`}>
            <path d={`M ${x1} ${y1} L ${x2} ${y2} ${tete(x1, y1, x2, y2)}`} stroke={col} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            {a.label ? (
              <Txt x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 12} color={a.couleur ?? "orange"} size={12}>
                {a.label}
              </Txt>
            ) : null}
          </g>
        );
      })}
      {(spec.points ?? []).map((p, i) => (
        <g key={`p${i}`}>
          <circle cx={px(p.x)} cy={py(p.y)} r={4} fill={stroke(p.couleur ?? "encre")} />
          {p.nom ? (
            <Txt x={px(p.x) + 11} y={py(p.y) - 11} color={p.couleur}>
              {p.nom}
            </Txt>
          ) : null}
        </g>
      ))}
    </Svg>
  );
}
