"use client";
/* Ported from tanpi (src/components/student/badgeBits.tsx), read-only copy for the showroom demo. */

import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import Link from "@/app/demos/tanpi/_tanpi/shims/link";
import { useMemo, useSyncExternalStore, type ReactNode } from "react";
import { Badge, BADGE_BOX_RATIO } from "@/app/demos/tanpi/_tanpi/components/brand/Badge";
import { Chip } from "@/app/demos/tanpi/_tanpi/components/ui/Chip";
import { nextPalier, palierIndex, palierLabel, paliers, type Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import type { Niveau } from "@/app/demos/tanpi/_tanpi/lib/referentiel";
import type { ChapterProgress } from "./ProgressionView";

/*
 * Les briques partagées par les écrans élève : le badge d'un chapitre, la jauge des 2K morceaux et la
 * durée de vie. La progression, la fiche d'un chapitre et la session montrent la même chose.
 */

/** Palier en construction : le suivant du badge acquis, Novice si rien n'est acquis, rien au sommet. */
export function building(level: Palier | null): Palier | null {
  return level === null ? "novice" : nextPalier(level);
}

/** Badge acquis : Novice ou plus. Curieux ne se compte pas comme un badge à faire vivre. */
export function isAcquired(chapter: Pick<ChapterProgress, "level">) {
  return chapter.level !== null && chapter.level !== "curieux";
}

/**
 * Curieux gagné sur un chapitre encore à venir, aucun morceau entamé vers Novice : la pièce Curieux se montre
 * pleine plutôt que Novice vide. Curieux récompense la découverte d'un chapitre pas encore vu en classe :
 * dès que la classe l'a pris (« En cours »), ou l'a déjà vu, c'est Novice qui se construit.
 */
export function curieuxSansMorceau(chapter: Pick<ChapterProgress, "level" | "fills" | "status">) {
  return chapter.status === "not_started" && chapter.level === "curieux" && !chapter.fills.some((f) => f > 0);
}

/**
 * Rien de gagné sur ce chapitre : jamais joué, ou Curieux resté sans le moindre morceau sur un chapitre que la
 * classe a pris — la découverte d'avant le cours ne se voit plus une fois le chapitre vu en classe, le badge
 * repart de zéro comme pour un élève qui n'a rien fait. La pièce n'est pas éteinte pour autant : c'est un
 * carton nu, du même gris que le premier morceau vers Novice, elle n'a juste rien à dire sous elle.
 */
export function rienDeGagne(chapter: Pick<ChapterProgress, "level" | "fills" | "status">) {
  if (chapter.level === null) return true;
  return chapter.level === "curieux" && chapter.status !== "not_started" && !chapter.fills.some((f) => f > 0);
}

/*
 * Badge dont l'échéance est passée. Au-dessus du plancher, cela n'arrive jamais : le cran est tombé et
 * l'échéance a déjà été replacée. Il ne reste donc ici que le badge au plancher, qui n'a plus rien à
 * perdre et demande seulement une révision.
 */
export function isLate(chapter: Pick<ChapterProgress, "daysLeft">) {
  return chapter.daysLeft !== null && chapter.daysLeft <= 0;
}

/** Ce badge a déjà été plus haut : un cran est tombé faute de révision. */
export function hasFallen(chapter: Pick<ChapterProgress, "level" | "peak">) {
  return !!chapter.level && !!chapter.peak && palierIndex(chapter.peak) > palierIndex(chapter.level);
}

/** Morceaux gagnés et morceaux du palier en construction : 2 par compétence. */
export function pieces(fills: number[], k: number) {
  const done = fills.reduce((s, f) => s + Math.round(f * 2), 0);
  return { done, total: 2 * k };
}

/**
 * Le badge d'un chapitre, toujours la même pièce à deux tons : acquis (Novice ou plus) et pas au sommet →
 * pourtour et bande dans la couleur pleine du palier acquis (`base`), parts qui montent vers le suivant
 * (`chapter.fills`) ; au sommet (Explorateur) → pièce pleine, sans base ; Curieux avec des morceaux entamés →
 * Novice en construction sur le gris du carton nu ; Curieux sans morceau sur un chapitre à venir → pièce
 * Curieux elle-même, pleine ; rien de gagné (`rienDeGagne`) → pièce Novice vide, sur le carton nu.
 */
export function ChapterBadgeView({
  chapter,
  size,
  cracking = false,
  spinning = false,
  interactive = false,
}: {
  chapter: ChapterProgress;
  size: number;
  cracking?: boolean;
  spinning?: boolean;
  /** Laisse la pièce prendre le clic pour son demi-tour. Par défaut non : presque partout elle est dans un lien, et le demi-tour mourrait dans la navigation. */
  interactive?: boolean;
}) {
  const acquired = isAcquired(chapter);
  const atTop = chapter.level === "explorateur";
  const bareCurieux = curieuxSansMorceau(chapter);
  const full = Array.from({ length: chapter.k }, () => 1);
  const level: Palier = atTop ? "explorateur" : bareCurieux ? "curieux" : acquired ? nextPalier(chapter.level!)! : "novice";
  const fills = atTop || bareCurieux ? full : chapter.fills;
  return (
    <span
      className={`relative inline-block ${interactive ? "" : "pointer-events-none"}`}
      /* Le cadre réserve l'ombre au sol, qui déborde sous la pièce : sinon le texte posé dessous l'attrape. */
      style={{ width: size, height: Math.round(size * BADGE_BOX_RATIO) }}
    >
      <Badge k={chapter.k} level={level} fills={fills} chapterCode={chapter.code} theme={chapter.theme} size={size} spinning={spinning} cracked={false} cracking={cracking} />
    </span>
  );
}

/** La couleur de chaque palier, pour la jauge des morceaux comme pour l'échelle des crans. */
const palierBg: Record<Palier, string> = { curieux: "bg-[#e9e4ff]", novice: "bg-[#e5484d]", apprenti: "bg-[#f59e0b]", confirme: "bg-[#22c55e]", expert: "bg-[#2563eb]", explorateur: "bg-[#7c3aed]" };

/** État d'un cran de l'échelle : gagné, en train de se construire, ou encore à venir. */
export type CranState = "acquis" | "construction" | "avenir";

/**
 * L'échelle des cinq crans Novice → Explorateur pour un chapitre : ce qui est acquis, le cran qui se
 * construit, ce qui reste. Curieux n'est pas un cran de l'échelle : il se gagne à la découverte, il ne se
 * range pas entre deux badges.
 */
export function palierScale(chapter: Pick<ChapterProgress, "level">): { palier: Palier; state: CranState }[] {
  const next = building(chapter.level);
  return paliers.slice(1).map((palier) => ({
    palier,
    state: next === null || palierIndex(palier) < palierIndex(next) ? "acquis" : palier === next ? "construction" : "avenir",
  }));
}

/**
 * L'échelle des paliers sous le badge : un point par cran, jamais la pièce elle-même. Le badge en grand
 * montre déjà le cran en construction ; la rangée ne le redessinait pas plus petit, elle disait la même
 * chose deux fois. Elle ne répond plus qu'à une question : où j'en suis sur les cinq.
 */
export function PalierRow({ chapter, className = "" }: { chapter: ChapterProgress; className?: string }) {
  const { done, total } = pieces(chapter.fills, chapter.k);
  const scale = palierScale(chapter);
  const label = scale
    .map(({ palier, state }) => {
      if (state === "acquis") return `${palierLabel(palier)} acquis`;
      if (state === "construction") return `${palierLabel(palier)} en cours ${done}/${total}`;
      return `${palierLabel(palier)} à faire`;
    })
    .join(", ");
  return (
    <div className={`flex items-center gap-2 ${className}`} role="img" aria-label={label}>
      {scale.map(({ palier, state }) => (
        <span
          key={palier}
          aria-hidden="true"
          className={`flex items-center justify-center rounded-full border-2 border-[#1a1a1f] ${state === "construction" ? `h-4 w-4 ${palierBg[palier]}` : state === "acquis" ? `h-3 w-3 ${palierBg[palier]}` : "bg-[#e3ded4] h-3 w-3"}`}
        >
          {state === "construction" ? <span className="block h-1.5 w-1.5 rounded-full bg-white" /> : null}
        </span>
      ))}
    </div>
  );
}

/**
 * « Vers Palier », avec le compte des morceaux dès le premier gagné, ou « Tu y es presque » à partir de 75 %.
 * Utilisé par `progressLine` et par le bandeau de session, qui connaît directement le palier en construction.
 */
export function towardLine(next: Palier, fills: number[], k: number): string {
  const { done, total } = pieces(fills, k);
  if (done === 0) return `${t("Vers", "Towards")} ${palierLabel(next)}`;
  return done / total >= 0.75 ? `${t("Tu y es presque", "Nearly there")} · ${done}/${total}` : `${t("Vers", "Towards")} ${palierLabel(next)} · ${done}/${total}`;
}

/**
 * Ligne d'état sous la pièce : où en est le palier en construction. Rien quand rien n'est gagné ; «
 * Curieux » pour un Curieux sans morceau ; « Badge Explorateur » au sommet ; sinon « Vers Palier · n/total »,
 * qui devient « Tu y es presque · n/total » à partir de 75 %.
 */
export function progressLine(chapter: Pick<ChapterProgress, "level" | "fills" | "k" | "status">): string | null {
  if (rienDeGagne(chapter)) return null;
  const next = building(chapter.level);
  if (next === null) return "Badge Explorateur";
  if (curieuxSansMorceau(chapter)) return "Curieux";
  return towardLine(next, chapter.fills, chapter.k);
}

/**
 * Jauge du palier en construction : un cran par morceau (2 par compétence).
 * `role="img"` : sans lui, l'`aria-label` d'un span générique est ignoré des lecteurs d'écran.
 */
export function Gauge({ done, total, level, className = "" }: { done: number; total: number; level: Palier; className?: string }) {
  return (
    <span role="img" className={`flex gap-0.5 ${className}`} aria-label={t(`${done} morceau${done > 1 ? "x" : ""} sur ${total}`, `${done} of ${total} pieces`)}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={`h-2.5 flex-1 rounded-[3px] border-2 border-[#1a1a1f] transition-colors duration-300 ${i < done ? palierBg[level] : "bg-white"}`} />
      ))}
    </span>
  );
}

/*
 * Ce que l'élève risque, en une phrase. On ne parle de cran perdu que s'il y en a un à perdre : un badge
 * au plancher ne tombera pas, et lui annoncer une échéance serait une menace en l'air — celle-là même
 * que les élèves ont eu raison de ne pas prendre au sérieux.
 */
export function lifeSentence(daysLeft: number | null, atFloor = false): string | null {
  if (daysLeft === null) return null;
  if (atFloor) return daysLeft <= 0 ? "À réviser" : `Révise-le dans ${daysLeft} jours`;
  if (daysLeft <= 0) return "Un cran vient de tomber";
  if (daysLeft <= 1) return "Tu perds un cran demain";
  if (daysLeft <= 3) return `Un cran tombe dans ${daysLeft} jours`;
  return `Tient encore ${daysLeft} jours`;
}

/** Ce que le badge risque : discret tant qu'il reste du temps, visible quand un cran approche. */
export function Life({ chapter, compact = false }: { chapter: ChapterProgress; compact?: boolean }) {
  const d = chapter.daysLeft;
  if (d === null) return null;
  const cls = compact ? "text-[11px]" : "ml-2 text-xs";
  // Au plancher il n'y a plus de cran à perdre : on invite à réviser, on ne menace pas.
  if (chapter.atFloor) return d <= 0 ? <span className={`${cls} text-[#5c5a66] font-bold`}>à réviser</span> : <span className={`${cls} text-[#5c5a66] font-bold`}>{compact ? `${d} j` : `encore ${d} jours`}</span>;
  if (d <= 0) return <span className={`${cls} rounded-full border-2 border-[#1a1a1f] bg-[#ff7a1a] px-1.5 py-px font-extrabold`}>un cran perdu</span>;
  if (d <= 1) return <span className={`${cls} rounded-full border-2 border-[#1a1a1f] bg-[#ffd166] px-1.5 py-px font-extrabold`}>un cran demain</span>;
  if (d <= 3) return <span className={`${cls} rounded-full border-2 border-[#1a1a1f] bg-[#ffd166] px-1.5 py-px font-extrabold`}>{compact ? `${d} j` : `un cran dans ${d} jours`}</span>;
  return <span className={`${cls} text-[#5c5a66] font-bold`}>{compact ? `${d} j` : `tient encore ${d} jours`}</span>;
}

/**
 * En-tête d'un chapitre : la pièce en grand, le titre, la rangée des paliers, la ligne d'état et la durée de
 * vie du badge acquis. Partagé par la carte « En cours » de la progression et la fiche du chapitre, à la
 * taille de la pièce près (`size`) et au niveau de titre près (`as`, pour n'avoir qu'un seul vrai h1 par page).
 */
export function ChapterHeader({ chapter, size, as: As = "h2", cracking = false, interactive = false }: { chapter: ChapterProgress; size: number; as?: "h1" | "h2" | "h3"; cracking?: boolean; interactive?: boolean }) {
  const next = building(chapter.level);
  const acquired = isAcquired(chapter);
  const urgent = chapter.daysLeft !== null && !chapter.atFloor && chapter.daysLeft <= 3;
  const life = lifeSentence(chapter.daysLeft, chapter.atFloor);
  const state = progressLine(chapter);
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <ChapterBadgeView chapter={chapter} size={size} cracking={cracking} interactive={interactive} />
      <As className="font-display text-3xl leading-none">{chapter.title}</As>
      <PalierRow chapter={chapter} />
      {state ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm font-bold">{state}</span>
          {acquired && life ? <Chip tone={urgent ? "sun" : "muted"}>{life}</Chip> : null}
          {/* Le sommet atteint reste écrit, même une fois le cran retombé : ce qui a été su a été su. */}
          {hasFallen(chapter) ? <Chip tone="muted">tu as été {palierLabel(chapter.peak!)}</Chip> : null}
        </div>
      ) : null}
      {interactive && next === null ? <p className="text-[#5c5a66] text-xs font-bold">Touche le badge pour le retourner.</p> : null}
    </header>
  );
}

/** La grille des tuiles : trois colonnes sur téléphone, quatre à partir de l'iPad. */
export function ChapterGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4">{children}</div>;
}

/**
 * La pastille d'année d'un chapitre hors programme de la classe (« 5e », « 3e »). Partagée par la tuile
 * élève et par la grille de la fiche prof : sans elle, « Autres années » ne dit jamais laquelle.
 */
export function YearPastille({ year, inline = false }: { year: Niveau | undefined; inline?: boolean }) {
  if (!year) return null;
  return <span className={`rounded-full border-2 border-[#1a1a1f] bg-white px-1.5 py-px text-[10px] leading-tight font-extrabold ${inline ? "" : "absolute -top-1 -right-1"}`}>{year}</span>;
}

/**
 * Une tuile de chapitre : son badge, son titre, où il en est. Partagée par la progression et par la page
 * d'une autre année. Un chapitre qui n'est pas de l'année de l'élève porte sa pastille (« 5e », « 3e »).
 */
export function ChapterTile({ chapter, href, cracking = false }: { chapter: ChapterProgress; href: string; cracking?: boolean }) {
  const acquired = isAcquired(chapter);
  const size = useTileSize();
  const line = progressLine(chapter);
  const showLine = line !== null && !curieuxSansMorceau(chapter);
  return (
    <Link href={href} className="rounded-[14px] flex flex-col items-center gap-1.5 p-1 text-center pressable">
      <span className="relative inline-flex">
        <ChapterBadgeView chapter={chapter} size={size} cracking={cracking} />
        <YearPastille year={chapter.otherYear} />
      </span>
      <span className="line-clamp-2 text-xs leading-tight font-extrabold">{chapter.title}</span>
      {showLine ? <span className="text-[#5c5a66] text-[11px] font-bold">{line}</span> : null}
      {acquired ? <Life chapter={chapter} compact /> : null}
    </Link>
  );
}

function matches(query: string): boolean {
  return typeof window !== "undefined" && window.matchMedia(query).matches;
}

/** Vrai quand la fenêtre correspond à la requête média ; faux au rendu serveur. */
export function useMedia(query: string): boolean {
  const subscribe = useMemo(
    () => (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => matches(query),
    () => false,
  );
}

/**
 * Taille d'un badge en grille : il remplit sa colonne. Trois colonnes jusqu'à `sm`, quatre au-delà ; la
 * colonne la plus étroite (téléphone de 375 px) fait 109 px, celle de la grille à quatre 144 px. En dessous
 * de 375 px de large, la pièce reprend sa taille d'avant, sinon elle déborderait de sa colonne.
 */
export function useTileSize(): number {
  const wide = useMedia("(min-width: 640px)");
  const roomy = useMedia("(min-width: 375px)");
  if (wide) return 136;
  return roomy ? 104 : 88;
}
