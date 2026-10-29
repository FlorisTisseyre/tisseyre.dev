/* Ported from tanpi (src/lib/figures/geometry.ts), read-only copy for the showroom demo. */
/**
 * Mise à l'échelle et repères des figures : tout ce qui se calcule, et donc se teste, avant d'être
 * dessiné. Les composants SVG n'y ajoutent que des balises.
 *
 * Convention : les coordonnées de l'énoncé (« 12 m », « 8 h ») montent vers le haut et vont vers la
 * droite ; le SVG, lui, compte les y vers le bas. `project` fait la bascule, une fois pour toutes.
 */
import type { Sommet } from "./types";

export type Box = { minX: number; maxX: number; minY: number; maxY: number };

export type Frame = { width: number; height: number; scaleX: number; scaleY: number; originX: number; originY: number };

export type Pt = { x: number; y: number };

export function bbox(points: Pt[]): Box {
  if (!points.length) return { minX: 0, maxX: 1, minY: 0, maxY: 1 };
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

/** Point de l'énoncé → point du SVG. */
export function project(f: Frame, p: Pt): Pt {
  return { x: f.originX + p.x * f.scaleX, y: f.originY - p.y * f.scaleY };
}

/**
 * Cadre à l'échelle d'une figure plane : une seule échelle pour x et y, sinon un carré deviendrait
 * un rectangle et un angle droit un mensonge. La hauteur suit le contenu, entre `minHeight` et
 * `maxHeight` ; une figure très allongée est réduite, jamais déformée.
 */
export function fitFrame(box: Box, opts: { width: number; pad: number; minHeight?: number; maxHeight?: number }): Frame {
  const { width, pad } = opts;
  const minHeight = opts.minHeight ?? 80;
  const maxHeight = opts.maxHeight ?? 280;
  const dx = Math.max(box.maxX - box.minX, 1e-9);
  const dy = Math.max(box.maxY - box.minY, 1e-9);
  let scale = (width - 2 * pad) / dx;
  let height = dy * scale + 2 * pad;
  if (height > maxHeight) {
    scale = (maxHeight - 2 * pad) / dy;
    height = maxHeight;
  }
  if (height < minHeight) height = minHeight;
  const drawnW = dx * scale;
  const drawnH = dy * scale;
  return {
    width,
    height,
    scaleX: scale,
    scaleY: scale,
    originX: (width - drawnW) / 2 - box.minX * scale,
    originY: (height + drawnH) / 2 + box.minY * scale,
  };
}

/** Cadre d'un repère : x et y ont chacun leur échelle, l'origine est sur les axes. */
export function axesFrame(box: Box, opts: { width: number; height: number; padLeft: number; padBottom: number; padTop: number; padRight: number }): Frame {
  const dx = Math.max(box.maxX - box.minX, 1e-9);
  const dy = Math.max(box.maxY - box.minY, 1e-9);
  const scaleX = (opts.width - opts.padLeft - opts.padRight) / dx;
  const scaleY = (opts.height - opts.padTop - opts.padBottom) / dy;
  return {
    width: opts.width,
    height: opts.height,
    scaleX,
    scaleY,
    originX: opts.padLeft - box.minX * scaleX,
    originY: opts.height - opts.padBottom + box.minY * scaleY,
  };
}

/**
 * Graduations de `min` à `max` au pas donné, bornes comprises. Un pas absent ou absurde donnerait
 * une boucle infinie : on retombe sur dix intervalles.
 */
export function ticks(min: number, max: number, pas: number): number[] {
  const span = max - min;
  const step = pas > 0 && span / pas <= 60 ? pas : span / 10;
  const out: number[] = [];
  for (let i = 0; i <= Math.round(span / step) + 1e-9; i++) out.push(round(min + i * step));
  return out.filter((v) => v <= max + 1e-9);
}

/** Arrondi d'affichage : 0.30000000000000004 n'est pas une graduation. */
export function round(v: number): number {
  return Math.round(v * 1e6) / 1e6;
}

/** Nombre à la française : virgule décimale, milliers groupés, moins typographique. */
export function frenchNumber(v: number): string {
  if (!Number.isFinite(v)) return "";
  const s = Math.abs(v) >= 1e9 || (Math.abs(v) < 1e-4 && v !== 0) ? String(v) : String(round(v));
  const [entier, decimales] = s.replace("-", "−").split(".");
  const groupe = entier.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  return decimales ? `${groupe},${decimales}` : groupe;
}

export function centroid(points: Pt[]): Pt {
  if (!points.length) return { x: 0, y: 0 };
  return { x: points.reduce((s, p) => s + p.x, 0) / points.length, y: points.reduce((s, p) => s + p.y, 0) / points.length };
}

/** Encombrement d'une étiquette en gras : estimé, le SVG ne se mesure pas avant d'être rendu. */
export type LabelBox = { w: number; h: number };

export function labelBox(text: string, size = 13): LabelBox {
  return { w: [...text].length * size * 0.62, h: size };
}

/** Distance du centre d'une boîte à son bord, dans la direction unitaire (nx, ny). */
function reach(box: LabelBox | undefined, nx: number, ny: number): number {
  return box ? Math.abs(nx) * (box.w / 2) + Math.abs(ny) * (box.h / 2) : 0;
}

/**
 * Où écrire la longueur d'un côté : au milieu, décalé vers l'extérieur de la figure, pour que le
 * texte ne se pose ni sur le trait ni dans l'aire. `offset` est le blanc entre le trait et le bord
 * du texte : un « 15 m » à côté d'un trait vertical s'écarte de sa demi-largeur, pas de sa
 * demi-hauteur.
 */
export function sideLabelPoint(a: Pt, b: Pt, inside: Pt, offset: number, box?: LabelBox): Pt {
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  if ((mid.x + nx - inside.x) ** 2 + (mid.y + ny - inside.y) ** 2 < (mid.x - inside.x) ** 2 + (mid.y - inside.y) ** 2) {
    nx = -nx;
    ny = -ny;
  }
  const d = offset + reach(box, nx, ny);
  return { x: mid.x + nx * d, y: mid.y + ny * d };
}

/**
 * Où écrire le nom d'un point : dans le plus grand angle libre entre les traits qui en partent,
 * pour que la lettre ne se pose sur aucun d'eux.
 */
export function pointLabelPoint(v: Pt, neighbors: Pt[], offset: number, box?: LabelBox): Pt {
  const angles = neighbors
    .filter((n) => n.x !== v.x || n.y !== v.y)
    .map((n) => Math.atan2(n.y - v.y, n.x - v.x))
    .sort((p, q) => p - q);
  let dir = -Math.PI / 4;
  if (angles.length === 1) dir = angles[0] + Math.PI;
  else if (angles.length > 1) {
    let best = -1;
    angles.forEach((t, i) => {
      const next = i + 1 < angles.length ? angles[i + 1] : angles[0] + 2 * Math.PI;
      if (next - t > best) {
        best = next - t;
        dir = (t + next) / 2;
      }
    });
  }
  const nx = Math.cos(dir);
  const ny = Math.sin(dir);
  const d = offset + reach(box, nx, ny);
  return { x: v.x + nx * d, y: v.y + ny * d };
}

/** Le carré de l'angle droit au sommet `v`, entre ses deux voisins, en coordonnées SVG. */
/**
 * Où écrire la mesure d'un angle : sur sa bissectrice, assez loin du sommet pour que le texte tienne
 * entre les deux côtés — un angle de 20° repousse son étiquette, un angle obtus la garde près.
 */
export function angleLabelPoint(v: Pt, p: Pt, n: Pt, inside: Pt): Pt {
  const u1 = unit(v, p);
  const u2 = unit(v, n);
  let bx = u1.x + u2.x;
  let by = u1.y + u2.y;
  const len = Math.hypot(bx, by);
  if (len < 1e-6) {
    const toward = unit(v, inside);
    bx = toward.x;
    by = toward.y;
  } else {
    bx /= len;
    by /= len;
  }
  const demi = Math.acos(Math.max(-1, Math.min(1, u1.x * u2.x + u1.y * u2.y))) / 2;
  const d = Math.min(62, 12 / Math.max(Math.sin(demi), 0.15) + 8);
  return { x: v.x + bx * d, y: v.y + by * d };
}

export function rightAngleMark(v: Pt, p: Pt, n: Pt, size: number): string {
  const u1 = unit(v, p);
  const u2 = unit(v, n);
  const a = { x: v.x + u1.x * size, y: v.y + u1.y * size };
  const c = { x: v.x + u2.x * size, y: v.y + u2.y * size };
  const b = { x: v.x + (u1.x + u2.x) * size, y: v.y + (u1.y + u2.y) * size };
  return `M ${fmt(a)} L ${fmt(b)} L ${fmt(c)}`;
}

function unit(from: Pt, to: Pt): Pt {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: dx / len, y: dy / len };
}

function fmt(p: Pt): string {
  return `${round(p.x)} ${round(p.y)}`;
}

/** Part de disque, du centre, entre deux angles (en tours, 0 = midi, sens horaire). */
export function sectorPath(cx: number, cy: number, r: number, from: number, to: number): string {
  const a = angle(cx, cy, r, from);
  const b = angle(cx, cy, r, to);
  const large = to - from > 0.5 ? 1 : 0;
  if (to - from >= 1) return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${round(cx - 0.001)} ${cy - r} Z`;
  return `M ${cx} ${cy} L ${fmt(a)} A ${r} ${r} 0 ${large} 1 ${fmt(b)} Z`;
}

function angle(cx: number, cy: number, r: number, turn: number): Pt {
  const t = turn * 2 * Math.PI;
  return { x: cx + r * Math.sin(t), y: cy - r * Math.cos(t) };
}

/** Milieu d'un secteur, où poser son étiquette. */
export function sectorLabel(cx: number, cy: number, r: number, from: number, to: number): Pt {
  return angle(cx, cy, r * 0.62, (from + to) / 2);
}

/** Barres d'un diagramme : largeur, écart et hauteur proportionnelle à la plus grande valeur. */
export function barLayout(values: number[], opts: { width: number; height: number; gap: number }): { x: number; y: number; w: number; h: number }[] {
  const n = values.length || 1;
  const max = Math.max(...values, 0) || 1;
  const w = (opts.width - opts.gap * (n + 1)) / n;
  return values.map((v, i) => {
    const h = Math.max(0, (v / max) * opts.height);
    return { x: opts.gap + i * (w + opts.gap), y: opts.height - h, w, h };
  });
}

/** Sommets d'un polygone déjà projetés, dans l'ordre. */
export function projectAll(f: Frame, points: Sommet[]): Pt[] {
  return points.map((p) => project(f, p));
}

/**
 * Portion d'une droite visible dans le repère (Liang–Barsky). Une droite d'équation y = ax + b
 * sort du cadre dès que la pente est forte : sans découpe, le trait déborderait sur les axes et
 * sur le texte.
 */
export function clipSegment(p1: Pt, p2: Pt, box: Box): [Pt, Pt] | null {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  let t0 = 0;
  let t1 = 1;
  const tests: [number, number][] = [
    [-dx, p1.x - box.minX],
    [dx, box.maxX - p1.x],
    [-dy, p1.y - box.minY],
    [dy, box.maxY - p1.y],
  ];
  for (const [p, q] of tests) {
    if (p === 0) {
      if (q < 0) return null;
      continue;
    }
    const r = q / p;
    if (p < 0) {
      if (r > t1) return null;
      if (r > t0) t0 = r;
    } else {
      if (r < t0) return null;
      if (r < t1) t1 = r;
    }
  }
  return [
    { x: round(p1.x + t0 * dx), y: round(p1.y + t0 * dy) },
    { x: round(p1.x + t1 * dx), y: round(p1.y + t1 * dy) },
  ];
}

/**
 * Ramène un texte dans le dessin : une étiquette posée à l'extérieur d'un sommet peut sortir du
 * viewBox et disparaître (un « B » coupé en haut d'un triangle très haut).
 */
export function clampPoint(p: Pt, width: number, height: number, margin = 12): Pt {
  return { x: Math.min(Math.max(p.x, margin), width - margin), y: Math.min(Math.max(p.y, margin), height - margin) };
}

/** Bornes de chaque secteur, en tours, proportionnelles aux valeurs (somme nulle = parts égales). */
export function sectorRanges(values: number[]): { from: number; to: number }[] {
  const safe = values.map((v) => Math.max(0, v));
  const total = safe.reduce((s, v) => s + v, 0);
  const weights = total > 0 ? safe : safe.map(() => 1);
  const sum = total > 0 ? total : safe.length || 1;
  let acc = 0;
  return weights.map((v) => {
    const from = acc / sum;
    acc += v;
    return { from, to: acc / sum };
  });
}

/**
 * Une graduation chiffrée sur combien : au-delà d'une vingtaine de traits, les nombres se
 * chevauchent et la droite devient illisible. On n'en chiffre qu'une sur k, k choisi pour que deux
 * étiquettes soient séparées d'au moins `ecart` pixels.
 */
export function chiffreTous(nombreDeTraits: number, largeur: number, ecart = 30): number {
  if (nombreDeTraits <= 1) return 1;
  const pas = largeur / (nombreDeTraits - 1);
  return Math.max(1, Math.ceil(ecart / Math.max(pas, 1e-6)));
}
