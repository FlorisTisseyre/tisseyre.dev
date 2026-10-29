/* Ported from tanpi (src/components/ui/PalierBadge.tsx), read-only copy for the showroom demo. */
import { PalierMascot } from "@/app/demos/tanpi/_tanpi/components/brand/TanPi";
import { palierLabel, type Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";

const palierClasses: Record<Palier, string> = {
  curieux: "bg-[#e9e4ff] text-[#1a1a1f]",
  novice: "bg-[#e5484d] text-white",
  apprenti: "bg-[#f59e0b] text-[#1a1a1f]",
  confirme: "bg-[#22c55e] text-[#1a1a1f]",
  expert: "bg-[#2563eb] text-white",
  explorateur: "bg-[#7c3aed] text-white",
};

/** Pastille compacte des écrans prof : mini mascotte du palier et son nom. */
export function PalierBadge({ level, className = "" }: { level: Palier; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-[#1a1a1f] py-0.5 pl-0.5 pr-2.5 text-xs font-extrabold leading-none ${palierClasses[level]} ${className}`}
    >
      <PalierMascot level={level} size={20} />
      {palierLabel(level)}
    </span>
  );
}
