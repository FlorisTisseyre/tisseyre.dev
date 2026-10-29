/* Ported from tanpi (src/components/ui/Button.tsx), read-only copy for the showroom demo. */
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "accent" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-[#6b4eff] text-white control",
  secondary: "bg-white text-[#1a1a1f] control",
  accent: "bg-[#ffd166] text-[#1a1a1f] control",
  ghost: "bg-transparent text-[#1a1a1f] border-2 border-transparent",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: "md" | "lg";
  icon?: ReactNode;
};

export function Button({ variant = "primary", size = "md", icon, className = "", children, ...rest }: ButtonProps) {
  const height = size === "lg" ? "h-14 text-lg" : "h-12 text-base";
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 px-5 font-display pressable disabled:opacity-50 disabled:pointer-events-none aria-disabled:opacity-50 ${height} ${variants[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
