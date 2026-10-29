"use client";
/* Ported from tanpi (src/components/brand/Badge.tsx), read-only copy for the showroom demo. */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { rng, seedFrom } from "@/app/demos/tanpi/_tanpi/lib/generators/random";
import { ChapterIcon } from "./ChapterIcon";
import { PalierMascot } from "./TanPi";
import { palierIndex, paliers, type Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import type { Theme } from "@/app/demos/tanpi/_tanpi/lib/referentiel";

/*
 * Prototype : le badge d'un chapitre est une pièce en carton épais, découpée en K parts (K = nombre de
 * compétences). 1 = disque, 2 = carré coupé en diagonale, K ≥ 3 = polygone à K côtés en K triangles.
 * Trois couleurs : blanc pour le pictogramme, du premier morceau au badge fini ; la couleur du palier en
 * construction pour ce qui est rempli ; celle du palier déjà acquis — ou le gris du carton nu quand il n'y a
 * encore rien dessous — pour le pourtour et ce qui reste à remplir. Les deux dégradés ont le même éclairage.
 * En construction, chaque part est un récipient qui se remplit par le bas, un morceau à la fois. Complète : les traits entre les parts se gomment vers le centre, puis, au choix (`seal`), la lumière
 * se change en spot qui part de la lampe et fait le tour de la pièce (le centre des dégradés se resserre et
 * tourne, un tiret lumineux court sur le pourtour) avant que la pièce prenne son épaisseur, ou bien la pièce
 * prend son épaisseur et tournoie à toute vitesse avant de freiner sur son recto. Prisme CSS 3D (recto,
 * verso, tranches), demi-tour au tap.
 *
 * Éclairage : une lumière fixe, en haut à droite devant l'écran. La rotation est pilotée en JS et, à chaque
 * image, on recalcule pour chaque face (recto, verso, chaque tranche) sa normale dans le monde, donc sa
 * luminosité (Lambert). Le reflet des faces reste en haut à droite de la face visible : quand une face est
 * visible, sa droite est la droite de l'écran (le verso est tourné de 180° dans la pièce, la pièce de 180°
 * pour le montrer : ça s'annule, rien n'est en miroir).
 *
 * Fissure (badge acquis dont la durée de vie est dépassée) : `cracked` découpe la pièce en 3 fragments
 * (clip-path chacun sur le dessin complet de la face), légèrement écartés et désalignés au repos. Pendant
 * qu'elle est cassée, la pièce reste à plat (pas d'épaisseur 3D, pas de verso) même si elle serait par
 * ailleurs complète et recollée : simplification assumée, la tranche 3D par arête ne sait pas se fragmenter.
 * `cracking` joue une fois la cassure (tremblement, puis chute des fragments, puis repos écarté) ; le
 * recollage (retour à `cracked=false`) ressoude les fragments puis rejoue le `seal` existant.
 */

const R0 = 88;
const RMAX = 112;
const BOX = 2 * (RMAX + 8);
/** Marge basse supplémentaire du viewBox pour loger l'ombre sans la couper, sans changer l'échelle de la pièce. */
const SHADOW_MARGIN = 60;
const BOX_H = BOX + SHADOW_MARGIN;

/**
 * Direction de la lumière (vers la source), repère écran : x à droite, y en bas, z vers le spectateur.
 * Lampe en haut à droite, nettement sur le côté : la pièce tourne vers la droite, sa face s'éclaire en partant.
 */
const LIGHT = (() => {
  const v = [0.8, -0.5, 0.45];
  const n = Math.hypot(...v);
  return v.map((c) => c / n) as [number, number, number];
})();
const AMBIENT = 0.35;
/** La lampe vue dans le plan de l'écran : angle et distance du centre des dégradés, en fraction du rayon. */
const LIGHT_ANGLE = Math.atan2(LIGHT[1], LIGHT[0]);
const LIGHT_DIST = 1.1 * Math.hypot(LIGHT[0], LIGHT[1]);

/** Couleur de base de chaque badge ; clair et foncé en sont dérivés par le même éclairage pour tous. */
const baseColors: Record<Palier, string> = {
  curieux: "#b9a8ff",
  novice: "#e5484d",
  apprenti: "#f59e0b",
  confirme: "#22c55e",
  expert: "#2563eb",
  explorateur: "#7c3aed",
};

/**
 * Le palier acquis sous celui en construction : le précédent de l'échelle, toujours — on ne construit pas
 * Confirmé sur autre chose qu'Apprenti. Curieux ne compte pas comme un badge acquis : sous Novice il n'y a
 * que le carton nu. C'est la pièce qui le sait, pas l'appelant, sinon rien n'empêche un badge gris-vert.
 */
function palierUnder(level: Palier): Palier | null {
  const prev = paliers[palierIndex(level) - 1];
  return prev && prev !== "curieux" ? prev : null;
}

/** Mélange d'une couleur hexadécimale avec du blanc (t > 0) ou du noir (t < 0). */
function mix(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => {
    const c = (n >> shift) & 255;
    const m = t >= 0 ? c + (255 - c) * t : c * (1 + t);
    return Math.round(m).toString(16).padStart(2, "0");
  };
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}

/** Couleur pleine et couleur délavée, chacune avec son clair et son foncé pour le même éclairage. */
type Colors = { light: string; base: string; dark: string; paleLight: string; pale: string; paleDark: string };

/** Les trois arrêts d'un dégradé (clair, plein, foncé), sans distinction pleine/délavée : la couleur à utiliser est déjà choisie. */
type Stops = { light: string; base: string; dark: string };

/**
 * Gris du carton nu : la coque d'un badge qui n'a encore aucun palier acquis sous lui. Sans lui, Novice était
 * le seul palier à se construire dans son propre délavé — une pièce à demi transparente là où les autres
 * partent de la couleur pleine du palier précédent. Un seul gris, du chapitre jamais joué au dernier morceau
 * avant Novice : c'est le même état, la pièce ne s'éteint ni ne s'allume en chemin.
 */
const NEUTRAL = "#c5c0b8";
export const neutralColors: Colors = { light: mix(NEUTRAL, 0.32), base: NEUTRAL, dark: mix(NEUTRAL, -0.3), paleLight: mix(NEUTRAL, 0.9), pale: mix(NEUTRAL, 0.8), paleDark: mix(NEUTRAL, 0.62) };

export const palierColors: Record<Palier, Colors> = Object.fromEntries(
  paliers.map((palier) => {
    const base = baseColors[palier];
    return [palier, { light: mix(base, 0.32), base, dark: mix(base, -0.3), paleLight: mix(base, 0.9), pale: mix(base, 0.8), paleDark: mix(base, 0.62) }];
  }),
) as Record<Palier, Colors>;

type Pt = [number, number];

/** Nombre de côtés du tracé : le disque est un 72-gone, K = 2 un carré. */
const sides = (k: number) => (k === 1 ? 72 : k === 2 ? 4 : k);
/**
 * Angle du premier sommet : pointe en haut, sauf le carré posé à plat et le triangle posé pointe en bas — le
 * seul des sept dont la pointe en haut décollait du sol, son bas étant à mi-rayon au lieu du rayon entier.
 */
const startAngle = (k: number) => ((k === 2 ? -135 : k === 3 ? -30 : -90) * Math.PI) / 180;

/** L'aire que vise chaque forme, disque compris : 85 % du disque de rayon R0, de quoi loger les polygones dans la boîte. */
const TARGET_AREA = Math.PI * R0 * R0 * 0.85;

/** Plus grand rayon qui garde tous les sommets dans la boîte, marge comprise. */
function fitRadius(k: number): number {
  const n = sides(k);
  const worst = Math.max(
    ...Array.from({ length: n }, (_, i) => {
      const a = startAngle(k) + (i * 2 * Math.PI) / n;
      return Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
    }),
  );
  return RMAX / worst;
}

/**
 * Rayon circonscrit tel que toutes les formes aient la même aire, plafonné par la boîte. Le disque suit la
 * même règle que les autres : l'en exempter le rendait 17 % plus gros que tout le reste. Le triangle, lui,
 * tape le plafond : c'est la forme qui remplit le plus mal son cercle circonscrit.
 */
function areaRadius(k: number): number {
  const n = sides(k);
  return Math.min(fitRadius(k), Math.sqrt((2 * TARGET_AREA) / (n * Math.sin((2 * Math.PI) / n))));
}

/** Sommets du contour : polygone régulier à K côtés, posé selon `startAngle` ; 72-gone pour le disque. */
function outline(k: number): Pt[] {
  const n = sides(k);
  const R = areaRadius(k);
  return Array.from({ length: n }, (_, i) => {
    const a = startAngle(k) + (i * 2 * Math.PI) / n;
    return [R * Math.cos(a), R * Math.sin(a)];
  });
}

/** Bande claire en retrait du bord : échelle et largeur du trait, en unités de la boîte. */
const BAND_SCALE = 0.9;
const BAND_WIDTH = 4.5;

/** Échelle du contour où s'arrête le remplissage : le bord intérieur de la bande, débordé d'une unité sous elle (elle est opaque et dessinée par-dessus) pour ne pas laisser un liseré de pourtour entre les deux. */
function innerScale(rim: Pt[]): number {
  const apothem = Math.min(...rim.map((p) => Math.hypot(p[0], p[1])));
  return BAND_SCALE - ((BAND_WIDTH / 2) * BAND_SCALE - 1) / apothem;
}

/**
 * Le tiret lumineux court au milieu du pourtour, entre le bord et la bande : longueur du tour, longueur du
 * tiret, et abscisse (le long du contour, depuis le premier sommet) du point visé par la lampe, d'où il part.
 */
function glintGeometry(k: number) {
  const n = sides(k);
  const start = startAngle(k);
  const scale = (1 + BAND_SCALE) / 2;
  const R = areaRadius(k) * scale;
  const step = (2 * Math.PI) / n;
  const apothem = R * Math.cos(step / 2);
  const half = R * Math.sin(step / 2);
  let delta = (LIGHT_ANGLE - start) % (2 * Math.PI);
  if (delta < 0) delta += 2 * Math.PI;
  const i = Math.floor(delta / step);
  const alpha = delta - i * step;
  const perimeter = n * 2 * half;
  return { scale, perimeter, dash: perimeter / 14, from: i * 2 * half + half + apothem * Math.tan(alpha - step / 2) };
}

/** Ligne de sol commune, en unités de boîte : assez basse pour loger le losange, assez haute pour loger l'ombre. */
const GROUND = 92;
/**
 * Écart entre le bas de la pièce et le centre de son ombre, le même pour toutes les formes : la pièce flotte
 * au-dessus du sol. Calé sur le carré d'aujourd'hui, qui est celui qui flotte le mieux (27 unités de vide).
 */
const SHADOW_GAP = 36;
const SHADOW_RY = 9;
/** Flou de l'ombre, majoré : l'ombre s'éteint à peu près à cette distance sous son ellipse. */
const SHADOW_BLUR = 10;
/** L'ombre est posée sur cette ligne du cadre, la même pour toutes les formes : deux badges côte à côte ont leur ombre à la même hauteur. */
const SHADOW_LINE = GROUND + SHADOW_GAP;

/**
 * Hauteur du cadre d'un badge, ombre au sol comprise, en multiples de `size` : la pièce occupe `size`, son
 * ombre déborde dessous. Ce qu'un appelant doit réserver sous la pièce pour qu'un texte ne se pose pas sur
 * l'ombre — sans cette marge, un titre collé sous un badge attrape le gris de l'ombre.
 */
export const BADGE_BOX_RATIO = (BOX / 2 + SHADOW_LINE + SHADOW_RY + SHADOW_BLUR) / BOX;

/** Les parts : liste de polygones. */
function pieces(k: number): Pt[][] {
  const v = outline(k);
  if (k === 1) return [v];
  if (k === 2) return [[v[0], v[1], v[2]], [v[2], v[3], v[0]]];
  return v.map((p, i) => [[0, 0], p, v[(i + 1) % k]]);
}

/** Traits entre les parts : du centre à chaque sommet (K ≥ 3), la diagonale (K = 2), rien pour le disque. */
function seams(k: number): Pt[][] {
  const v = outline(k);
  if (k === 1) return [];
  if (k === 2) return [[v[0], v[2]]];
  return v.map((p) => [[0, 0], p]);
}

const toPath = (poly: Pt[]) => poly.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" ") + " Z";
const toLine = (seg: Pt[]) => seg.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" ");

type CrackFragment = { wedge: string; ox: number; oy: number; rest: { dx: number; dy: number; rot: number }; fall: { dx: number; dy: number; rot: number } };

/**
 * Trois fragments d'une pièce cassée : une cassure en Y part d'un point proche du centre (décalé du vrai
 * centre, comme un vrai choc) en trois branches en zigzag jusqu'au-delà du bord. Le dessin complet de la
 * face étant déjà à la forme de la pièce, chaque fragment s'obtient en le recoupant par le secteur entre
 * deux branches (clip-path) : pas besoin de tracer le contour extérieur, l'intersection le fait. Déterministe
 * par `chapterCode` : le même badge casse toujours pareil.
 */
function crackGeometry(chapterCode: string, k: number): CrackFragment[] {
  const R = areaRadius(k);
  const rand = rng(seedFrom("crack", chapterCode));
  const cx = (rand.next() - 0.5) * R * 0.22;
  const cy = (rand.next() - 0.5) * R * 0.22;
  const a0 = rand.next() * 360;
  const angles = [0, 1, 2].map((i) => a0 + i * 120 + (rand.next() - 0.5) * 44);
  const branch = (deg: number): Pt[] => {
    const rad = (deg * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    const px = -dy;
    const py = dx;
    const len = R * 1.35;
    const pts: Pt[] = [[cx, cy]];
    for (let i = 1; i <= 3; i++) {
      const t = (i / 3) * len;
      const jitter = i < 3 ? (rand.next() - 0.5) * R * 0.17 : 0;
      pts.push([cx + dx * t + px * jitter, cy + dy * t + py * jitter]);
    }
    return pts;
  };
  const branches = angles.map(branch);
  const far = (deg: number): Pt => {
    const rad = (deg * Math.PI) / 180;
    return [cx + Math.cos(rad) * R * 3, cy + Math.sin(rad) * R * 3];
  };
  return [0, 1, 2].map((i) => {
    const j = (i + 1) % 3;
    /* `angles` est croissant sur [a0, a0+360[ : pour le secteur qui referme le tour (j < i), l'angle de j doit
       être déplié d'un tour complet, sinon le point médian retombe dans le secteur d'un autre fragment et le
       polygone se croise lui-même (auto-intersection : un fragment mange les deux autres, ou laisse un trou). */
    const aI = angles[i];
    const aJ = angles[j] + (j < i ? 360 : 0);
    const wedge: Pt[] = [...branches[i], far(aI), far((aI + aJ) / 2), far(aJ), ...[...branches[j]].reverse()];
    const ox = wedge.reduce((s, p) => s + p[0], 0) / wedge.length;
    const oy = wedge.reduce((s, p) => s + p[1], 0) / wedge.length;
    const dir = Math.atan2(oy - cy, ox - cx);
    const dist = R * (0.02 + rand.next() * 0.02);
    const rot = (rand.next() - 0.5) * 6;
    return {
      wedge: toPath(wedge),
      ox,
      oy,
      rest: { dx: Math.cos(dir) * dist, dy: Math.sin(dir) * dist, rot },
      fall: { dx: Math.cos(dir) * dist * 2.6, dy: R * (0.5 + rand.next() * 0.15), rot: rot * 2.4 },
    };
  });
}

const WAVE_LEN = 26;
const WAVE_AMP = 2.4;

/** Surface ondulée à la hauteur `y` : une sinusoïde qui dépasse largement à gauche et à droite pour glisser sans couture (animation de WAVE_LEN). */
function wavePath(xMin: number, xMax: number, y: number, bottom: number): { fill: string; line: string } {
  const x0 = xMin - 2 * WAVE_LEN;
  const x1 = xMax + 2 * WAVE_LEN;
  let line = `M${x0.toFixed(1)} ${y.toFixed(1)}`;
  for (let x = x0; x < x1; x += WAVE_LEN) {
    line += ` Q${(x + WAVE_LEN / 4).toFixed(1)} ${(y - WAVE_AMP).toFixed(1)} ${(x + WAVE_LEN / 2).toFixed(1)} ${y.toFixed(1)}`;
    line += ` Q${(x + (3 * WAVE_LEN) / 4).toFixed(1)} ${(y + WAVE_AMP).toFixed(1)} ${(x + WAVE_LEN).toFixed(1)} ${y.toFixed(1)}`;
  }
  const end = x0 + Math.ceil((x1 - x0) / WAVE_LEN) * WAVE_LEN;
  const fill = `${line} L${end.toFixed(1)} ${(bottom + 20).toFixed(1)} L${x0.toFixed(1)} ${(bottom + 20).toFixed(1)} Z`;
  return { fill, line };
}

/** Éclairage des faces de la pièce tournée de `theta` autour de l'axe vertical. */
function lighting(theta: number, light: [number, number, number]) {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const [lx, ly, lz] = light;
  const diffuse = (nx: number, ny: number, nz: number) => AMBIENT + (1 - AMBIENT) * Math.max(0, nx * lx + ny * ly + nz * lz);
  return {
    /* Recto : normale (sin θ, 0, cos θ). */
    front: diffuse(s, 0, c),
    /* Verso : normale opposée. */
    back: diffuse(-s, 0, -c),
    /* Tranche d'angle sortant φ : normale locale (cos φ, sin φ, 0), donc (cos φ cos θ, sin φ, −cos φ sin θ) dans le monde. */
    edge: (phi: number) => diffuse(Math.cos(phi) * c, Math.sin(phi), -Math.cos(phi) * s),
  };
}

/** Voile appliqué par-dessus une couleur : blanc si la face est plus éclairée que de face (`ref`), noir si elle l'est moins. */
function veil(bright: number, ref: number) {
  const d = bright - ref;
  return d >= 0 ? `rgba(255,255,255,${Math.min(0.32, 0.75 * d).toFixed(3)})` : `rgba(0,0,0,${Math.min(0.45, 0.75 * -d).toFixed(3)})`;
}

/** Longueur en pixels, arrondie comme le fait le navigateur : le rendu serveur et le rendu client coïncident. */
const px = (v: number) => Number(v.toFixed(4));

/** Vrai côté client si l'utilisateur demande moins de mouvement : pas de chute de fragments, état cassé direct. */
function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export type BadgeProps = {
  /** Nombre de compétences, 1 à 7. */
  k: number;
  /** Remplissage de chaque part, de 0 à 1 (2 morceaux = 0, 0.5, 1). Manquant = 0. */
  fills?: number[];
  /** Palier du badge : sa couleur et l'expression de la mascotte. */
  level: Palier;
  chapterCode: string;
  theme: Theme;
  size?: number;
  /** Demi-tours en boucle, avec pause sur chaque face (démonstration). */
  spinning?: boolean;
  /** Effet au recollage : spot qui fait le tour, ou tournoiement de la pièce. */
  seal?: "spot" | "spin";
  /** Badge acquis dont la durée de vie est dépassée : la pièce se montre en 3 fragments écartés. */
  cracked?: boolean;
  /** Joue une fois l'animation de cassure (tremblement, chute des fragments, repos écarté) plutôt qu'un état cassé immédiat. */
  cracking?: boolean;
  className?: string;
};

/** Épaisseur du carton, en fraction de la taille. */
const THICKNESS = 0.085;
const TURN_MS = 1400;
const HOLD_MS = 1500;
/** Montée du liquide ; puis gommage des traits entre les parts ; puis éclat autour du pourtour et brillance de la face. */
const FILL_MS = 900;
const SEAL_MS = 600;
/** Tracé des traits, du centre vers le bord, quand une pièce entière se redécoupe en parts. */
const SEAM_MS = 300;
const GLINT_MS = 900;
/** Tournoiement au recollage : nombre de tours, durée, freinage. */
const SPIN_TURNS = 5;
const SPIN_MS = 2600;
const easeOut = (x: number) => 1 - Math.pow(1 - x, 4);
/** Une consigne de rotation : nombre de demi-tours cumulés, durée et courbe pour y aller. */
type Turn = { half: number; ms: number; brake: boolean };
/** Montée du liquide, retardée du tracé des traits quand la pièce repart d'un palier entier. */
const rise = (delay: number) => `transform ${FILL_MS}ms cubic-bezier(.3,.9,.3,1) ${delay}ms`;
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Cassure : tremblement, puis chute des fragments (accélération), puis repos écarté avec un petit rebond. */
const SHAKE_MS = 320;
const FALL_MS = 550;
const SETTLE_MS = 630;
const FALL_EASE = "cubic-bezier(.55,.06,.68,.19)";
const SETTLE_EASE = "cubic-bezier(.34,1.56,.64,1)";
/** Recollage : les fragments se ressoudent, simple et net. */
const HEAL_MS = 500;

/**
 * Le dessin d'une face : dégradé de la lampe, `inner` par-dessus (l'intérieur en construction), bande en
 * retrait, voile de luminosité mis à jour à chaque image, puis le contenu posé dessus. `main` peint le pourtour
 * (et toute la face une fois recollée) ; `secondary` peint l'intérieur qui reste à remplir — délavé du palier
 * par défaut, ou identique à `main` quand la pièce montre le palier déjà acquis sous celui en construction ;
 * `band` peint la bande en retrait et les traits entre les parts, toujours délavés (de la coque, quelle qu'elle soit).
 */
function FaceArt({
  id,
  d,
  R,
  main,
  secondary,
  band,
  dashed,
  veilRef,
  gradRefs,
  inner,
  children,
}: {
  id: string;
  d: string;
  R: number;
  main: Stops;
  secondary: Stops;
  band: Stops;
  dashed: boolean;
  veilRef: React.RefObject<SVGPathElement | null>;
  gradRefs?: [React.RefObject<SVGRadialGradientElement | null>, React.RefObject<SVGRadialGradientElement | null>, React.RefObject<SVGRadialGradientElement | null>];
  inner?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <>
      <defs>
        <radialGradient ref={gradRefs?.[0]} id={id} gradientUnits="userSpaceOnUse" cx={LIGHT[0] * R * 1.1} cy={LIGHT[1] * R * 1.1} r={R * 2.1}>
          <stop offset="0" stopColor={main.light} />
          <stop offset="0.45" stopColor={main.base} />
          <stop offset="1" stopColor={main.dark} />
        </radialGradient>
        <radialGradient ref={gradRefs?.[1]} id={`${id}-pale`} gradientUnits="userSpaceOnUse" cx={LIGHT[0] * R * 1.1} cy={LIGHT[1] * R * 1.1} r={R * 2.1}>
          <stop offset="0" stopColor={secondary.light} />
          <stop offset="0.45" stopColor={secondary.base} />
          <stop offset="1" stopColor={secondary.dark} />
        </radialGradient>
        <radialGradient ref={gradRefs?.[2]} id={`${id}-band`} gradientUnits="userSpaceOnUse" cx={LIGHT[0] * R * 1.1} cy={LIGHT[1] * R * 1.1} r={R * 2.1}>
          <stop offset="0" stopColor={band.light} />
          <stop offset="0.45" stopColor={band.base} />
          <stop offset="1" stopColor={band.dark} />
        </radialGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} />
      {inner}
      <path d={d} fill="none" stroke={`url(#${id}-band)`} strokeWidth={BAND_WIDTH} strokeLinejoin="round" strokeDasharray={dashed ? "12 8" : undefined} style={{ transform: `scale(${BAND_SCALE})` }} />
      <path ref={veilRef} d={d} fill="rgba(0,0,0,0)" />
      {children}
    </>
  );
}

export function Badge({
  k,
  fills = [],
  level,
  chapterCode,
  theme,
  size = 160,
  spinning = false,
  seal = "spot",
  cracked = false,
  cracking = false,
  className = "",
}: BadgeProps) {
  const colors = palierColors[level];
  const under = palierUnder(level);
  const parts = pieces(k);
  /* Curieux se gagne en finissant la première session, sans parts à construire : toujours entier. */
  const complete = level === "curieux" || parts.every((_, i) => (fills[i] ?? 0) >= 1);
  /* Recollée : complète depuis assez longtemps pour que le dernier morceau soit monté et les traits effacés. */
  const [sealed, setSealed] = useState(complete);
  if (sealed && !complete) setSealed(false);
  /*
   * Pièce sans le moindre morceau : elle montre un palier entier, donc aucun trait — une pièce nette
   * récompense le palier fini. Au premier morceau du palier suivant, les traits se tracent d'abord, et le
   * liquide attend qu'ils soient posés (`opening`).
   */
  const empty = parts.every((_, i) => (fills[i] ?? 0) <= 0);
  const [wasEmpty, setWasEmpty] = useState(empty);
  /* Pièce revidée (le palier vient d'être gagné, la suite repart de zéro) : il n'y a plus rien à tracer. */
  if (empty && !wasEmpty) setWasEmpty(true);
  const opening = wasEmpty && !empty;
  const seamDelay = opening ? SEAM_MS : 0;
  useEffect(() => {
    if (!opening) return;
    const id = setTimeout(() => setWasEmpty(false), SEAM_MS);
    return () => clearTimeout(id);
  }, [opening]);
  const [turn, setTurn] = useState<Turn>({ half: 0, ms: TURN_MS, brake: false });
  useEffect(() => {
    if (!complete || sealed) return;
    const id = setTimeout(
      () => {
        setSealed(true);
        if (seal === "spin") setTurn((t) => ({ half: t.half + 2 * SPIN_TURNS, ms: SPIN_MS, brake: true }));
      },
      FILL_MS + SEAL_MS + (seal === "spot" ? GLINT_MS : 0),
    );
    return () => clearTimeout(id);
  }, [complete, sealed, seal]);

  /*
   * Fissure : `broken` pilote le rendu (fragments ou pièce entière) ; `frag` la cible et la transition en
   * cours de leur transform (identité = soudés, fall = en l'air, rest = écartés au repos). Une pièce cassée
   * reste à plat (pas d'épaisseur, pas de verso) même si elle serait par ailleurs complète et recollée.
   */
  const [broken, setBroken] = useState(cracked && !cracking);
  const [frag, setFrag] = useState<{ mode: "identity" | "fall" | "rest"; ms: number; ease: string }>(
    cracked && !cracking ? { mode: "rest", ms: 0, ease: "linear" } : { mode: "identity", ms: 0, ease: "linear" },
  );
  const [shaking, setShaking] = useState(false);
  const [healSweeping, setHealSweeping] = useState(false);

  const wouldBeGlued = complete && sealed;
  const glued = wouldBeGlued && !broken;
  const building = !glued;

  /* Cassure jouée une fois : tremblement, puis fragments (chute puis repos écarté). Se rejoue même si la
     pièce est déjà cassée (Storybook « Rejouer ») : `frag` est remis à l'identité après le tremblement,
     ce qui relance la chute depuis une pièce visuellement soudée. */
  useEffect(() => {
    if (!cracking) return;
    if (prefersReducedMotion()) {
      const id = setTimeout(() => {
        setBroken(true);
        setFrag({ mode: "rest", ms: 0, ease: "linear" });
      }, 0);
      return () => clearTimeout(id);
    }
    const raf = requestAnimationFrame(() => setShaking(true));
    const id = setTimeout(() => {
      setShaking(false);
      setBroken(true);
      setFrag({ mode: "identity", ms: 0, ease: "linear" });
    }, SHAKE_MS);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(id);
    };
  }, [cracking]);

  /* Une fois les fragments affichés (identité, soudés visuellement), on lance la chute puis le repos. */
  useEffect(() => {
    if (!broken || frag.mode !== "identity") return;
    const raf = requestAnimationFrame(() => setFrag({ mode: "fall", ms: FALL_MS, ease: FALL_EASE }));
    return () => cancelAnimationFrame(raf);
  }, [broken, frag.mode]);
  useEffect(() => {
    if (frag.mode !== "fall") return;
    const id = setTimeout(() => setFrag({ mode: "rest", ms: SETTLE_MS, ease: SETTLE_EASE }), FALL_MS);
    return () => clearTimeout(id);
  }, [frag.mode]);

  /* Recollage : `cracked` retombe à false pendant que la pièce est cassée → les fragments se ressoudent puis le seal existant joue. */
  useEffect(() => {
    if (cracked || !broken) return;
    const playSeal = () => {
      if (wouldBeGlued && seal === "spin") setTurn((t) => ({ half: t.half + 2 * SPIN_TURNS, ms: SPIN_MS, brake: true }));
      else setHealSweeping(true);
    };
    if (prefersReducedMotion()) {
      const id = setTimeout(() => {
        setBroken(false);
        setFrag({ mode: "identity", ms: 0, ease: "linear" });
        playSeal();
      }, 0);
      return () => clearTimeout(id);
    }
    const raf = requestAnimationFrame(() => setFrag({ mode: "identity", ms: HEAL_MS, ease: "ease-out" }));
    const id = setTimeout(() => {
      setBroken(false);
      playSeal();
    }, HEAL_MS);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cracked, broken]);

  /*
   * Coque (tout sauf le liquide) tant que la pièce construit : couleur pleine du palier juste en dessous, ou le
   * gris du carton nu quand il n'y a encore rien dessous — sans quoi Novice serait le seul palier à se
   * construire dans son propre délavé. La bande en retrait du bord reste délavée de cette même coque, sans
   * quoi la pièce à deux tons perd son pourtour. Recollée, tout passe à `level`. Le liquide reste toujours
   * dans la couleur pleine de `level` (dégradé dédié plus bas), qu'il y ait un palier dessous ou non.
   */
  const levelMain: Stops = { light: colors.light, base: colors.base, dark: colors.dark };
  const levelSecondary: Stops = { light: colors.paleLight, base: colors.pale, dark: colors.paleDark };
  const shell = under ? palierColors[under] : neutralColors;
  const shellMain: Stops = { light: shell.light, base: shell.base, dark: shell.dark };
  const shellPale: Stops = { light: shell.paleLight, base: shell.pale, dark: shell.paleDark };
  const mainStops = building ? shellMain : levelMain;
  const secondaryStops = building ? shellMain : levelSecondary;
  const bandStops = building ? shellPale : levelSecondary;
  const scale = size / BOX;
  const t = glued ? Math.round(size * THICKNESS) : 0;
  const rim = outline(k);
  const rimPath = toPath(rim);
  const inScale = innerScale(rim);
  const innerPath = toPath(rim.map((p) => [p[0] * inScale, p[1] * inScale]));
  const R = areaRadius(k);
  const glint = glintGeometry(k);
  const { dash: glintDash, from: glintFrom, perimeter: glintPerimeter } = glint;
  const glintPath = toPath(rim.map((p) => [p[0] * glint.scale, p[1] * glint.scale]));
  const sealing = building && complete && seal === "spot";
  const frags = useMemo(() => crackGeometry(chapterCode, k), [chapterCode, k]);
  /* Identifiant unique par instance (pas seulement par chapitre+palier) : plusieurs badges du même chapitre et
     palier peuvent apparaître sur une page (Storybook, comparaisons) ; un id partagé ferait que tous les
     dégradés SVG se résolvent au premier défini dans le document, quel que soit le `<svg>` qui les référence. */
  const gid = `bp-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}-${chapterCode.replace(/[^a-zA-Z0-9_-]/g, "")}-${level}`;
  /* Tailles fixes du pictogramme et de la mascotte, quelle que soit la forme. */
  const iconBox = BOX * 0.34;
  const mascotSize = size * 0.46;

  /*
   * La pièce est posée sur son centre circonscrit : le pictogramme y est au centre de la forme et, d'un badge
   * à l'autre, toujours au même endroit du cadre. L'ombre, elle, tombe sur la ligne de sol du cadre, donc à la
   * même hauteur pour toutes les formes. Conséquence assumée : le bas d'une forme n'étant pas au même endroit
   * selon le nombre de côtés, c'est l'écart entre la pièce et son ombre qui varie d'une forme à l'autre.
   */
  const halfWidth = Math.max(...rim.map((p) => Math.abs(p[0])));

  /* Ombre au sol : ellipse floue sous la pièce, sa largeur suit |cos θ| de l'angle courant (pièce de profil = ombre étroite). */
  const shadowRx0 = halfWidth * 0.72;
  const shadowRy = SHADOW_RY;
  const shadowCy = SHADOW_LINE;
  const shadowRef = useRef<SVGEllipseElement>(null);

  /* Liquide : chaque part est un récipient. La vague est dessinée au niveau plein puis descendue selon le
     remplissage ; la transition sur ce décalage anime la montée du liquide. */
  const levels = parts.map((poly, i) => {
    const f = Math.max(0, Math.min(1, fills[i] ?? 0));
    const ys = poly.map((p) => p[1]);
    const xs = poly.map((p) => p[0]);
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    /* Vide : la vague passe entièrement sous la part ; pleine : ses creux passent au-dessus. */
    const drop = f <= 0 ? yMax - yMin + 2 * WAVE_AMP : f >= 1 ? -2 * WAVE_AMP : (1 - f) * (yMax - yMin);
    return { d: toPath(poly), wave: wavePath(Math.min(...xs), Math.max(...xs), yMin, yMax + drop), drop };
  });

  /* Rotation pilotée en JS : angle courant, cible, et mise à jour directe du DOM à chaque image. */
  const coinRef = useRef<HTMLDivElement>(null);
  const frontVeil = useRef<SVGPathElement>(null);
  const backVeil = useRef<SVGPathElement>(null);
  const fragVeil0 = useRef<SVGPathElement>(null);
  const fragVeil1 = useRef<SVGPathElement>(null);
  const fragVeil2 = useRef<SVGPathElement>(null);
  const fragVeils = [fragVeil0, fragVeil1, fragVeil2];
  const edgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const angle = useRef(0);

  /* Spot du recollage (fissure comme fin de construction) : après le gommage ou la ressoudure, la lumière part
     de la lampe, se resserre et fait un tour de la pièce avec le tiret. */
  const glintRef = useRef<SVGGElement>(null);
  const mainGrad = useRef<SVGRadialGradientElement>(null);
  const paleGrad = useRef<SVGRadialGradientElement>(null);
  const bandGrad = useRef<SVGRadialGradientElement>(null);
  const runSpotSweep = useCallback(
    (delayMs: number) => {
      const grads: [SVGRadialGradientElement | null, string][] = [
        [mainGrad.current, colors.light],
        [paleGrad.current, colors.paleLight],
        [bandGrad.current, colors.paleLight],
      ];
      /* Centre des dégradés à l'angle `theta`, resserré et blanchi selon `env` (0 = lumière naturelle). */
      const setSpot = (theta: number, env: number) => {
        grads.forEach(([g, light]) => {
          if (!g) return;
          g.setAttribute("cx", (LIGHT_DIST * R * Math.cos(theta)).toFixed(1));
          g.setAttribute("cy", (LIGHT_DIST * R * Math.sin(theta)).toFixed(1));
          g.setAttribute("r", (R * (2.1 - 0.9 * env)).toFixed(1));
          g.querySelector("stop")?.setAttribute("stop-color", mix(light, 0.6 * env));
        });
      };
      let raf = 0;
      let start = -1;
      const tick = (now: number) => {
        if (start < 0) start = now;
        const x = Math.min(1, (now - start) / GLINT_MS);
        const e = easeInOut(x);
        const env = Math.sin(Math.PI * x);
        setSpot(LIGHT_ANGLE + 2 * Math.PI * e, env);
        const g = glintRef.current;
        if (g) {
          g.style.strokeDashoffset = (glintDash - glintFrom - glintPerimeter * e).toFixed(1);
          g.style.opacity = Math.min(1, 3 * env).toFixed(2);
        }
        if (x < 1) raf = requestAnimationFrame(tick);
      };
      const id = setTimeout(() => {
        raf = requestAnimationFrame(tick);
      }, delayMs);
      return () => {
        clearTimeout(id);
        cancelAnimationFrame(raf);
        setSpot(LIGHT_ANGLE, 0);
      };
    },
    [R, colors.light, colors.paleLight, glintDash, glintFrom, glintPerimeter],
  );
  useEffect(() => {
    if (!sealing) return;
    return runSpotSweep(FILL_MS + SEAL_MS);
  }, [sealing, runSpotSweep]);
  /* Flourish du recollage d'une fissure : même tiret lumineux, sans attendre (le gommage n'a pas eu lieu). */
  useEffect(() => {
    if (!healSweeping) return;
    const cleanup = runSpotSweep(0);
    const id = setTimeout(() => setHealSweeping(false), GLINT_MS);
    return () => {
      cleanup();
      clearTimeout(id);
    };
  }, [healSweeping, runSpotSweep]);

  useEffect(() => {
    const paint = (theta: number) => {
      const L = lighting(theta, LIGHT);
      /* Référence : la luminosité d'une face vue de face. Les couleurs de base sont dessinées pour cet éclairage-là. */
      const ref = lighting(0, LIGHT).front;
      if (coinRef.current) coinRef.current.style.transform = `rotateY(${((theta * 180) / Math.PI).toFixed(2)}deg)`;
      const v = veil(L.front, ref);
      frontVeil.current?.setAttribute("fill", v);
      fragVeils.forEach((r) => r.current?.setAttribute("fill", v));
      backVeil.current?.setAttribute("fill", veil(L.back, ref));
      rim.forEach((a, i) => {
        const el = edgeRefs.current[i];
        if (!el) return;
        const b = rim[(i + 1) % rim.length];
        const phi = Math.atan2((a[1] + b[1]) / 2, (a[0] + b[0]) / 2);
        const ve = veil(L.edge(phi), ref);
        el.style.background = `linear-gradient(${ve}, ${ve}), ${colors.base}`;
      });
      shadowRef.current?.setAttribute("rx", (shadowRx0 * Math.max(0.12, Math.abs(Math.cos(theta)))).toFixed(2));
    };
    /* Tween vers la consigne : accélération puis freinage pour un demi-tour, lancé à toute vitesse puis freiné pour le tournoiement. */
    const goal = turn.half * Math.PI;
    const from = angle.current;
    if (Math.abs(goal - from) < 1e-3) {
      paint(from);
      return;
    }
    const ease = turn.brake ? easeOut : easeInOut;
    let start = -1;
    let raf = 0;
    const tick = (now: number) => {
      if (start < 0) start = now;
      const x = Math.min(1, (now - start) / turn.ms);
      angle.current = from + (goal - from) * ease(x);
      paint(angle.current);
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, glued, k, level, size, R, rim, colors.base, shadowRx0]);

  /* Petit à-coup de l'ombre à l'impact, quand les fragments finissent de tomber et se posent au repos écarté. */
  useEffect(() => {
    if (frag.mode !== "rest" || frag.ms === 0) return;
    const el = shadowRef.current;
    if (!el) return;
    el.style.transition = "opacity 260ms ease-out";
    el.setAttribute("rx", (shadowRx0 * 1.14).toFixed(2));
    el.setAttribute("opacity", "0.26");
    const id = setTimeout(() => {
      el.setAttribute("rx", (shadowRx0 * Math.max(0.12, Math.abs(Math.cos(angle.current)))).toFixed(2));
      el.setAttribute("opacity", "0.18");
      setTimeout(() => {
        el.style.transition = "";
      }, 280);
    }, 40);
    return () => clearTimeout(id);
  }, [frag.mode, frag.ms, shadowRx0]);

  /* Boucle de démonstration : pause sur chaque face, puis demi-tour. */
  useEffect(() => {
    if (!spinning) return;
    const id = setInterval(() => setTurn((t) => ({ half: t.half + 1, ms: TURN_MS, brake: false })), TURN_MS + HOLD_MS);
    return () => clearInterval(id);
  }, [spinning]);

  const face: CSSProperties = { position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  const viewBox = `${-BOX / 2} ${-BOX / 2} ${BOX} ${BOX_H}`;
  const svgH = px(size * (BOX_H / BOX));

  /* Contenu de l'intérieur en construction (liquide, pictogramme) : identique pour la pièce entière et pour
     chaque fragment, qui n'en montre que sa part (clip-path). */
  const innerContent = building ? (
    <g clipPath={`url(#${gid}-in)`}>
      <path d={innerPath} fill={`url(#${gid}-pale)`} />
      <path d={innerPath} fill={`url(#${gid}-liquid)`} mask={`url(#${gid}-m)`} />
      {levels.map((l, i) => (
        <g key={i} clipPath={`url(#${gid}-c${i})`}>
          <g style={{ transform: `translateY(${l.drop.toFixed(1)}px)`, transition: rise(seamDelay) }}>
            <path d={l.wave.line} fill="none" stroke={`url(#${gid}-pale)`} strokeWidth={2} className="badge-wave" />
          </g>
        </g>
      ))}
      {/* Traits entre les parts, de la couleur de la bande ; tout plein, ils se gomment du bord vers le centre : la pièce se recolle. Pièce vide, ils n'ont pas encore été tracés : le palier du dessous est entier. */}
      {seams(k).map((seg, i) => {
        const len = Math.hypot(seg[1][0] - seg[0][0], seg[1][1] - seg[0][1]);
        return (
          <path
            key={i}
            d={toLine(seg)}
            fill="none"
            stroke={`url(#${gid}-band)`}
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray={len}
            style={{
              strokeDashoffset: complete || empty ? len + 2 : 0,
              transition: complete ? `stroke-dashoffset ${SEAL_MS}ms ${FILL_MS + seamDelay}ms ease-in` : `stroke-dashoffset ${SEAM_MS}ms ease-out`,
            }}
          />
        );
      })}
    </g>
  ) : null;
  /* Le pictogramme reste blanc du premier morceau au badge fini : il dit le chapitre, pas l'avancement. */
  const pictogram = (
    <g transform={`translate(${-iconBox / 2} ${-iconBox / 2})`}>
      <ChapterIcon code={chapterCode} theme={theme} size={iconBox} bare />
    </g>
  );

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ width: size, height: size, perspective: size * 4.5, WebkitTouchCallout: "none", touchAction: "manipulation" }}
      onClick={() => glued && setTurn((t) => ({ half: t.half + 1, ms: TURN_MS, brake: false }))}
      role="img"
      aria-label={cracked ? `Badge fissuré, ${k} ${k > 1 ? "parts" : "part"}, une révision le recollera` : complete ? `Badge complet, ${k} ${k > 1 ? "parts" : "part"}` : `Badge en construction, ${k} ${k > 1 ? "parts" : "part"}`}
    >
      {/* Toutes les pièces posent leur ombre sur le même sol, jamais jouées comprises. */}
      <svg viewBox={viewBox} width={size} height={svgH} className="pointer-events-none absolute left-0 top-0" aria-hidden="true">
        <defs>
          <filter id={`${gid}-shadow`} x="-60%" y="-140%" width="220%" height="380%">
            <feGaussianBlur stdDeviation={Math.max(1.2, R * 0.045)} />
          </filter>
        </defs>
        <ellipse ref={shadowRef} cx="0" cy={shadowCy} rx={shadowRx0} ry={shadowRy} fill="#1a1a1f" opacity="0.18" filter={`url(#${gid}-shadow)`} />
      </svg>
      <div ref={coinRef} className={shaking ? "badge-crack-shake" : ""} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
        {/* Recto : la face finale, dévoilée par le liquide tant que la pièce est en construction ; cassée, 3 fragments. */}
        <div style={{ ...face, transform: `translateZ(${t / 2}px)`, transition: "transform .4s" }}>
          <svg viewBox={viewBox} width={size} height={svgH}>
            {building ? (
              <defs>
                <clipPath id={`${gid}-in`}>
                  <path d={innerPath} />
                </clipPath>
                <filter id={`${gid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" />
                </filter>
                {levels.map((l, i) => (
                  <clipPath key={i} id={`${gid}-c${i}`}>
                    <path d={l.d} />
                  </clipPath>
                ))}
                {/* Le liquide de toutes les parts réunies : ce qui est déjà dévoilé de la face. */}
                <mask id={`${gid}-m`} maskUnits="userSpaceOnUse" x={-BOX / 2} y={-BOX / 2} width={BOX} height={BOX_H}>
                  {levels.map((l, i) => (
                    <g key={i} clipPath={`url(#${gid}-c${i})`}>
                      <g style={{ transform: `translateY(${l.drop.toFixed(1)}px)`, transition: rise(seamDelay) }}>
                        <path d={l.wave.fill} fill="#fff" className="badge-wave" />
                      </g>
                    </g>
                  ))}
                </mask>
                {/* Le liquide lui-même : toujours la couleur pleine de `level`, même quand la coque (pourtour, bande) est celle de `base`. */}
                <radialGradient id={`${gid}-liquid`} gradientUnits="userSpaceOnUse" cx={LIGHT[0] * R * 1.1} cy={LIGHT[1] * R * 1.1} r={R * 2.1}>
                  <stop offset="0" stopColor={colors.light} />
                  <stop offset="0.45" stopColor={colors.base} />
                  <stop offset="1" stopColor={colors.dark} />
                </radialGradient>
              </defs>
            ) : null}
            {broken ? (
              <>
                <defs>
                  {frags.map((f, i) => (
                    <clipPath key={i} id={`${gid}-w${i}`}>
                      <path d={f.wedge} />
                    </clipPath>
                  ))}
                  <filter id={`${gid}-fedge`} x="-60%" y="-60%" width="220%" height="220%">
                    <feDropShadow dx="1.1" dy="1.6" stdDeviation="1.3" floodOpacity="0.3" />
                  </filter>
                </defs>
                {frags.map((f, i) => {
                  const d = frag.mode === "rest" ? f.rest : frag.mode === "fall" ? f.fall : { dx: 0, dy: 0, rot: 0 };
                  return (
                    <g key={i} clipPath={`url(#${gid}-w${i})`} filter={`url(#${gid}-fedge)`}>
                      <g
                        style={{
                          transform: `translate(${d.dx.toFixed(2)}px, ${d.dy.toFixed(2)}px) rotate(${d.rot.toFixed(2)}deg)`,
                          transformOrigin: `${f.ox.toFixed(2)}px ${f.oy.toFixed(2)}px`,
                          transition: frag.ms ? `transform ${frag.ms}ms ${frag.ease}` : "none",
                        }}
                      >
                        {/* Tranche : copie sombre décalée, seule dépasse la partie non recouverte par la face du dessus. */}
                        <path d={rimPath} fill={mainStops.dark} transform="translate(2.6 3.4)" />
                        <FaceArt id={`${gid}-f${i}`} d={rimPath} R={R} main={mainStops} secondary={secondaryStops} band={bandStops} dashed={level === "explorateur"} veilRef={fragVeils[i]} inner={innerContent}>
                          {pictogram}
                        </FaceArt>
                      </g>
                    </g>
                  );
                })}
              </>
            ) : (
              <FaceArt id={gid} d={rimPath} R={R} main={mainStops} secondary={secondaryStops} band={bandStops} dashed={level === "explorateur"} veilRef={frontVeil} gradRefs={[mainGrad, paleGrad, bandGrad]} inner={innerContent}>
                {/* Recollage : le tiret lumineux, halo flou et cœur net, piloté image par image avec le spot. Le motif fait exactement un tour : il se referme sans couture. */}
                {sealing || healSweeping ? (
                  <g ref={glintRef} style={{ opacity: 0 }}>
                    <path d={glintPath} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${glint.dash.toFixed(1)} ${(glint.perimeter - glint.dash).toFixed(1)}`} filter={`url(#${gid}-glow)`} />
                    <path d={glintPath} fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${glint.dash.toFixed(1)} ${(glint.perimeter - glint.dash).toFixed(1)}`} />
                  </g>
                ) : null}
                {/* Pictogramme du chapitre, seul, au centre. */}
                {pictogram}
              </FaceArt>
            )}
          </svg>
        </div>

        {/* Verso : la mascotte du palier. Tourné de 180° dans la pièce : quand la pièce fait son demi-tour, il s'affiche tel quel. */}
        {glued ? (
          <div style={{ ...face, transform: `rotateY(180deg) translateZ(${t / 2}px)` }}>
            <svg viewBox={viewBox} width={size} height={svgH}>
              <FaceArt id={`${gid}-v`} d={rimPath} R={R} main={levelMain} secondary={levelSecondary} band={levelSecondary} dashed={level === "explorateur"} veilRef={backVeil} />
            </svg>
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <PalierMascot level={level} size={mascotSize} bare />
            </div>
          </div>
        ) : null}

        {/* Tranche : un rectangle par arête, debout entre recto et verso, éclairé selon sa normale du moment. */}
        {glued
          ? rim.map((a, i) => {
              const b = rim[(i + 1) % rim.length];
              const mx = px(((a[0] + b[0]) / 2) * scale);
              const my = px(((a[1] + b[1]) / 2) * scale);
              const len = px(Math.hypot(b[0] - a[0], b[1] - a[1]) * scale + 0.8);
              const rot = Number(Math.atan2(b[1] - a[1], b[0] - a[0]).toFixed(6));
              return (
                <div
                  key={i}
                  ref={(el) => {
                    edgeRefs.current[i] = el;
                  }}
                  style={{
                    position: "absolute",
                    left: size / 2 - len / 2,
                    top: size / 2 - t / 2,
                    width: len,
                    height: t,
                    background: colors.base,
                    transform: `translate(${mx}px, ${my}px) rotate(${rot}rad) rotateX(90deg)`,
                  }}
                />
              );
            })
          : null}
      </div>
      <style>{`@keyframes badge-wave{from{transform:translateX(0)}to{transform:translateX(-${WAVE_LEN}px)}}.badge-wave{animation:badge-wave 2.4s linear infinite}`}</style>
    </div>
  );
}
