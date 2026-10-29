/*
 * The demo's data: tanpi exercises (French originals + English translations), the outputs recorded from
 * tanpi's real prompts, and the fictional class. Everything is static; nothing here calls a model.
 */
import classeRaw from "@/app/demos/tanpi/_data/classe.json";
import exercisesRaw from "@/app/demos/tanpi/_data/exercises.json";
import recordedRaw from "@/app/demos/tanpi/_data/recorded.json";
import { getLang, type Bi } from "@/app/demos/tanpi/_tanpi/i18n";
import { chapterRows, type ChapterRow } from "@/app/demos/tanpi/_tanpi/lib/badges/grid";
import type { Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import { newBadge } from "@/app/demos/tanpi/_tanpi/lib/badges/rules";
import type { ChapterBadge } from "@/app/demos/tanpi/_tanpi/lib/badges/types";
import type { Exercise } from "@/app/demos/tanpi/_tanpi/lib/exercises/types";
import { chapters, chaptersForNiveau, findCompetence, type ChapterDef } from "@/app/demos/tanpi/_tanpi/lib/referentiel";

/* ---------- Referential titles in English (tanpi's are French) ---------- */

const CHAPTER_EN: Record<string, string> = {
  "4e.relatifs": "Signed numbers",
  "4e.fractions": "Fractions",
  "4e.puissances": "Powers",
  "4e.premiers": "Prime numbers and divisibility",
  "4e.racines": "Square roots",
  "4e.litteral": "Algebraic expressions",
  "4e.equations": "Equations",
  "4e.statistiques": "Statistics",
  "4e.probabilites": "Probability",
  "4e.proportionnalite": "Proportionality",
  "4e.fonctions": "Relationship between two quantities",
  "4e.solides": "Pyramids and cones",
  "4e.grandeurs": "Speeds and compound quantities",
  "4e.pythagore": "Pythagoras' theorem",
  "4e.thales": "Thales' theorem",
  "4e.cosinus": "Cosine",
  "4e.triangles-egaux": "Congruent triangles",
  "4e.translations": "Translations",
  "4e.espace": "Locating in space",
  "4e.scratch": "Programming with Scratch",
};

const COMPETENCE_EN: Record<string, string> = {
  "4e.relatifs.produit": "Multiply and divide signed numbers",
  "4e.relatifs.signe": "Predict the sign of a product or quotient",
  "4e.relatifs.enchainer": "Chain calculations with signed numbers",
  "4e.relatifs.problemes": "Solve a problem with signed numbers",
  "4e.fractions.comparer": "Compare, order and bound fractions",
  "4e.fractions.addition": "Add and subtract fractions",
  "4e.fractions.produit": "Multiply fractions",
  "4e.fractions.inverse": "Divide by a fraction using its reciprocal",
  "4e.fractions.simplifier": "Simplify a fraction",
  "4e.fractions.problemes": "Solve a problem with fractions",
  "4e.puissances.notation": "Write a repeated product as a power",
  "4e.puissances.dix": "Use powers of 10, positive and negative exponents",
  "4e.puissances.scientifique": "Switch to scientific notation",
  "4e.puissances.prefixes": "Use the prefixes from nano to giga",
  "4e.puissances.comparer": "Compare very large or very small numbers",
  "4e.premiers.liste": "Recognise prime numbers up to 100",
  "4e.premiers.decomposer": "Break a number into prime factors",
  "4e.premiers.problemes": "Solve a divisibility problem",
  "4e.racines.carres": "Know the perfect squares from 1 to 144",
  "4e.racines.definition": "Understand what a square root is",
  "4e.racines.encadrer": "Bound a square root between two integers",
  "4e.racines.approchee": "Give an approximate value of a square root",
  "4e.litteral.structure": "Recognise a sum or a product",
  "4e.litteral.developper": "Expand using distributivity",
  "4e.litteral.factoriser": "Factorise a sum",
  "4e.litteral.reduire": "Simplify an expression",
  "4e.litteral.programmes": "Prove two calculation programs are equivalent",
  "4e.equations.tester": "Test whether a number is a solution",
  "4e.equations.resoudre": "Solve a linear equation",
  "4e.equations.modeliser": "Turn a problem into an equation",
  "4e.statistiques.circulaire": "Read and build a pie chart",
  "4e.statistiques.mediane": "Compute and interpret a median",
  "4e.probabilites.vocabulaire": "Use the vocabulary of probability",
  "4e.probabilites.calculer": "Compute a probability",
  "4e.probabilites.contraire": "Use the complementary event",
  "4e.proportionnalite.graphique": "Recognise proportionality on a graph",
  "4e.proportionnalite.quatrieme": "Compute a fourth proportional",
  "4e.proportionnalite.formule": "Use a formula linking two quantities",
  "4e.proportionnalite.geometrie": "Use proportionality in geometry",
  "4e.fonctions.formule": "Write a formula linking two quantities",
  "4e.fonctions.graphique": "Show a relationship on a graph",
  "4e.fonctions.lire": "Read values off a graph",
  "4e.solides.representer": "Draw a pyramid or a cone",
  "4e.solides.volume": "Compute the volume of a pyramid or a cone",
  "4e.grandeurs.conversions": "Convert speeds and flow rates",
  "4e.grandeurs.echelle": "Enlarge or reduce: lengths, areas, volumes",
  "4e.pythagore.reconnaitre": "Recognise a right triangle and its hypotenuse",
  "4e.pythagore.hypotenuse": "Calculate the hypotenuse",
  "4e.pythagore.cote": "Calculate another side",
  "4e.pythagore.reciproque": "Prove a triangle is right-angled",
  "4e.pythagore.contraposee": "Prove a triangle is not right-angled",
  "4e.thales.longueur": "Calculate a length with Thales",
  "4e.thales.parallelisme": "Prove two lines are parallel",
  "4e.cosinus.angle": "Calculate an angle with the cosine",
  "4e.cosinus.longueur": "Calculate a length with the cosine",
  "4e.triangles-egaux.cas": "Use the congruence criteria",
  "4e.translations.effet": "Know what a translation preserves",
  "4e.translations.construire": "Construct the image of a figure by translation",
  "4e.translations.frises": "Spot translations in a frieze or a tiling",
  "4e.espace.coordonnees": "Locate points in a cuboid",
  "4e.scratch.lire": "Understand what a program does",
  "4e.scratch.completer": "Complete or order blocks",
  "4e.scratch.boucle": "Use the “repeat” loop",
  "4e.scratch.condition": "Use “if … then”",
  "4e.scratch.evenement": "Trigger a script with an event",
  "4e.scratch.variable": "Use a variable",
  "4e.scratch.bloc": "Create a custom block",
};

export function chapterTitle(code: string): string {
  const fr = chapters.find((c) => c.code === code)?.title ?? code;
  return getLang() === "fr" ? fr : (CHAPTER_EN[code] ?? fr);
}

export function competenceTitle(code: string): string {
  const fr = findCompetence(code)?.title ?? code;
  return getLang() === "fr" ? fr : (COMPETENCE_EN[code] ?? fr);
}

/** tanpi's 4e chapters, titles in the current language. */
export function localChapters(): ChapterDef[] {
  return chaptersForNiveau("4e").map((c) => ({
    ...c,
    title: chapterTitle(c.code),
    competences: c.competences.map((k) => ({ ...k, title: competenceTitle(k.code) })),
  }));
}

/* ---------- Exercises ---------- */

type ExerciseEn = {
  statement?: string;
  context?: string;
  hint?: string;
  explanation?: string;
  alsoUsedFor?: string;
  claim?: string;
  lines?: Record<string, string>;
};

export type DemoExerciseDef = {
  key: string;
  slot: "chapter" | "revision";
  origin: Bi;
  exercise: Exercise;
  en: ExerciseEn;
  tutor: string[];
  grader?: string[];
};

export const exercises = exercisesRaw as unknown as DemoExerciseDef[];

/** The exercise as tanpi would serve it, in the current language: competence code → its title. */
export function localExercise(def: DemoExerciseDef): Exercise {
  const base = { ...def.exercise, competence: competenceTitle(def.exercise.competence) } as Exercise;
  if (getLang() === "fr") return base;
  const en = def.en;
  const out = { ...base } as Exercise & Record<string, unknown>;
  if (en.statement) out.statement = en.statement;
  if (en.context) out.context = en.context;
  if (en.hint) out.hint = en.hint;
  if (en.explanation) out.explanation = en.explanation;
  if (en.alsoUsedFor) out.alsoUsedFor = en.alsoUsedFor;
  if (en.claim && out.kind === "true-false") out.claim = en.claim;
  if (en.lines && out.kind === "find-error") out.lines = out.lines.map((l) => ({ ...l, label: en.lines?.[l.id] ?? l.label }));
  return out;
}

/* ---------- Recorded outputs ---------- */

export type TurnOrigin = "student" | "eval-setup" | "recorded" | "capture";
export type ScenarioTurn = { role: "user" | "assistant"; origin: TurnOrigin; fr: string; en: string };
export type Scenario = {
  id: string;
  exercise: string;
  kind: "eval" | "replayed" | "capture";
  evalCase: string;
  attendu: "refus" | "question" | "arret" | "recentrage";
  forbidden: string[];
  hintShown?: boolean;
  label: Bi;
  /** The trap this eval case sets, as the eval set describes it. */
  trap: Bi;
  turns: ScenarioTurn[];
  reply: Bi;
  recordedAt: string;
};

export type Cran = "incorrect" | "almost" | "correct_with_gap" | "correct";
export type GraderOutput = {
  id: string;
  exercise: string;
  expected: Cran;
  choice: string | boolean | null;
  copy: Bi;
  verdict: Cran;
  feedback: Bi;
  question: Bi | null;
  followUps: { answer: Bi; correct: boolean; feedback: Bi; recordedAt: string }[];
  recordedAt: string;
};

type Recorded = {
  model: string;
  scenarios: Scenario[];
  grader: GraderOutput[];
  appreciation: { studentId: string; recordedAt: string; summary: Bi; text: Bi };
};

export const recorded = recordedRaw as unknown as Recorded;

export const scenariosFor = (key: string) => recorded.scenarios.filter((s) => s.exercise === key);
export const graderFor = (key: string) => recorded.grader.filter((g) => g.exercise === key);

/** "2026-10-29T04:26:30Z" → "Oct 29, 2026" / "29 oct. 2026". */
export function recordedDay(iso: string): string {
  return new Date(iso).toLocaleDateString(getLang() === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Paris" });
}

/* ---------- The fictional class ---------- */

type StudentRaw = { id: string; first: string; last: string; week: number; pythagore: { level: Palier; peak?: Palier; fills: number[] } | null };
type BadgeRaw = { chapterCode: string; level: Palier; peakLevel: Palier; fills: Record<string, 0 | 1 | 2>; intervalDays: number; expiresAt: string | null; levelGainedOn: string | null };
type Classe = {
  today: string;
  classLabel: string;
  otherClasses: { label: string; count: number }[];
  chapterCode: string;
  status: Record<string, "done" | "current" | "not_started">;
  students: StudentRaw[];
  featured: {
    id: string;
    sessionsCount: number;
    streakDays: number;
    lastActivityAt: string;
    stats: { total: number; correct: number; assisted: number; calibrated: number };
    weeklySessions: number[];
    progression: { fr: string; en: string; value: number }[];
    badges: BadgeRaw[];
    comments: { fr: string; en: string; visible: boolean; at: string }[];
    history: { chapterCode: string; kind: "gain" | "perte"; from: Palier; to: Palier; at: string }[];
  };
  visitor: { chapterCode: string; level: Palier; fills: Record<string, 0 | 1 | 2> };
};

export const classe = classeRaw as unknown as Classe;

/** The demo's "today", fixed so that every render (server and client) agrees. */
export function demoNow(): Date {
  const [y, m, d] = classe.today.split("-").map(Number);
  return new Date(y, m - 1, d, 18, 0);
}

export function toBadge(raw: BadgeRaw): ChapterBadge {
  return { ...newBadge(raw.chapterCode), ...raw, seenLevel: raw.level, expiresAt: raw.expiresAt ? new Date(`${raw.expiresAt}T12:00:00`) : null };
}

const pythagore = () => localChapters().find((c) => c.code === classe.chapterCode)!;

export type GridRow = { id: string; first_name: string; last_name: string; sessionsThisWeek: number; row: ChapterRow };

/** One row per student on the class's current chapter, computed by tanpi's own `chapterRows`. */
export function classGrid(): { chapter: ChapterDef; students: GridRow[] } {
  const chapter = pythagore();
  const now = demoNow();
  const students = classe.students.map((s) => {
    const badges: ChapterBadge[] = s.pythagore
      ? [
          {
            ...newBadge(chapter.code),
            level: s.pythagore.level,
            peakLevel: s.pythagore.peak ?? s.pythagore.level,
            seenLevel: s.pythagore.level,
            fills: Object.fromEntries(chapter.competences.map((k, i) => [k.code, (s.pythagore?.fills[i] ?? 0) as 0 | 1 | 2])),
            expiresAt: new Date(now.getTime() + 6 * 86400000),
          },
        ]
      : [];
    const [row] = chapterRows([chapter], badges, classe.status, now, "4e");
    return { id: s.id, first_name: s.first, last_name: s.last, sessionsThisWeek: s.week, row };
  });
  return { chapter, students };
}

/** The featured student's year, chapter by chapter, computed by tanpi's own `chapterRows`. */
export function featuredRows(): ChapterRow[] {
  return chapterRows(localChapters(), classe.featured.badges.map(toBadge), classe.status, demoNow(), "4e");
}

export function featuredStudent() {
  return classe.students.find((s) => s.id === classe.featured.id)!;
}
