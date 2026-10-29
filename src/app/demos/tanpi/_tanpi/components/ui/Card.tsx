/* Ported from tanpi (src/components/ui/Card.tsx), read-only copy for the showroom demo. */
import type { HTMLAttributes } from "react";

export function Card({ className = "", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`card p-4 ${className}`} {...rest}>
      {children}
    </div>
  );
}
