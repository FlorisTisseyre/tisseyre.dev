import type { ReactNode } from "react";

/** Numbered section opener: a rule, a mono label, a serif title and an optional aside. */
export function SectionHead({
  n,
  label,
  title,
  aside,
  as: Tag = "h2",
}: {
  n?: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <header className="section-head reveal md:grid-cols-12 md:gap-x-10">
      <p className="label md:col-span-12">
        {n && <span className="text-accent">§ {n}</span>}
        {n && <span className="mx-2 text-faint">/</span>}
        {label}
      </p>
      <Tag className="display text-[clamp(40px,5.6vw,76px)] md:col-span-7">{title}</Tag>
      {aside && (
        <div className="max-w-[46ch] text-[17px] leading-relaxed text-muted text-pretty md:col-span-5 md:self-end md:pb-2">
          {aside}
        </div>
      )}
    </header>
  );
}
