import { dict, fmt } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import { site } from "@/lib/site";

export function Contact({ lang, n }: { lang: Lang; n: string }) {
  const all = dict(lang);
  const t = all.home.contact;
  return (
    <section id="contact" className="scroll-mt-20 bg-ink text-paper">
      <div className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-7">
          <p className="label !text-paper/60">
            <span className="text-[var(--accent-inverse)]">§ {n}</span>
            <span className="mx-2 opacity-40">/</span>
            {t.label}
          </p>
          <h2 className="display mt-6 text-[clamp(48px,7vw,104px)]">{rich(t.title, { em: "opacity-75" })}</h2>
        </div>
        <div className="flex flex-col justify-end gap-8 md:col-span-5">
          <p className="max-w-[40ch] text-[18px] leading-relaxed text-paper/75 text-pretty">{t.text}</p>
          <a
            href={`mailto:${site.email}`}
            className="font-serif text-[clamp(26px,3.2vw,38px)] leading-none tracking-[-0.02em] break-all underline decoration-paper/30 decoration-1 underline-offset-[0.18em] transition-colors hover:decoration-[var(--accent-inverse)]"
          >
            {site.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <a href={site.cvPdf} className="btn !border-paper/40 !text-paper hover:!bg-paper hover:!text-ink">
              {t.cvPdf}
            </a>
            <a href={site.github} className="btn !border-paper/40 !text-paper hover:!bg-paper hover:!text-ink">
              {t.github}
            </a>
            {site.linkedin && (
              <a href={site.linkedin} className="btn !border-paper/40 !text-paper hover:!bg-paper hover:!text-ink">
                {t.linkedin}
              </a>
            )}
          </div>
          <p className="label !text-paper/50">{fmt(t.where, { location: all.site.location })}</p>
        </div>
      </div>
    </section>
  );
}
