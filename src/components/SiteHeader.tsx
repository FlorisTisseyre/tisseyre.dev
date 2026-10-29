import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/cv", label: "CV" },
  { href: "/#contact", label: "Contact", wide: true },
];

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex items-baseline gap-3 whitespace-nowrap">
          <span className="font-serif text-[21px] leading-none tracking-[-0.02em] text-ink">
            Floris Tisseyre
          </span>
          <span className="label hidden transition-colors group-hover:text-ink md:inline">
            Product engineer
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`label rounded-full px-2 py-2 !text-[11.5px] text-ink-2 transition-colors hover:text-ink sm:px-3 ${item.wide ? "hidden sm:inline" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
