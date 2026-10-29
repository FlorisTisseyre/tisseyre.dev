/* Ported from tanpi (src/components/exercises/Statement.tsx), read-only copy for the showroom demo. */
import type { ReactNode } from "react";
import { Card } from "@/app/demos/tanpi/_tanpi/components/ui/Card";
import { RichText } from "@/app/demos/tanpi/_tanpi/components/ui/RichText";
import type { FigureSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Figure } from "./figures";

/** L'énoncé, puis ce qu'il montre : la figure décrite par l'exercice, ou un dessin à toucher. */
export function Statement({ children, figure, interactive }: { children: string; figure?: FigureSpec; interactive?: ReactNode }) {
  return (
    <Card className="flex flex-col gap-4 p-5">
      <RichText text={children} className="text-base leading-relaxed font-bold sm:text-lg" />
      <Figure spec={figure} />
      {interactive}
    </Card>
  );
}
