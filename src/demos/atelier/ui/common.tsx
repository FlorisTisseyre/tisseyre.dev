import type React from "react";
import { initials } from "../lib/format";

export const button = {
  primary: "rounded-md bg-(--accent) px-3 py-1.5 font-medium text-(--accent-ink) hover:opacity-90 disabled:opacity-40",
  secondary: "rounded-md border border-(--line) px-3 py-1.5 hover:bg-(--surface) disabled:opacity-40",
  ghost: "rounded-md px-3 py-1.5 text-(--muted) hover:bg-(--surface) hover:text-(--ink) disabled:opacity-40",
};

export function Badge({ children, tone = "accent", title }: { children: React.ReactNode; tone?: "accent" | "warn" | "muted"; title?: string }) {
  const tones = { accent: "bg-(--accent-soft) text-(--accent)", warn: "bg-(--warn-soft) text-(--warn)", muted: "bg-(--raised) text-(--muted)" };
  return (
    <span title={title} className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Portrait({ name, src, size, label = "Portrait" }: { name: string; src?: string; size: "sm" | "lg"; label?: string }) {
  const box = size === "sm" ? "size-8 rounded-full text-[11px]" : "h-60 w-48 rounded-lg text-5xl max-sm:h-40 max-sm:w-32 max-sm:text-4xl";
  if (src)
    // eslint-disable-next-line @next/next/no-img-element -- portrait from /public, shown as is
    return <img src={src} alt={size === "lg" ? `${label}: ${name}` : ""} className={`${box} shrink-0 object-cover`} />;
  return (
    <span aria-hidden className={`${box} font-book flex shrink-0 items-center justify-center bg-(--raised) text-(--muted)`}>
      {initials(name)}
    </span>
  );
}

export function Icon({ name, className = "" }: { name: "moon" | "sun" | "panel" | "menu" | "chat" | "help" | "close" | "arrow-left" | "arrow-right" | "search" | "play" | "reset"; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    moon: <path d="M13.5 9.8A5.5 5.5 0 0 1 6.2 2.5a5.5 5.5 0 1 0 7.3 7.3Z" />,
    sun: (
      <>
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
      </>
    ),
    panel: (
      <>
        <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2" />
        <path d="M10 2.75v10.5" />
      </>
    ),
    menu: <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />,
    chat: <path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" />,
    help: (
      <>
        <circle cx="8" cy="8" r="6.25" />
        <path d="M6.3 6.2a1.8 1.8 0 1 1 2.5 1.7c-.5.2-.8.6-.8 1.1v.4M8 11.4v.1" />
      </>
    ),
    close: <path d="M4 4l8 8M12 4l-8 8" />,
    "arrow-left": <path d="M9.5 3.5 5 8l4.5 4.5" />,
    "arrow-right": <path d="M6.5 3.5 11 8l-4.5 4.5" />,
    search: (
      <>
        <circle cx="7" cy="7" r="4.25" />
        <path d="m10.2 10.2 3.3 3.3" />
      </>
    ),
    play: <path d="M5 3.5v9l7-4.5z" />,
    reset: <path d="M3 8a5 5 0 1 0 1.6-3.7M3 2.5v3h3" />,
  };
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 ${className}`}>
      {paths[name]}
    </svg>
  );
}

/** A segmented control, as in the real atelier's lists and views. */
export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-md bg-(--raised) p-0.5 text-xs">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={`flex-1 rounded px-3 py-1 ${value === o.id ? "bg-(--bg) text-(--ink) shadow-sm" : "text-(--muted) hover:text-(--ink)"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
