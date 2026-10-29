/* Ported from tanpi (src/components/exercises/Option.tsx), read-only copy for the showroom demo. */
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { CloseIcon } from "@/app/demos/tanpi/_tanpi/components/ui/icons";

export type OptionState = "idle" | "selected" | "correct" | "incorrect" | "dim";

/** Chaque état porte sa propre largeur de contour : le faux est plus épais, pas plus coloré. */
const states: Record<OptionState, string> = {
  idle: "border-2 bg-white",
  selected: "border-2 bg-[#e9e4ff] shadow-[3px_3px_0_#1a1a1f]",
  correct: "border-2 bg-[#6ee7b7]",
  incorrect: "border-[3px] bg-white text-[#1a1a1f]",
  dim: "border-2 bg-white opacity-60",
};

export const Option = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { state?: OptionState; children: ReactNode }>(function Option(
  { state = "idle", children, className = "", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={`flex min-h-12 w-full items-center gap-3 rounded-[14px] border-[#1a1a1f] px-4 py-2 text-left text-base font-bold pressable disabled:pointer-events-none ${states[state]} ${className}`}
      {...rest}
    >
      {children}
      {state === "incorrect" ? <CloseIcon size={16} className="shrink-0" /> : null}
    </button>
  );
});

export function optionState(opts: {
  selected: boolean;
  revealed: boolean;
  isAnswer: boolean;
}): OptionState {
  const { selected, revealed, isAnswer } = opts;
  if (!revealed) return selected ? "selected" : "idle";
  if (isAnswer) return "correct";
  if (selected) return "incorrect";
  return "dim";
}
