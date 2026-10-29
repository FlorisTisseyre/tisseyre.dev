"use client";
/* Ported from tanpi (src/components/prof/ProfNav.tsx), read-only copy for the showroom demo. */

import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import Link from "@/app/demos/tanpi/_tanpi/shims/link";
import { usePathname } from "@/app/demos/tanpi/_tanpi/shims/navigation";

const items = (): { href: string; label: string; exact?: boolean }[] => [
  { href: "/prof", label: t("Mes classes", "My classes"), exact: true },
  { href: "/prof/soutien", label: t("Soutien", "Support") },
  { href: "/prof/progression", label: t("Progression", "Progression") },
  { href: "/prof/methode", label: t("Méthode", "Method") },
  { href: "/prof/bibliotheque", label: t("Bibliothèque", "Library") },
];
const adminItems = (): { href: string; label: string; exact?: boolean }[] => [
  { href: "/prof/pouls", label: t("Pouls", "Pulse") },
  { href: "/prof/equipe", label: t("Équipe", "Team") },
];

export function profNavItems(isAdmin: boolean) {
  return [...items(), ...(isAdmin ? adminItems() : [])];
}

export function ProfNav({ isAdmin = false, onNavigate, className = "flex flex-row flex-wrap gap-1 lg:flex-col" }: { isAdmin?: boolean; onNavigate?: () => void; className?: string }) {
  const pathname = usePathname() ?? "/";
  return (
    <nav className={className}>
      {profNavItems(isAdmin).map((it) => {
        const active = it.exact ? pathname === it.href : pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            onClick={onNavigate}
            className={`flex min-h-11 items-center rounded-[10px] px-3 text-sm font-extrabold ${active ? "border-2 border-[#1a1a1f] bg-[#e9e4ff]" : "text-[#5c5a66] border-2 border-transparent"}`}
          >
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
