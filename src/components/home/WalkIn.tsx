import Image from "next/image";
import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { ArrowRight } from "@/components/icons";
import { SectionHead } from "@/components/SectionHead";
import { dict, fmt } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";
import type { Demo } from "@/lib/site";
import { Film } from "./Film";

export function WalkIn({ lang, n, demos, caseSlugs }: { lang: Lang; n: string; demos: Demo[]; caseSlugs: string[] }) {
  const t = dict(lang).home.walkIn;
  const [first, ...rest] = demos;
  const count = [t.count.many, t.count.one, t.count.two, t.count.three][demos.length] ?? t.count.many;
  return (
    <section id="demos" className="wrap scroll-mt-20 pb-28">
      <SectionHead n={n} label={t.label} title={rich(t.title)} aside={fmt(t.aside, { count })} />
      <div className="mt-14 grid gap-16 md:mt-16">
        <DemoCard lang={lang} demo={first} index={1} wide hasCase={caseSlugs.includes(first.slug)} />
        {rest.length > 0 && (
          <div className="grid gap-16 md:grid-cols-2 md:gap-10">
            {rest.map((d, i) => (
              <DemoCard key={d.slug} lang={lang} demo={d} index={i + 2} hasCase={caseSlugs.includes(d.slug)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function DemoCard({ lang, demo, index, wide, hasCase }: { lang: Lang; demo: Demo; index: number; wide?: boolean; hasCase: boolean }) {
  const all = dict(lang);
  const t = all.home.walkIn;
  const words = all.demos[demo.slug];
  const facts = words.facts as Record<string, { figure: string; text: string }>;
  const href = localize(lang, demo.href);
  return (
    <article className={`demo-card reveal grid gap-7 ${wide ? "lg:grid-cols-12 lg:items-start lg:gap-10" : ""}`}>
      <div className={`relative ${wide ? "lg:col-span-7" : ""}`}>
        <Link href={href} className="block" aria-label={fmt(t.posterLabel, { name: demo.name })}>
          <Poster demo={demo} wide={wide} alt={fmt(t.posterAlt, { name: demo.name, title: words.title })} />
        </Link>
        {demo.film && (
          <Film
            {...demo.film}
            labels={{
              watch: fmt(t.film.watch, { length: demo.film.length }),
              aria: fmt(t.film.aria, { name: demo.name, length: demo.film.length }),
              close: t.film.close,
              closeLabel: t.film.closeLabel,
            }}
          />
        )}
      </div>
      <div className={wide ? "lg:col-span-5 lg:pt-2" : ""}>
        <p className="label">{fmt(t.demoKicker, { n: String(index).padStart(2, "0"), kicker: words.kicker })}</p>
        <h3 className="mt-3 font-serif text-[40px] leading-none tracking-[-0.03em] md:text-[48px]">
          <Link href={href} className="hover:text-accent">
            {demo.name}
          </Link>
        </h3>
        <p className="mt-4 font-serif text-[21px] leading-snug text-ink text-balance md:text-[23px]">{words.title}</p>
        <p className="mt-3 text-[16.5px] leading-relaxed text-muted text-pretty">{words.pitch}</p>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {demo.facts.map((f) => (
            <li key={f.id} className="flex items-baseline gap-4 py-2.5">
              <span className="num w-[4.2ch] shrink-0 font-serif text-[24px] leading-none tracking-[-0.02em] text-ink">
                {facts[f.id].figure}
              </span>
              <span className="flex-1 text-[15.5px] leading-snug text-ink-2">{facts[f.id].text}</span>
              <Receipt id={f.proof} lang={lang} className="!ml-0 shrink-0" />
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={href} className="btn btn-solid">
            {fmt(t.walkInto, { name: demo.name })} <ArrowRight className="arrow" />
          </Link>
          {hasCase && (
            <Link href={localize(lang, `/work/${demo.slug}`)} className="label link !text-[12.5px]">
              {t.readCase}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function Poster({ demo, wide, alt }: { demo: Demo; wide?: boolean; alt: string }) {
  return (
    <div className="poster">
      <div className="poster-fallback" aria-hidden="true">
        <div className="text-center">
          <div className="font-serif text-[clamp(44px,7vw,88px)] leading-none tracking-[-0.03em] text-ink/80 italic">
            {demo.name}
          </div>
          <div className="label mt-3">{demo.href}</div>
        </div>
      </div>
      <Image
        src={demo.poster}
        alt={alt}
        fill
        sizes={wide ? "(min-width: 1240px) 670px, (min-width: 1024px) 55vw, 100vw" : "(min-width: 1240px) 560px, (min-width: 768px) 46vw, 100vw"}
        className="poster-img"
      />
    </div>
  );
}
