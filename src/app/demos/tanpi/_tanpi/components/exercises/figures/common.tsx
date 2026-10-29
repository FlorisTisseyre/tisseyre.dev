/* Ported from tanpi (src/components/exercises/figures/common.tsx), read-only copy for the showroom demo. */
import type { ReactNode } from "react";
import { plainLabel } from "@/app/demos/tanpi/_tanpi/lib/figures/label";
import type { FigureColor } from "@/app/demos/tanpi/_tanpi/lib/figures/types";

export const palette: Record<FigureColor, string> = {
  encre: "var(--color-ink)",
  violet: "var(--color-violet)",
  orange: "var(--color-tangerine)",
  vert: "var(--color-p3)",
  rouge: "var(--color-p1)",
  bleu: "var(--color-p4)",
};

export function stroke(c?: FigureColor): string {
  return palette[c ?? "encre"];
}

/** Largeur de dessin commune : la figure occupe la carte de l'énoncé, jamais plus. */
export const WIDTH = 320;

/**
 * Texte d'une figure : cerné de la couleur du papier pour rester lisible quand il croise un trait
 * ou un quadrillage, sans avoir à ménager un blanc dans le dessin.
 */
export function Txt({
  x,
  y,
  children,
  color,
  anchor = "middle",
  size = 13,
  halo = true,
}: {
  x: number;
  y: number;
  children: string;
  color?: FigureColor;
  anchor?: "start" | "middle" | "end";
  size?: number;
  halo?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={800}
      textAnchor={anchor}
      fill={stroke(color)}
      stroke={halo ? "var(--color-paper)" : undefined}
      strokeWidth={halo ? 4 : undefined}
      paintOrder="stroke"
      dominantBaseline="middle"
    >
      {plainLabel(children)}
    </text>
  );
}

/** Pointe de flèche dessinée en dur : un marker SVG demanderait un identifiant unique par page. */
export function Arrow({ x, y, dir, color }: { x: number; y: number; dir: "droite" | "haut"; color?: FigureColor }) {
  const d = dir === "droite" ? `M ${x - 8} ${y - 5} L ${x} ${y} L ${x - 8} ${y + 5} Z` : `M ${x - 5} ${y + 8} L ${x} ${y} L ${x + 5} ${y + 8} Z`;
  return <path d={d} fill={stroke(color)} />;
}

export function Svg({ height, label, children }: { height: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} className="block w-full max-w-sm" role="img" aria-label={label}>
      {children}
    </svg>
  );
}
