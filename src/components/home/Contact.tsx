import { site } from "@/lib/site";

export function Contact({ n }: { n: string }) {
  return (
    <section id="contact" className="scroll-mt-20 bg-ink text-paper">
      <div className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-7">
          <p className="label !text-paper/60">
            <span className="text-[var(--accent-inverse)]">§ {n}</span>
            <span className="mx-2 opacity-40">/</span>Contact
          </p>
          <h2 className="display mt-6 text-[clamp(48px,7vw,104px)]">
            Let&apos;s build <em className="opacity-75">the next one.</em>
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-8 md:col-span-5">
          <p className="max-w-[40ch] text-[18px] leading-relaxed text-paper/75 text-pretty">
            Applied AI, technical architecture, agents deployed inside a real team: let&apos;s talk.
            I&apos;ll walk you through any receipt on this site, live.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="font-serif text-[clamp(26px,3.2vw,38px)] leading-none tracking-[-0.02em] break-all underline decoration-paper/30 decoration-1 underline-offset-[0.18em] transition-colors hover:decoration-[var(--accent-inverse)]"
          >
            {site.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <a href={site.cvPdf} className="btn !border-paper/40 !text-paper hover:!bg-paper hover:!text-ink">
              CV · PDF
            </a>
            <a href={site.github} className="btn !border-paper/40 !text-paper hover:!bg-paper hover:!text-ink">
              GitHub
            </a>
            {site.linkedin && (
              <a href={site.linkedin} className="btn !border-paper/40 !text-paper hover:!bg-paper hover:!text-ink">
                LinkedIn
              </a>
            )}
          </div>
          <p className="label !text-paper/50">
            {site.location} · remote since 2021 · EN / FR
          </p>
        </div>
      </div>
    </section>
  );
}
