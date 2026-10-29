/* Ported from tanpi (src/components/brand/TanPi.tsx), read-only copy for the showroom demo. */
import { useId } from "react";
import type { ReactElement } from "react";
import type { Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";

/*
 * Identité Tan pi, reprise de docs/identite-tan-pi.html : la mascotte π, le logo 1 et les badges bm1 à bm5.
 * Chaque SVG déclare ses propres dégradés avec un id unique : un id partagé casserait le rendu
 * dès que le premier SVG de la page est masqué (menu replié, barre cachée en desktop).
 */

type Face = "curious" | "lids" | "focus" | "worried" | "shades" | "wink";

const INK = "#1c1433";

const faces: Record<Face, ReactElement> = {
  // Curieux : yeux grands ouverts, sourcils levés, petite bouche en « o ».
  curious: (
    <>
      <circle cx="224" cy="188" r="15" fill={INK} />
      <circle cx="288" cy="188" r="15" fill={INK} />
      <circle cx="230" cy="182" r="4" fill="#fff" />
      <circle cx="294" cy="182" r="4" fill="#fff" />
      <path d="M204 152 Q224 140 244 152 M268 152 Q288 140 308 152" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <circle cx="258" cy="222" r="9" fill="none" stroke={INK} strokeWidth="8" />
    </>
  ),
  lids: (
    <>
      <rect x="196" y="180" width="46" height="18" rx="9" fill={INK} />
      <rect x="272" y="178" width="46" height="22" rx="11" fill={INK} />
      <path d="M196 164 H242" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M270 158 Q296 144 322 156" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M240 222 Q264 228 284 212" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  focus: (
    <>
      <circle cx="224" cy="188" r="12" fill={INK} />
      <circle cx="288" cy="188" r="12" fill={INK} />
      <path d="M200 158 L240 170 M312 158 L272 170" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M242 220 H270" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  worried: (
    <>
      <circle cx="224" cy="186" r="12" fill={INK} />
      <circle cx="288" cy="186" r="12" fill={INK} />
      <path d="M204 160 Q220 152 240 158 M272 158 Q292 152 308 160" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M236 222 Q246 213 256 222 T276 222" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  shades: (
    <>
      <path d="M140 170 L184 174 M372 170 L328 174" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <path d="M180 166 H250 Q252 204 222 206 H204 Q180 204 180 180 Z" fill={INK} />
      <path d="M262 166 H332 V180 Q332 204 308 206 H290 Q260 204 262 166 Z" fill={INK} />
      <path d="M250 172 H262" stroke={INK} strokeWidth="8" />
      <path d="M196 176 L208 188 M278 176 L290 188" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity=".55" />
      <path d="M242 226 Q262 232 280 220" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  wink: (
    <>
      <circle cx="224" cy="188" r="14" fill={INK} />
      <path d="M274 192 Q290 176 306 192" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
    </>
  ),
};

/** Dégradé blanc de la mascotte et ombre portée, communs au logo et aux badges. */
function MascotDefs({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-white`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#fdeee6" />
      </linearGradient>
      <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#1a0a30" floodOpacity=".32" />
      </filter>
    </>
  );
}

function Mascot({ id, face }: { id: string; face: Face }) {
  const white = `url(#${id}-white)`;
  return (
    <>
      <path d="M204 230 C204 310 198 356 176 400" fill="none" stroke={white} strokeWidth="62" strokeLinecap="round" />
      <path d="M310 230 V362 Q310 400 348 400" fill="none" stroke={white} strokeWidth="62" strokeLinecap="round" />
      <rect x="100" y="132" width="312" height="112" rx="56" fill={white} />
      {faces[face]}
    </>
  );
}

type SvgProps = {
  size?: number;
  className?: string;
  /** Nom lu par les lecteurs d'écran ; sans titre, le dessin est décoratif. */
  title?: string;
};

function a11y(title?: string) {
  return title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
}

export type LogoShape = "tile" | "square" | "maskable";

/**
 * Logo Tan pi (logo 1) : la mascotte sur un dégradé vert-bleu.
 * `tile` : tuile arrondie, fond transparent. `square` : fond plein pour iOS, qui arrondit lui-même.
 * `maskable` : fond plein et mascotte resserrée dans la zone sûre d'Android (cercle de 80 %).
 */
export function TanPiLogo({ size = 40, className = "", title, shape = "tile" }: SvgProps & { shape?: LogoShape }) {
  const id = `tp${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const rx = shape === "tile" ? 115 : 0;
  const mascot = <Mascot id={id} face="lids" />;
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} className={className} {...a11y(title)}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#22c55e" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <MascotDefs id={id} />
      </defs>
      <rect width="512" height="512" rx={rx} fill={`url(#${id}-bg)`} />
      <rect width="512" height="512" rx={rx} fill={`url(#${id}-gloss)`} />
      <g filter={`url(#${id}-soft)`}>{shape === "maskable" ? <g transform="translate(256 266) scale(.86) translate(-256 -266)">{mascot}</g> : mascot}</g>
    </svg>
  );
}

const palierArt: Record<Palier, { from: string; to: string; face: Face }> = {
  curieux: { from: "#efeaff", to: "#8f78ff", face: "curious" },
  novice: { from: "#ff8a80", to: "#d93b40", face: "worried" },
  apprenti: { from: "#ffcf5a", to: "#ef8f06", face: "focus" },
  confirme: { from: "#5fe39a", to: "#139a47", face: "lids" },
  expert: { from: "#6aaeff", to: "#1f55d6", face: "shades" },
  explorateur: { from: "#b196ff", to: "#5b21d6", face: "wink" },
};

const sparks = [
  { x: 128, y: 132, s: 34, fill: "#ffe27a" },
  { x: 392, y: 118, s: 24, fill: "#ffffff" },
  { x: 410, y: 330, s: 18, fill: "#ffe27a" },
];

/** Mascotte des paliers : elle change d'expression à chaque palier. */
export function PalierMascot({ level, size = 56, className = "", title, bare = false }: SvgProps & { level: Palier; bare?: boolean }) {
  const id = `tp${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { from, to, face } = palierArt[level];
  if (bare) {
    // Mascotte seule, sans disque ni anneau : pour la poser sur un badge.
    return (
      <svg viewBox="0 0 512 512" width={size} height={size} className={`shrink-0 ${className}`} {...a11y(title)}>
        <defs>
          <MascotDefs id={id} />
        </defs>
        <g filter={`url(#${id}-soft)`}>
          <Mascot id={id} face={face} />
          {level === "novice" ? <path d="M404 92 Q424 124 404 138 Q384 124 404 92 Z" fill="#bfe6ff" /> : null}
        </g>
        {level === "explorateur"
          ? sparks.map((p) => <path key={p.x} d="M0 -1 Q0 0 1 0 Q0 0 0 1 Q0 0 -1 0 Q0 0 0 -1 Z" transform={`translate(${p.x} ${p.y}) scale(${p.s})`} fill={p.fill} />)
          : null}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} className={`shrink-0 ${className}`} {...a11y(title)}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <MascotDefs id={id} />
      </defs>
      <circle cx="256" cy="256" r="256" fill={`url(#${id}-bg)`} />
      <circle cx="256" cy="256" r="232" fill="none" stroke="#fff" strokeOpacity={level === "novice" || level === "expert" ? ".28" : ".3"} strokeWidth="10" strokeDasharray={level === "explorateur" ? "26 18" : undefined} />
      <g transform="translate(256 262) scale(.7) translate(-256 -270)" filter={`url(#${id}-soft)`}>
        <Mascot id={id} face={face} />
        {level === "novice" ? <path d="M404 92 Q424 124 404 138 Q384 124 404 92 Z" fill="#bfe6ff" /> : null}
      </g>
      {level === "explorateur"
        ? sparks.map((p) => <path key={p.x} d="M0 -1 Q0 0 1 0 Q0 0 0 1 Q0 0 -1 0 Q0 0 0 -1 Z" transform={`translate(${p.x} ${p.y}) scale(${p.s})`} fill={p.fill} />)
        : null}
    </svg>
  );
}

/** Nom de l'appli : « pi » dans l'orange de la marque. */
export function TanPiWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display ${className}`}>
      Tan <span className="text-[#d9530a]">pi</span>
    </span>
  );
}
