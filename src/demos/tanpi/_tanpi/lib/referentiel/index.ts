/* Ported from tanpi (src/lib/referentiel/index.ts), read-only copy for the showroom demo. */
import { chapters3e2020 } from "./3e-2020";
import { chapters4e2020 } from "./4e-2020";
import { chapters5e2026 } from "./5e-2026";
import { chapters6e2025 } from "./6e-2025";
import type { ChapterDef, CompetenceDef, Niveau } from "./types";

export * from "./types";

export const chapters: ChapterDef[] = [...chapters6e2025, ...chapters5e2026, ...chapters4e2020, ...chapters3e2020];

export const competences: (CompetenceDef & { chapterCode: string; niveau: Niveau })[] = chapters.flatMap((c) =>
  c.competences.map((k) => ({ ...k, chapterCode: c.code, niveau: c.niveau })),
);

export function chaptersForNiveau(niveau: Niveau): ChapterDef[] {
  return chapters.filter((c) => c.niveau === niveau);
}

export function findCompetence(code: string) {
  return competences.find((c) => c.code === code);
}
