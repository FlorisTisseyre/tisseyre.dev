"use client";
/* Ported from tanpi (src/components/ui/Collapsible.tsx), read-only copy for the showroom demo. */

import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import { useCallback, useId, useSyncExternalStore, type ReactNode } from "react";
import { ChevronDownIcon, CloseIcon, SearchIcon } from "@/app/demos/tanpi/_tanpi/components/ui/icons";

/** Minuscules sans accent : « Équations » et « equations » se valent dans la recherche. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Vrai si chaque mot de la recherche se retrouve dans l'un des textes. */
export function matchesQuery(query: string, ...texts: (string | null | undefined)[]): boolean {
  const q = normalize(query);
  if (!q) return true;
  const haystack = texts.filter(Boolean).map((t) => normalize(t as string)).join(" · ");
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export type CollapsedState = {
  isCollapsed: (id: string) => boolean;
  toggle: (id: string) => void;
  setAll: (ids: string[], collapsed: boolean) => void;
  allCollapsed: (ids: string[]) => boolean;
};

type Collapsed = Record<string, boolean>;

const EMPTY: Collapsed = {};
const stores = new Map<string, { value: Collapsed; listeners: Set<() => void> }>();

/** Un état de repli par écran, partagé entre les composants et relu du navigateur. */
function store(storageKey: string) {
  let existing = stores.get(storageKey);
  if (!existing) {
    let value = EMPTY;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) value = JSON.parse(raw) as Collapsed;
    } catch {
      // navigateur sans stockage : on part de l'état déplié
    }
    existing = { value, listeners: new Set() };
    stores.set(storageKey, existing);
  }
  return existing;
}

function write(storageKey: string, value: Collapsed) {
  const current = store(storageKey);
  current.value = value;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // l'état reste valable pour la visite en cours
  }
  for (const listener of current.listeners) listener();
}

/**
 * Sections repliées, mémorisées d'une visite à l'autre dans le navigateur.
 * `storageKey` isole un écran d'un autre.
 */
export function useCollapsed(storageKey: string): CollapsedState {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const current = store(storageKey);
      current.listeners.add(onChange);
      return () => {
        current.listeners.delete(onChange);
      };
    },
    [storageKey],
  );
  const collapsed = useSyncExternalStore(
    subscribe,
    () => store(storageKey).value,
    () => EMPTY,
  );

  return {
    isCollapsed: (id: string) => collapsed[id] ?? false,
    toggle: (id: string) => write(storageKey, { ...collapsed, [id]: !collapsed[id] }),
    setAll: (ids: string[], value: boolean) => write(storageKey, { ...collapsed, ...Object.fromEntries(ids.map((id) => [id, value])) }),
    allCollapsed: (ids: string[]) => ids.length > 0 && ids.every((id) => collapsed[id] ?? false),
  };
}

export type CollapsibleProps = {
  title: ReactNode;
  /** Texte secondaire affiché à droite du titre (compteur, statut…). */
  aside?: ReactNode;
  open: boolean;
  onToggle: () => void;
  /** Niveau visuel : `theme` pour un grand titre, `chapter` pour une ligne de carte. */
  tone?: "theme" | "chapter";
  children: ReactNode;
  className?: string;
};

/** Accordéon : un en-tête cliquable de 44 px minimum et son contenu. */
export function Collapsible({ title, aside, open, onToggle, tone = "theme", children, className = "" }: CollapsibleProps) {
  const id = useId();
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className={`flex min-h-11 w-full items-center gap-2 text-left ${tone === "theme" ? "font-display text-xl" : "font-extrabold"}`}
      >
        <ChevronDownIcon size={tone === "theme" ? 22 : 18} className={`shrink-0 transition-transform ${open ? "" : "-rotate-90"}`} />
        <span className="flex-1">{title}</span>
        {aside ? <span className="shrink-0">{aside}</span> : null}
      </button>
      <div id={id} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

export type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  /** Nombre de résultats, annoncé sous le champ quand une recherche est en cours. */
  resultCount?: number;
  className?: string;
};

/** Champ de recherche, insensible à la casse et aux accents. */
export function SearchField({ value, onChange, placeholder = "Rechercher un chapitre ou une compétence", label = "Rechercher", resultCount, className = "" }: SearchFieldProps) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <SearchIcon size={20} className="text-[#5c5a66] pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2" />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="control h-12 w-full bg-white pr-12 pl-11 text-base font-bold outline-none focus:bg-[#e9e4ff]"
        />
        {value ? (
          <button type="button" onClick={() => onChange("")} aria-label={t("Effacer la recherche", "Clear search")} className="absolute top-1/2 right-1 flex size-11 -translate-y-1/2 items-center justify-center rounded-full pressable">
            <CloseIcon size={18} />
          </button>
        ) : null}
      </div>
      {value && resultCount !== undefined ? (
        <p className="text-[#5c5a66] text-xs font-bold" role="status">
          {resultCount === 0 ? t("Aucun résultat.", "No result.") : t(`${resultCount} résultat${resultCount > 1 ? "s" : ""}.`, `${resultCount} result${resultCount > 1 ? "s" : ""}.`)}
        </p>
      ) : null}
    </div>
  );
}

/** Bouton « tout replier / tout déplier » d'un écran. */
export function ToggleAllButton({ collapsed, onClick }: { collapsed: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="control flex h-11 shrink-0 items-center bg-white px-3 text-sm font-extrabold pressable">
      {collapsed ? "Tout déplier" : "Tout replier"}
    </button>
  );
}
