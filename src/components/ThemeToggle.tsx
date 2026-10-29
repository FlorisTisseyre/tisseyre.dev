"use client";

import { HalfMoon } from "./icons";

/** Runs before paint (see layout.tsx) so a stored choice never flashes. */
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export function ThemeToggle() {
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
      aria-label="Switch light or dark theme"
      title="Light / dark"
      className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-ink [&_svg]:transition-transform [&_svg]:duration-500 [:root[data-theme=dark]_&_svg]:rotate-180"
    >
      <HalfMoon />
    </button>
  );
}
