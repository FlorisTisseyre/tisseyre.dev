/* Ported from tanpi (src/components/exercises/figures/Solide.tsx), read-only copy for the showroom demo. */
import { labelBox, pointLabelPoint, sideLabelPoint } from "@/app/demos/tanpi/_tanpi/lib/figures/geometry";
import type { SolideSpec } from "@/app/demos/tanpi/_tanpi/lib/figures/types";
import { Svg, Txt, WIDTH, stroke } from "./common";

const H = 196;
const INK = "var(--color-ink)";
/**
 * Arête cachée : vue à travers les faces, qui sont d'un sable translucide. Un trait vu à travers un
 * filtre brun en prend la teinte et s'éclaircit — plus clair et plus brun que l'encre.
 */
const CACHE = "color-mix(in srgb, #9a6a3c 62%, var(--color-ink))";

type Pt = { x: number; y: number };

const add = (p: Pt, q: Pt): Pt => ({ x: p.x + q.x, y: p.y + q.y });
const poly = (pts: Pt[]) => pts.map((p) => `${p.x},${p.y}`).join(" ");

/**
 * Solides en perspective cavalière, comme au tableau : la face de devant en vrai, la profondeur en
 * biais, les arêtes cachées en pointillés. Les dimensions sont écrites, jamais respectées — un
 * cylindre de 40 cm de haut tient dans la même vignette qu'un cube de 3 cm.
 */
export function Solide({ spec, label }: { spec: SolideSpec; label: string }) {
  const nom = (spec.nom ?? "").toUpperCase();
  const letter = (i: number) => (nom[i] ? nom[i] : undefined);

  if (spec.solide === "pave" || spec.solide === "cube") {
    const w = spec.solide === "cube" ? 118 : 150;
    const h = spec.solide === "cube" ? 118 : 96;
    // Fuite plus plate que la diagonale de la face avant : sinon AG passe sur D et sur F.
    const d = { x: 64, y: -24 };
    const A = { x: 60, y: 160 };
    const B = { x: A.x + w, y: A.y };
    const C = add(B, d);
    const D = add(A, d);
    const up = (p: Pt) => ({ x: p.x, y: p.y - h });
    const [E, F, G, Hh] = [up(A), up(B), up(C), up(D)];
    const centre = { x: (A.x + G.x) / 2, y: (A.y + G.y) / 2 };
    // Arêtes partant de chaque sommet, dans l'ordre ABCDEFGH : les lettres se posent entre elles.
    const voisins: Pt[][] = [[B, D, E], [A, C, F], [B, D, G], [A, C, Hh], [A, F, Hh], [B, E, G], [C, F, Hh], [D, E, G]];
    if (spec.diagonale) {
      voisins[0].push(G);
      voisins[6].push(A);
    }
    const cote = (p: Pt, q: Pt, text: string, color?: "orange") => {
      const at = sideLabelPoint(p, q, centre, 5, labelBox(text));
      return (
        <Txt x={at.x} y={at.y} color={color}>
          {text}
        </Txt>
      );
    };
    return (
      <Svg height={H} label={label}>
        <polygon points={poly([A, B, F, E])} fill="var(--color-sand)" stroke={INK} strokeWidth={2.5} />
        <polygon points={poly([B, C, G, F])} fill="var(--color-line)" stroke={INK} strokeWidth={2.5} />
        <polygon points={poly([E, F, G, Hh])} fill="var(--color-paper)" stroke={INK} strokeWidth={2.5} />
        {/* Les trois arêtes du sommet caché, par-dessus les faces : dessous, la face avant les masquait. */}
        {[A, C, Hh].map((p, i) => (
          <line key={i} x1={D.x} y1={D.y} x2={p.x} y2={p.y} stroke={CACHE} strokeWidth={2} strokeDasharray="6 4" />
        ))}
        {spec.longueur ? cote(A, B, spec.longueur) : null}
        {spec.largeur ? cote(B, C, spec.largeur) : null}
        {spec.hauteur ? cote(A, E, spec.hauteur) : null}
        {spec.diagonale ? (
          <>
            <line x1={A.x} y1={A.y} x2={G.x} y2={G.y} stroke={stroke("orange")} strokeWidth={2.5} />
            {/* AG traverse le solide : l'arête [BF], devant, la coupe, avec un liseré qui la détache. */}
            {(() => {
              const y = A.y + ((B.x - A.x) / (G.x - A.x)) * (G.y - A.y);
              return <line x1={B.x} y1={y - 8} x2={B.x} y2={y + 8} stroke="var(--color-paper)" strokeWidth={8} />;
            })()}
            <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
            {(() => {
              const at = sideLabelPoint(A, G, B, 5, labelBox(spec.diagonale));
              return (
                <Txt x={at.x} y={at.y} color="orange">
                  {spec.diagonale}
                </Txt>
              );
            })()}
          </>
        ) : null}
        {[A, B, C, D, E, F, G, Hh].map((p, i) => {
          const l = letter(i);
          if (!l) return null;
          const at = pointLabelPoint(p, voisins[i], 4, labelBox(l, 12));
          return (
            <Txt key={i} x={at.x} y={at.y} size={12}>
              {l}
            </Txt>
          );
        })}
      </Svg>
    );
  }

  if (spec.solide === "cylindre" || spec.solide === "cone") {
    const cx = WIDTH / 2;
    const rx = 62;
    const ry = 20;
    const bottom = 150;
    const top = spec.solide === "cone" ? 40 : 56;
    const arc = (y: number, dir: 1 | -1) => `M ${cx - rx} ${y} A ${rx} ${ry} 0 0 ${dir === 1 ? 0 : 1} ${cx + rx} ${y}`;
    return (
      <Svg height={H} label={label}>
        <path d={arc(bottom, 1)} fill="none" stroke={INK} strokeWidth={2.5} />
        <path d={arc(bottom, -1)} fill="none" stroke={CACHE} strokeWidth={2} strokeDasharray="6 4" />
        {spec.solide === "cylindre" ? (
          <>
            <line x1={cx - rx} y1={bottom} x2={cx - rx} y2={top} stroke={INK} strokeWidth={2.5} />
            <line x1={cx + rx} y1={bottom} x2={cx + rx} y2={top} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="var(--color-paper)" stroke={INK} strokeWidth={2.5} />
          </>
        ) : (
          <>
            <line x1={cx - rx} y1={bottom} x2={cx} y2={top} stroke={INK} strokeWidth={2.5} />
            <line x1={cx + rx} y1={bottom} x2={cx} y2={top} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        <line x1={cx} y1={bottom} x2={cx} y2={top} stroke={stroke("violet")} strokeWidth={2} strokeDasharray="5 4" />
        {spec.hauteur ? <Txt x={cx + 12} y={(bottom + top) / 2} anchor="start" color="violet">{spec.hauteur}</Txt> : null}
        {spec.rayon ? (
          <>
            <line x1={cx} y1={spec.solide === "cylindre" ? top : bottom} x2={cx + rx} y2={spec.solide === "cylindre" ? top : bottom} stroke={stroke("orange")} strokeWidth={2} />
            <Txt x={cx + rx + 8} y={spec.solide === "cylindre" ? top : bottom} anchor="start" color="orange">{spec.rayon}</Txt>
          </>
        ) : null}
      </Svg>
    );
  }

  if (spec.solide === "boule") {
    const cx = WIDTH / 2;
    const cy = 98;
    const r = 66;
    return (
      <Svg height={H} label={label}>
        <circle cx={cx} cy={cy} r={r} fill="var(--color-sand)" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={cx} cy={cy} rx={r} ry={20} fill="none" stroke={CACHE} strokeWidth={2} strokeDasharray="6 4" />
        <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={stroke("orange")} strokeWidth={2.5} />
        <circle cx={cx} cy={cy} r={3} fill={INK} />
        {spec.rayon ? <Txt x={cx + r / 2} y={cy - 12} color="orange">{spec.rayon}</Txt> : null}
      </Svg>
    );
  }

  // Pyramide et prisme : même base en biais, un sommet ou une deuxième face.
  const d = { x: 46, y: -30 };
  const A = { x: 66, y: 158 };
  const B = { x: A.x + 130, y: A.y };
  const C = add(B, d);
  const D = add(A, d);
  if (spec.solide === "pyramide") {
    const S = { x: (A.x + C.x) / 2, y: 34 };
    return (
      <Svg height={H} label={label}>
        <polygon points={poly([A, B, C, D])} fill="var(--color-sand)" stroke={INK} strokeWidth={2.5} />
        <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={CACHE} strokeWidth={2} strokeDasharray="6 4" />
        {[A, B, C].map((p, i) => (
          <line key={i} x1={p.x} y1={p.y} x2={S.x} y2={S.y} stroke={INK} strokeWidth={2.5} />
        ))}
        <line x1={D.x} y1={D.y} x2={S.x} y2={S.y} stroke={CACHE} strokeWidth={2} strokeDasharray="6 4" />
        <line x1={S.x} y1={S.y} x2={S.x} y2={(A.y + C.y) / 2} stroke={stroke("violet")} strokeWidth={2} strokeDasharray="5 4" />
        {spec.hauteur ? <Txt x={S.x + 12} y={(S.y + A.y) / 2} anchor="start" color="violet">{spec.hauteur}</Txt> : null}
        {spec.longueur ? <Txt x={(A.x + B.x) / 2} y={A.y + 16}>{spec.longueur}</Txt> : null}
      </Svg>
    );
  }
  const P1 = { x: 78, y: 158 };
  const P2 = { x: 198, y: 158 };
  const P3 = { x: 138, y: 62 };
  const [Q1, Q2, Q3] = [add(P1, d), add(P2, d), add(P3, d)];
  return (
    <Svg height={H} label={label}>
      <polygon points={poly([Q1, Q2, Q3])} fill="none" stroke={CACHE} strokeWidth={2} strokeDasharray="6 4" />
      <polygon points={poly([P1, P2, P3])} fill="var(--color-sand)" stroke={INK} strokeWidth={2.5} />
      {[[P1, Q1], [P2, Q2], [P3, Q3]].map(([a, b], i) => (
        <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={i === 0 ? CACHE : INK} strokeWidth={2.5} strokeDasharray={i === 0 ? "6 4" : undefined} />
      ))}
      {spec.longueur ? <Txt x={(P1.x + P2.x) / 2} y={P1.y + 16}>{spec.longueur}</Txt> : null}
      {spec.hauteur ? <Txt x={P3.x - 14} y={(P3.y + P1.y) / 2} anchor="end">{spec.hauteur}</Txt> : null}
    </Svg>
  );
}
