"use client";
/* Ported from tanpi (src/components/exercises/Pave.tsx), read-only copy for the showroom demo. */

import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import { useId } from "react";
import { BackspaceIcon } from "@/app/demos/tanpi/_tanpi/components/ui/icons";
import { applyKey, keyFromKeyboard, type PaveKey } from "@/app/demos/tanpi/_tanpi/lib/exercises/pave";

const inputClass =
  "control h-14 w-full bg-white px-4 font-display text-2xl text-[#1a1a1f] outline-none focus:bg-[#e9e4ff] disabled:opacity-70";

const digits: PaveKey[][] = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"],
  ["-", "0", ","],
];

/** Le signe s'affiche en vrai « moins » typographique, mais reste un `-` dans la saisie. */
const glyphs: Record<string, string> = { "-": "−" };
const names = (): Record<string, string> => ({ "-": t("moins", "minus"), ",": t("virgule", "decimal comma") });

// Le fond est laissé à chaque touche : deux classes `bg-*` sur un même bouton se départagent par l'ordre
// de la feuille de style, pas par l'ordre d'écriture, et la touche de validation en ressortait blanche.
const keyBase = "control flex h-14 items-center justify-center font-display text-2xl pressable disabled:opacity-40";
const keyClass = `${keyBase} bg-white text-[#1a1a1f]`;

type PaveProps = {
  value: string;
  onChange: (raw: string) => void;
  disabled?: boolean;
  /** Touches ajoutées au-dessus des chiffres : prévu pour les réponses littérales (x, +, ×…). */
  extraKeys?: PaveKey[];
  /** Ajoute une touche de validation à côté de l'effacement. */
  onSubmit?: () => void;
  submitLabel?: string;
};

/** Pavé de saisie maison : le clavier système n'a pas de « moins », et les élèves sont sur tablette. */
export function Pave({ value, onChange, disabled, extraKeys, onSubmit, submitLabel = "OK" }: PaveProps) {
  const press = (key: PaveKey) => onChange(applyKey(value, key));
  const key = (k: PaveKey) => (
    <button key={k} type="button" disabled={disabled} aria-label={names()[k]} onClick={() => press(k)} className={keyClass}>
      {glyphs[k] ?? k}
    </button>
  );
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {extraKeys?.length ? <div className="grid grid-cols-3 gap-2">{extraKeys.map(key)}</div> : null}
      {digits.map((row, i) => (
        <div key={i} className="grid grid-cols-3 gap-2">
          {row.map(key)}
        </div>
      ))}
      <div className="flex gap-2">
        <button type="button" disabled={disabled} aria-label={t("Effacer", "Delete")} onClick={() => press("back")} className={`${keyClass} flex-1`}>
          <BackspaceIcon size={24} />
        </button>
        {onSubmit ? (
          <button type="button" disabled={disabled} onClick={onSubmit} className={`${keyBase} flex-1 bg-[#6b4eff] text-white`}>
            {submitLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}

type PaveInputProps = Omit<PaveProps, "onChange"> & {
  onChange: (raw: string) => void;
  label?: string;
  unit?: string;
  autoFocus?: boolean;
};

/**
 * Champ de réponse numérique et son pavé. Le champ est en lecture seule (`inputMode="none"`) pour que
 * le clavier système ne s'ouvre jamais : tout passe par le pavé, le clavier physique restant accepté.
 */
export function PaveInput({ value, onChange, disabled, label, unit, autoFocus, extraKeys, onSubmit, submitLabel }: PaveInputProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      {label ? (
        <label htmlFor={id} className="text-sm font-extrabold text-[#5c5a66]">
          {label}
        </label>
      ) : null}
      <div className="relative">
        <input
          id={id}
          readOnly
          inputMode="none"
          autoFocus={autoFocus}
          aria-label={label ? undefined : t("Ta réponse", "Your answer")}
          className={inputClass}
          value={value}
          disabled={disabled}
          placeholder="…"
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === "Enter" && onSubmit) {
              e.preventDefault();
              onSubmit();
              return;
            }
            const k = keyFromKeyboard(e.key);
            if (k === null) return;
            e.preventDefault();
            onChange(applyKey(value, k));
          }}
        />
        {unit ? <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-lg font-extrabold text-[#5c5a66]">{unit}</span> : null}
      </div>
      <Pave value={value} onChange={onChange} disabled={disabled} extraKeys={extraKeys} onSubmit={onSubmit} submitLabel={submitLabel} />
    </div>
  );
}
