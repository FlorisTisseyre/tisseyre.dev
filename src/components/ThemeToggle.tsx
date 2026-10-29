"use client";

import { HalfMoon } from "./icons";

// Its pre-paint companion is ./theme-script.ts (a plain module: a client module's string is not one on the server).

export function ThemeToggle({ label, title }: { label: string; title: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const current =
      root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage can be blocked; the choice then lasts for this page only
    }
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={title}
      className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-ink [&_svg]:transition-transform [&_svg]:duration-500 [:root[data-theme=dark]_&_svg]:rotate-180"
    >
      <HalfMoon />
    </button>
  );
}
