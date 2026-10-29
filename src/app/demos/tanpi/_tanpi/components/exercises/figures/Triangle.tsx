/* Ported from tanpi (src/components/exercises/figures/Triangle.tsx), read-only copy for the showroom demo. */
/** Triangle cliquable de la forme « figure interactive » : l'élève désigne un côté sur le dessin. */

type Side = { id: string; x1: number; y1: number; x2: number; y2: number; label: string; lx: number; ly: number };

const sides: Side[] = [
  { id: "ab", x1: 40, y1: 150, x2: 40, y2: 30, label: "[AB]", lx: 4, ly: 95 },
  { id: "bc", x1: 40, y1: 30, x2: 280, y2: 150, label: "[BC]", lx: 170, ly: 72 },
  { id: "ac", x1: 40, y1: 150, x2: 280, y2: 150, label: "[AC]", lx: 140, ly: 176 },
];

export function TriangleFigure({
  selectedId,
  revealedAnswerId,
  onSelect,
  disabled,
}: {
  selectedId: string | null;
  revealedAnswerId?: string | null;
  onSelect: (id: string) => void;
  disabled?: boolean;
}) {
  return (
    <svg viewBox="0 0 320 196" className="block w-full max-w-md select-none" role="group" aria-label="Triangle ABC rectangle en A">
      <rect x="40" y="130" width="20" height="20" fill="none" stroke="#1a1a1f" strokeWidth="1.5" />
      <text x="28" y="24" fontSize="14" fontWeight="800" fill="#1a1a1f">B</text>
      <text x="28" y="166" fontSize="14" fontWeight="800" fill="#1a1a1f">A</text>
      <text x="286" y="166" fontSize="14" fontWeight="800" fill="#1a1a1f">C</text>
      {sides.map((s) => {
        const isSelected = selectedId === s.id;
        const isAnswer = revealedAnswerId === s.id;
        const revealed = revealedAnswerId !== undefined && revealedAnswerId !== null;
        let stroke = "#1a1a1f";
        if (revealed && isAnswer) stroke = "#22c55e";
        else if (revealed && isSelected) stroke = "#1a1a1f";
        else if (isSelected) stroke = "#6b4eff";
        return (
          <g key={s.id}>
            <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={stroke} strokeWidth={isSelected || isAnswer ? 6 : 3} strokeLinecap="round" />
            <line
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              stroke="transparent"
              strokeWidth="28"
              strokeLinecap="round"
              style={{ cursor: disabled ? "default" : "pointer" }}
              onClick={() => !disabled && onSelect(s.id)}
              role="button"
              aria-label={`Côté ${s.label}`}
              aria-pressed={isSelected}
            />
            <g
              style={{ cursor: disabled ? "default" : "pointer" }}
              onClick={() => !disabled && onSelect(s.id)}
              role="button"
              aria-label={`Étiquette ${s.label}`}
            >
              <rect x={s.lx - 8} y={s.ly - 16} width={44} height={24} rx="6" fill={isSelected ? "#e9e4ff" : "#ffffff"} stroke={stroke} strokeWidth="1.5" />
              <text x={s.lx + 14} y={s.ly} fontSize="13" fontWeight="800" fill={stroke} textAnchor="middle" pointerEvents="none">{s.label}</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
