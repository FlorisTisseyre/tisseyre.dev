type IconProps = { className?: string };

/** A tiny till receipt: the mark of a proven claim. */
export function ReceiptGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 12 14" fill="none" aria-hidden="true" className={className}>
      <path
        d="M1.5 1h9v11.5l-1.5-1-1.5 1-1.5-1-1.5 1-1.5-1-1.5 1V1Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M3.6 4.2h4.8M3.6 6.4h4.8M3.6 8.6h2.6" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} width="1em" height="1em">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} width="1em" height="1em">
      <path d="M8 2v11M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeft({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} width="1em" height="1em">
      <path d="M14 8H3M7 4 3 8l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HalfMoon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} width="16" height="16">
      <circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 1.8a6.2 6.2 0 0 1 0 12.4Z" fill="currentColor" />
    </svg>
  );
}
