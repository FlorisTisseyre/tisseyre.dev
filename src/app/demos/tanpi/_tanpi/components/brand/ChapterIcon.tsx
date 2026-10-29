/* Ported from tanpi (src/components/brand/ChapterIcon.tsx), read-only copy for the showroom demo. */
import { useId } from "react";
import type { ReactElement } from "react";
import type { Theme } from "@/app/demos/tanpi/_tanpi/lib/referentiel";

/*
 * Icônes de chapitre, dans la lignée du logo Tan pi : un pictogramme blanc (même dégradé et même
 * ombre que la mascotte) sur une tuile dont le dégradé dit le thème. Le pictogramme change à chaque
 * chapitre, la couleur à chaque thème : on repère la famille de loin et le chapitre de près.
 * Les dégradés de thème sont volontairement distincts des couleurs de palier (rouge = Novice, etc.).
 */

const INK = "#1c1433";

export const themeArt: Record<Theme, { from: string; to: string }> = {
  nombres: { from: "#8b6cff", to: "#4a22d4" },
  geometrie: { from: "#3ad6c4", to: "#0b7f78" },
  grandeurs: { from: "#ffb347", to: "#e3520a" },
  donnees: { from: "#ff7ab8", to: "#c21f66" },
  algo: { from: "#8e97ad", to: "#262c40" },
};

/** Attributs communs des tracés : traits blancs épais et arrondis, comme les jambes du π. */
function line(white: string, width = 40) {
  return { fill: "none", stroke: white, strokeWidth: width, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
}

type Glyph = (white: string) => ReactElement;

const glyphs: Record<string, Glyph> = {
  // Opérations et priorités : le « + » entre parenthèses passe avant tout.
  "5e.operations": (w) => (
    <>
      <path d="M188 120 Q104 256 188 392" {...line(w)} />
      <path d="M324 120 Q408 256 324 392" {...line(w)} />
      <path d="M256 212 V300 M212 256 H300" {...line(w)} />
    </>
  ),
  // Nombres relatifs : la droite graduée, le zéro au milieu, négatifs à gauche et positifs à droite.
  "5e.relatifs": (w) => (
    <>
      <path d="M96 304 H416" {...line(w, 32)} />
      <path d="M136 264 L96 304 L136 344 M376 264 L416 304 L376 344" {...line(w, 32)} />
      <circle cx="256" cy="304" r="30" fill={w} />
      <path d="M116 172 H212" {...line(w, 40)} />
      <path d="M300 172 H396 M348 124 V220" {...line(w, 40)} />
    </>
  ),
  // Fractions : la part qu'on détache du gâteau.
  "5e.fractions": (w) => (
    <>
      <path d="M244 268 V132 A136 136 0 1 0 380 268 Z" fill={w} />
      <path d="M288 224 V88 A136 136 0 0 1 424 224 Z" fill={w} />
    </>
  ),
  // Carrés et cubes : un carré et son exposant.
  "5e.puissances": (w) => (
    <>
      <path d="M104 220 H292 V408 H104 Z" {...line(w, 36)} />
      <path d="M300 148 Q340 96 384 140 Q404 170 300 248 H408" {...line(w, 34)} />
    </>
  ),
  // Calcul littéral : le x manuscrit, deux arcs qui se croisent.
  "5e.litteral": (w) => (
    <>
      <path d="M172 136 C320 196 320 316 172 376" {...line(w)} />
      <path d="M340 136 C192 196 192 316 340 376" {...line(w)} />
    </>
  ),
  // Repérage : un point dans le repère, relié aux axes en pointillé.
  "5e.reperage": (w) => (
    <>
      <path d="M124 408 V104 M124 408 H428" {...line(w, 32)} />
      <path d="M92 140 L124 100 L156 140 M392 376 L432 408 L392 440" {...line(w, 32)} />
      <path d="M316 200 V408 M124 200 H316" {...line(w, 26)} strokeDasharray="1 50" />
      <circle cx="316" cy="200" r="32" fill={w} />
    </>
  ),
  // Solides et volumes : un cube en perspective, trois faces éclairées différemment.
  "5e.solides": (w) => (
    <>
      <path d="M256 96 L392 168 L256 240 L120 168 Z" fill={w} />
      <path d="M120 168 L256 240 V408 L120 336 Z" fill={w} fillOpacity=".72" />
      <path d="M392 168 L256 240 V408 L392 336 Z" fill={w} fillOpacity=".46" />
      <path d="M256 96 L392 168 L256 240 L120 168 Z M120 168 V336 L256 408 L392 336 V168 M256 240 V408" {...line(w, 20)} />
    </>
  ),
  // Symétrie centrale : une figure et son image tête-bêche, reliées en pointillé par le centre.
  "5e.symetrie": (w) => (
    <>
      <path d="M232 132 L280 380" {...line(w, 24)} strokeDasharray="1 44" />
      <circle cx="256" cy="256" r="30" fill={w} />
      {[0, 180].map((angle) => (
        <path key={angle} d="M104 84 L232 132 L104 180 Z" fill={w} transform={`rotate(${angle} 256 256)`} />
      ))}
    </>
  ),
  // Angles et parallèles : deux parallèles, une sécante, et les deux angles correspondants colorés.
  "5e.angles": (w) => (
    <>
      <path d="M96 176 H352 M160 336 H416" {...line(w, 32)} />
      <path d="M328 80 L184 432" {...line(w, 32)} />
      <path d="M349 176 A60 60 0 0 0 312 120 M283 336 A60 60 0 0 0 246 280" {...line(w, 22)} />
    </>
  ),
  // Triangles : un triangle isocèle, ses deux côtés égaux codés.
  "5e.triangles": (w) => (
    <>
      <path d="M256 104 L408 392 H104 Z" {...line(w, 36)} />
      <path d="M160 232 L200 252 M352 232 L312 252" {...line(w, 26)} />
    </>
  ),
  // Parallélogrammes : ses diagonales se coupent en leur milieu.
  "5e.parallelogrammes": (w) => (
    <>
      <path d="M180 140 H432 L332 372 H80 Z" {...line(w, 36)} />
      <path d="M180 140 L332 372 M432 140 L80 372" {...line(w, 22)} />
      <circle cx="256" cy="256" r="22" fill={w} />
    </>
  ),
  // Statistiques : le diagramme en barres.
  "5e.statistiques": (w) => (
    <>
      <path d="M96 404 H416" {...line(w, 24)} />
      <rect x="128" y="244" width="72" height="140" rx="16" fill={w} />
      <rect x="220" y="124" width="72" height="260" rx="16" fill={w} />
      <rect x="312" y="196" width="72" height="188" rx="16" fill={w} />
    </>
  ),
  // Probabilités : le dé.
  "5e.probabilites": (w) => (
    <>
      <rect x="120" y="120" width="272" height="272" rx="52" fill={w} />
      <circle cx="188" cy="188" r="28" fill={INK} />
      <circle cx="256" cy="256" r="28" fill={INK} />
      <circle cx="324" cy="324" r="28" fill={INK} />
    </>
  ),
  // Proportionnalité : le tableau et la flèche du coefficient.
  "5e.proportionnalite": (w) => (
    <>
      <rect x="96" y="232" width="320" height="176" rx="20" {...line(w, 28)} />
      <path d="M203 232 V408 M309 232 V408 M96 320 H416" {...line(w, 24)} />
      <path d="M150 176 Q256 72 356 168" {...line(w, 28)} />
      <path d="M312 172 L360 172 L354 124" {...line(w, 28)} />
    </>
  ),
  // « En fonction de » : la machine, un nombre entre, un autre sort.
  "5e.fonctions": (w) => (
    <>
      <path d="M56 256 H144 M112 216 L152 256 L112 296" {...line(w, 32)} />
      <path d="M368 256 H456 M424 216 L464 256 L424 296" {...line(w, 32)} />
      <rect x="176" y="168" width="160" height="176" rx="32" fill={w} />
      <path d="M226 226 Q226 196 256 196 Q288 196 288 224 Q288 246 256 258 V272" {...line(INK, 22)} />
      <circle cx="256" cy="308" r="14" fill={INK} />
    </>
  ),
  // Pensée informatique : deux blocs qui s'emboîtent, comme dans Scratch, et le bouton « lancer ».
  "5e.informatique": (w) => (
    <>
      <path d="M112 112 H400 V216 H236 V244 H164 V216 H112 Z" fill={w} stroke={w} strokeWidth="16" strokeLinejoin="round" />
      <path d="M112 272 H164 V300 H236 V272 H400 V376 H112 Z" fill={w} stroke={w} strokeWidth="16" strokeLinejoin="round" />
      <path d="M212 136 L292 164 L212 192 Z" fill={INK} />
    </>
  ),

  // Puissances : 10 et son exposant.
  "4e.puissances": (w) => (
    <>
      <path d="M116 168 L164 128 V392" {...line(w)} />
      <ellipse cx="262" cy="260" rx="58" ry="132" {...line(w)} />
      <path d="M352 118 Q384 94 406 120 Q414 146 382 160 Q422 172 410 208 Q390 236 350 216" {...line(w, 28)} />
    </>
  ),
  // Nombres premiers et divisibilité : l'arbre de décomposition.
  "4e.premiers": (w) => (
    <>
      <path d="M256 128 L168 248 M256 128 L344 248 M344 248 L288 368 M344 248 L400 368" {...line(w, 28)} />
      <circle cx="256" cy="128" r="34" fill={w} />
      <circle cx="168" cy="248" r="34" fill={w} />
      <circle cx="344" cy="248" r="34" fill={w} />
      <circle cx="288" cy="368" r="34" fill={w} />
      <circle cx="400" cy="368" r="34" fill={w} />
    </>
  ),
  // Racines carrées : le radical.
  "4e.racines": (w) => (
    <>
      <path d="M96 272 H152 L212 392 L300 120 H416" {...line(w)} />
    </>
  ),
  // Équations : la balance en équilibre.
  "4e.equations": (w) => (
    <>
      <path d="M256 128 V392 M168 392 H344 M112 176 H400" {...line(w, 32)} />
      <path d="M112 176 L68 264 H156 Z" fill={w} />
      <path d="M400 176 L356 264 H444 Z" fill={w} />
    </>
  ),
  // Dépendance entre deux grandeurs : une courbe dans le repère.
  "4e.fonctions": (w) => (
    <>
      <path d="M124 408 V104 M124 408 H428" {...line(w, 32)} />
      <path d="M92 140 L124 100 L156 140 M392 376 L432 408 L392 440" {...line(w, 32)} />
      <path d="M160 372 Q240 368 288 272 T412 136" {...line(w, 32)} />
    </>
  ),
  // Pyramides et cônes : une pyramide, deux faces éclairées différemment.
  "4e.solides": (w) => (
    <>
      <path d="M256 88 L104 328 L344 392 Z" fill={w} />
      <path d="M256 88 L344 392 L408 288 Z" fill={w} fillOpacity=".55" />
      <path d="M256 88 L104 328 L344 392 L408 288 Z M256 88 L344 392" {...line(w, 20)} />
    </>
  ),
  // Vitesses et grandeurs composées : le compteur de vitesse.
  "4e.grandeurs": (w) => (
    <>
      <path d="M96 340 A160 160 0 0 1 416 340" {...line(w, 36)} />
      <path d="M256 340 L340 204" {...line(w, 32)} />
      <circle cx="256" cy="340" r="32" fill={w} />
    </>
  ),
  // Théorème de Pythagore : les trois carrés autour du triangle rectangle.
  "4e.pythagore": (w) => (
    <>
      <rect x="100" y="220" width="96" height="96" fill={w} fillOpacity=".55" />
      <rect x="196" y="316" width="128" height="128" fill={w} fillOpacity=".55" />
      <path d="M196 220 L324 316 L420 188 L292 92 Z" fill={w} fillOpacity=".55" />
      <path d="M196 220 V316 H324 Z" fill={w} />
      <path d="M100 220 H196 V316 H100 Z M196 316 H324 V444 H196 Z M196 220 L324 316 L420 188 L292 92 Z" {...line(w, 18)} />
    </>
  ),
  // Théorème de Thalès : la configuration papillon.
  "4e.thales": (w) => (
    <>
      <path d="M112 120 V304 M400 208 V392 M112 120 L400 392 M112 304 L400 208" {...line(w, 32)} />
      <circle cx="256" cy="256" r="24" fill={w} />
    </>
  ),
  // Cosinus : l'angle aigu du triangle rectangle.
  "4e.cosinus": (w) => (
    <>
      <path d="M112 368 H400 V144 Z" {...line(w, 32)} />
      <path d="M400 328 H360 V368" {...line(w, 20)} />
      <path d="M204 368 A92 92 0 0 0 184 312" {...line(w, 24)} />
    </>
  ),
  // Triangles égaux : le même triangle, posé autrement.
  "4e.triangles-egaux": (w) => (
    <>
      <path d="M88 392 L168 168 L248 392 Z" {...line(w, 32)} />
      <path d="M264 120 L424 120 L344 344 Z" {...line(w, 32)} />
    </>
  ),
  // Translations : une figure glissée le long d'un vecteur.
  "4e.translations": (w) => (
    <>
      <rect x="96" y="96" width="112" height="112" rx="16" fill={w} fillOpacity=".55" />
      <rect x="304" y="304" width="112" height="112" rx="16" fill={w} />
      <path d="M212 212 L300 300 M256 300 H300 V256" {...line(w, 30)} />
    </>
  ),
  // Repérage dans l'espace : trois axes et un point.
  "4e.espace": (w) => (
    <>
      <path d="M200 328 V96 M200 328 H432 M200 328 L88 440" {...line(w, 30)} />
      <path d="M168 132 L200 92 L232 132 M396 296 L436 328 L396 360 M92 400 V444 H136" {...line(w, 30)} />
      <circle cx="320" cy="200" r="32" fill={w} />
    </>
  ),

  // Puissances et notation scientifique : « × 10 » et son exposant.
  "3e.puissances": (w) => (
    <>
      <path d="M64 236 L124 296 M124 236 L64 296" {...line(w, 30)} />
      <path d="M156 176 L204 136 V392" {...line(w, 36)} />
      <ellipse cx="290" cy="264" rx="50" ry="128" {...line(w, 36)} />
      <circle cx="396" cy="128" r="32" {...line(w, 24)} />
      <circle cx="396" cy="200" r="36" {...line(w, 24)} />
    </>
  ),
  // Arithmétique : le signe de la division.
  "3e.arithmetique": (w) => (
    <>
      <path d="M112 256 H400" {...line(w, 44)} />
      <circle cx="256" cy="152" r="38" fill={w} />
      <circle cx="256" cy="360" r="38" fill={w} />
    </>
  ),
  // Calculs avec rationnels et racines : une racine au numérateur d'une fraction.
  "3e.calculs": (w) => (
    <>
      <path d="M160 176 H188 L220 232 L256 96 H352" {...line(w, 30)} />
      <path d="M132 264 H380" {...line(w, 36)} />
      <path d="M208 322 Q244 290 282 320 Q300 348 212 416 H300" {...line(w, 30)} />
    </>
  ),
  // Proportionnalité et pourcentages : le signe pour cent.
  "3e.proportionnalite": (w) => (
    <>
      <path d="M144 384 L368 128" {...line(w, 36)} />
      <circle cx="160" cy="160" r="52" {...line(w, 32)} />
      <circle cx="352" cy="352" r="52" {...line(w, 32)} />
    </>
  ),
  // Trigonométrie : le cercle, un angle et son sinus.
  "3e.trigonometrie": (w) => (
    <>
      <circle cx="256" cy="256" r="148" {...line(w, 28)} />
      <path d="M256 256 H404 M256 256 L369 160" {...line(w, 28)} />
      <path d="M369 160 V256" {...line(w, 22)} strokeDasharray="1 40" />
      <path d="M324 256 A68 68 0 0 0 308 212" {...line(w, 22)} />
    </>
  ),
  // Rotations et homothéties : une figure tournée d'un quart de tour autour du centre.
  "3e.transformations": (w) => (
    <>
      <path d="M136 176 A200 200 0 0 1 336 376" {...line(w, 24)} strokeDasharray="1 44" />
      <circle cx="136" cy="376" r="30" fill={w} />
      {[0, 90].map((angle) => (
        <path key={angle} d="M108 88 L212 152 L108 216 Z" fill={w} transform={`rotate(${angle} 136 376)`} />
      ))}
    </>
  ),
  // Espace : la sphère et son équateur.
  "3e.espace": (w) => (
    <>
      <circle cx="256" cy="256" r="150" {...line(w, 30)} />
      <path d="M106 256 A150 52 0 0 0 406 256" {...line(w, 24)} />
      <path d="M106 256 A150 52 0 0 1 406 256" {...line(w, 20)} strokeDasharray="1 40" />
    </>
  ),
  // Nombres entiers et décimaux : deux chiffres, la virgule entre eux.
  "6e.numeration": (w) => (
    <>
      <path d="M92 132 H204 V324 H92 Z M308 132 H420 V324 H308 Z" {...line(w, 32)} />
      <circle cx="256" cy="324" r="24" fill={w} />
      <path d="M260 336 Q268 380 232 412" {...line(w, 30)} />
    </>
  ),
  // Division : le signe ÷.
  "6e.division": (w) => (
    <>
      <path d="M116 256 H396" {...line(w, 44)} />
      <circle cx="256" cy="148" r="36" fill={w} />
      <circle cx="256" cy="364" r="36" fill={w} />
    </>
  ),
  // Pourcentages : le signe %.
  "6e.pourcentages": (w) => (
    <>
      <path d="M372 116 L140 396" {...line(w, 38)} />
      <circle cx="160" cy="164" r="50" {...line(w, 32)} />
      <circle cx="352" cy="348" r="50" {...line(w, 32)} />
    </>
  ),
  // Longueurs et périmètres : la règle graduée.
  "6e.longueurs": (w) => (
    <>
      <path d="M72 196 H440 V332 H72 Z" {...line(w, 32)} />
      <path d="M146 196 V248 M220 196 V272 M294 196 V248 M368 196 V272" {...line(w, 24)} />
    </>
  ),
  // Aires : un quadrillage, un carreau compté.
  "6e.aires": (w) => (
    <>
      <path d="M116 116 H396 V396 H116 Z" {...line(w, 32)} />
      <path d="M256 116 V396 M116 256 H396" {...line(w, 20)} />
      <path d="M116 256 H256 V396 H116 Z" fill={w} />
    </>
  ),
  // Horaires et durées : l'horloge.
  "6e.durees": (w) => (
    <>
      <circle cx="256" cy="256" r="156" {...line(w, 36)} />
      <path d="M256 156 V256 L332 304" {...line(w, 32)} />
    </>
  ),
  // Distances et cercles : le cercle, son centre, un rayon.
  "6e.distances": (w) => (
    <>
      <circle cx="256" cy="256" r="156" {...line(w, 32)} />
      <circle cx="256" cy="256" r="26" fill={w} />
      <path d="M256 256 L366 146" {...line(w, 26)} />
    </>
  ),
  // Médiatrice : le segment, la perpendiculaire en son milieu, les deux moitiés codées.
  "6e.mediatrice": (w) => (
    <>
      <path d="M96 328 H416" {...line(w, 36)} />
      <path d="M256 100 V420" {...line(w, 28)} />
      <path d="M176 300 V356 M336 300 V356" {...line(w, 22)} />
      <path d="M256 284 H300 V328" {...line(w, 18)} />
    </>
  ),
  // Symétrie axiale : l'axe en pointillés, la figure et son image en miroir.
  "6e.symetrie": (w) => (
    <>
      <path d="M256 92 V420" {...line(w, 24)} strokeDasharray="1 44" />
      <path d="M212 136 L92 212 L212 380 Z M300 136 L420 212 L300 380 Z" fill={w} />
    </>
  ),
};

/** Chapitres qui reprennent le dessin d'un autre niveau. */
const sameAs: Record<string, string> = {
  "6e.calcul": "5e.operations",
  "6e.fractions": "5e.fractions",
  "6e.algebre": "4e.equations",
  "6e.volumes": "5e.solides",
  "6e.angles": "5e.angles",
  "6e.triangles": "5e.triangles",
  "6e.donnees": "5e.statistiques",
  "6e.probabilites": "5e.probabilites",
  "6e.proportionnalite": "5e.proportionnalite",
  "6e.informatique": "5e.informatique",
  "3e.litteral": "5e.litteral",
  "3e.equations": "4e.equations",
  "3e.statistiques": "5e.statistiques",
  "3e.probabilites": "5e.probabilites",
  "3e.fonctions": "4e.fonctions",
  "3e.grandeurs": "5e.solides",
  "3e.thales": "4e.thales",
  "3e.scratch": "5e.informatique",
  "4e.relatifs": "5e.relatifs",
  "4e.fractions": "5e.fractions",
  "4e.litteral": "5e.litteral",
  "4e.statistiques": "5e.statistiques",
  "4e.probabilites": "5e.probabilites",
  "4e.proportionnalite": "5e.proportionnalite",
  "4e.scratch": "5e.informatique",
};

/** Chapitre sans dessin : trois points, le temps qu'il en ait un. */
const fallback: Glyph = (w) => (
  <>
    <circle cx="152" cy="256" r="30" fill={w} />
    <circle cx="256" cy="256" r="30" fill={w} />
    <circle cx="360" cy="256" r="30" fill={w} />
  </>
);

export function hasChapterIcon(code: string) {
  return code in glyphs || code in sameAs;
}

type Props = {
  code: string;
  theme: Theme;
  size?: number;
  className?: string;
  /** Nom lu par les lecteurs d'écran ; sans titre, le dessin est décoratif. */
  title?: string;
  /** Pictogramme seul, sans la tuile : pour le poser sur un badge. */
  bare?: boolean;
};

/** Icône d'un chapitre : tuile au dégradé du thème, pictogramme blanc du chapitre. */
export function ChapterIcon({ code, theme, size = 48, className = "", title, bare = false }: Props) {
  const id = `ch${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { from, to } = themeArt[theme];
  const white = `url(#${id}-white)`;
  const glyph = glyphs[code] ?? glyphs[sameAs[code] ?? ""] ?? fallback;
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} className={`shrink-0 ${className}`} {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* userSpaceOnUse : en unités de boîte englobante, un trait horizontal (hauteur nulle) ne serait pas dessiné. */}
        <linearGradient id={`${id}-white`} x1="0" y1="64" x2="0" y2="448" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#fdeee6" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#1a0a30" floodOpacity=".32" />
        </filter>
      </defs>
      {bare ? null : (
        <>
          <rect width="512" height="512" rx="115" fill={`url(#${id}-bg)`} />
          <rect width="512" height="512" rx="115" fill={`url(#${id}-gloss)`} />
        </>
      )}
      <g filter={`url(#${id}-soft)`}>{glyph(white)}</g>
    </svg>
  );
}
