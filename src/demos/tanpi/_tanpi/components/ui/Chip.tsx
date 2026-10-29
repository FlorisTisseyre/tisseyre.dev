/* Ported from tanpi (src/components/ui/Chip.tsx), read-only copy for the showroom demo. */
import type { HTMLAttributes } from "react";

type Tone = "neutral" | "sun" | "mint" | "lilac" | "muted";

const tones: Record<Tone, string> = {
  neutral: "bg-white text-[#1a1a1f]",
  sun: "bg-[#ffd166] text-[#1a1a1f]",
  mint: "bg-[#6ee7b7] text-[#1a1a1f]",
  lilac: "bg-[#e9e4ff] text-[#1a1a1f]",
  muted: "bg-white text-[#5c5a66]",
};

export type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: Tone;
  selected?: boolean;
  /** Chip cliquable : hauteur portée à 44 px, pour le pouce. */
  tap?: boolean;
  /** Autorise le retour à la ligne : pour un texte long sur petit écran. */
  wrap?: boolean;
};

export function Chip({ tone = "neutral", selected = false, tap = false, wrap = false, className = "", children, ...rest }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#1a1a1f] px-3 py-1.5 text-sm font-extrabold ${wrap ? "leading-tight" : "whitespace-nowrap leading-none"} ${tap ? "min-h-11 px-4" : ""} ${tones[tone]} ${selected ? "shadow-[2px_2px_0_#1a1a1f]" : ""} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
