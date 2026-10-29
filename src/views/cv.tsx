import type { Metadata } from "next";
import Image from "next/image";
import { Receipt } from "@/components/Receipt";
import { Shell } from "@/components/Shell";
import { dict, fmt } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import portrait from "@/lib/media/portrait.jpg";
import { site } from "@/lib/site";
import { pageMetadata } from "./meta";

export const cvMetadata = (lang: Lang): Metadata => pageMetadata(lang, "/cv", dict(lang).cv.meta);

export function CvPage({ lang }: { lang: Lang }) {
  const all = dict(lang);
  const t = all.cv;
  return (
    <Shell lang={lang} path="/cv">
      <div className="wrap pt-12 pb-32 md:pt-20">
        <header className="grid gap-10 border-b border-ink pb-12 md:grid-cols-12 md:gap-10">
          <div className="flex items-start gap-6 md:col-span-8 md:gap-8">
            <Image
              src={portrait}
              alt={t.portraitAlt}
              width={132}
              height={132}
              priority
              className="size-[92px] shrink-0 rounded-full object-cover grayscale-[0.85] contrast-[1.05] md:size-[132px]"
            />
            <div>
              <p className="label">{t.label}</p>
              <h1 className="display mt-3 text-[clamp(44px,6vw,80px)]">{site.name}</h1>
              <p className="mt-3 font-serif text-[22px] leading-snug text-ink-2 italic md:text-[26px]">
                {t.tagline}
              </p>
            </div>
          </div>
          <div className="no-print flex flex-col gap-4 md:col-span-4 md:items-end md:justify-end">
            <a href={site.cvPdf} className="btn btn-solid" download>
              {t.download}
            </a>
            <p className="text-[14px] leading-snug text-muted md:text-right">
              {rich(t.declared, { slots: { receipt: <Receipt id="career" lang={lang} /> } })}
            </p>
          </div>
        </header>

        <div className="mt-12 grid gap-14 md:grid-cols-12 md:gap-10">
          <aside className="order-2 space-y-10 md:order-1 md:col-span-4 lg:col-span-3">
            <Block title={t.blocks.contact}>
              <ul className="space-y-1 text-[16px]">
                <li>
                  <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <a className="link" href={site.github}>github.com/FlorisTisseyre</a>
                </li>
                {site.linkedin && (
                  <li>
                    <a className="link" href={site.linkedin}>LinkedIn</a>
                  </li>
                )}
                <li className="text-muted">{fmt(t.remote, { location: all.site.location })}</li>
              </ul>
            </Block>
            <Block title={t.blocks.development}>
              <Tags items={t.tags.practices} />
              <Tags items={t.tags.stack} />
            </Block>
            <Block title={t.blocks.ai}>
              <Tags items={t.tags.ai} />
            </Block>
            <Block title={t.blocks.leadership}>
              <p className="text-[16px] leading-relaxed text-ink-2">{t.leadership}</p>
            </Block>
            <Block title={t.blocks.languages}>
              <p className="text-[16px] leading-relaxed text-ink-2">{t.languages}</p>
            </Block>
            <Block title={t.blocks.education}>
              <p className="text-[16px] leading-relaxed text-ink-2">{t.education}</p>
            </Block>
            <Block title={t.blocks.certifications}>
              <ul className="space-y-1 text-[16px] text-ink-2">
                {t.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Block>
          </aside>

          <div className="order-1 md:order-2 md:col-span-8 lg:col-span-9">
            <section>
              <h2 className="label">{t.summaryLabel}</h2>
              <p className="mt-4 max-w-[60ch] font-serif text-[22px] leading-[1.45] text-ink text-pretty md:text-[24px]">
                {t.summary}
              </p>
              <blockquote className="mt-6 border-l-2 border-accent pl-5 font-serif text-[19px] text-muted italic">
                {t.quote}
              </blockquote>
            </section>

            <section className="mt-16">
              <h2 className="label">{t.experienceLabel}</h2>
              <ol className="mt-4 border-t border-rule">
                {t.jobs.map((j) => (
                  <li key={`${j.org}-${j.years}`} className="grid gap-3 border-b border-rule py-8 lg:grid-cols-9 lg:gap-8">
                    <div className="lg:col-span-2">
                      <div className="label num">{j.years}</div>
                      <div className="mt-1 text-[14px] text-muted">{j.place}</div>
                    </div>
                    <div className="lg:col-span-7">
                      <h3 className="font-serif text-[25px] leading-tight tracking-[-0.015em]">
                        {j.role} <span className="text-muted">· {j.org}</span>
                      </h3>
                      {j.intro && <p className="mt-2 text-[16.5px] leading-relaxed text-ink">{j.intro}</p>}
                      <ul className="mt-3 space-y-1.5 text-[16px] leading-relaxed text-ink-2">
                        {j.bullets.map((b) =>
                          typeof b === "string" ? (
                            <Bullet key={b}>{b}</Bullet>
                          ) : (
                            <Bullet key={b.text}>
                              {b.text}
                              <ul className="mt-1 space-y-1 text-muted">
                                {b.sub.map((s) => (
                                  <li key={s} className="pl-4">– {s}</li>
                                ))}
                              </ul>
                            </Bullet>
                          ),
                        )}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-16 grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="label">{t.speakingLabel}</h2>
                <ul className="mt-4 space-y-1.5 text-[16px] leading-relaxed text-ink-2">
                  {t.speaking.map((s) => (
                    <Bullet key={s}>{s}</Bullet>
                  ))}
                  {t.talks.map((talk) => (
                    <li key={talk} className="pl-8 text-muted">– {talk}</li>
                  ))}
                  <Bullet>{t.liveCoding}</Bullet>
                </ul>
              </div>
              <div>
                <h2 className="label">{t.beyondLabel}</h2>
                <ul className="mt-4 space-y-1.5 text-[16px] leading-relaxed text-ink-2">
                  {t.beyond.map((b) => (
                    <Bullet key={b}>{b}</Bullet>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="label border-b border-rule pb-2">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-rule px-2.5 py-0.5 text-[14px] text-ink-2">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-4 before:absolute before:top-[0.72em] before:left-0 before:size-1 before:rounded-full before:bg-faint">
      {children}
    </li>
  );
}
