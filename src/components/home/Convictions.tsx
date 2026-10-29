import { SectionHead } from "@/components/SectionHead";
import { dict, fmt } from "@/i18n";
import { formatShortDate, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";

type ConvictionId = keyof ReturnType<typeof dict>["home"]["convictions"]["items"];

// Verbatim from my own prompts to Claude Code (halo: recherche/vision-monde.md): French is the original wording,
// English its translation. Words: home.convictions.items.<id> in src/i18n.
const convictions: { id: ConvictionId; said: string }[] = [
  { id: "learning", said: "2026-10-04" },
  { id: "split", said: "2026-10-04" },
  { id: "prove", said: "2026-10-05" },
  { id: "police", said: "2026-10-08" },
  { id: "script", said: "2026-06-11" },
  { id: "measure", said: "2026-10-19" },
];

export function Convictions({ lang, n }: { lang: Lang; n: string }) {
  const t = dict(lang).home.convictions;
  return (
    <section id="convictions" className="wrap scroll-mt-20 pt-28">
      <SectionHead n={n} label={t.label} title={rich(t.title)} aside={t.aside} />
      <ul className="mt-14 grid gap-x-10 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {convictions.map((c) => (
          <li key={c.id} className="reveal border-t border-rule pt-6 pb-12">
            <p className="label">
              <time dateTime={c.said}>{formatShortDate(c.said, lang)}</time> · {t.toAgent}
            </p>
            <blockquote className="mt-4 font-serif text-[27px] leading-[1.14] tracking-[-0.02em] text-ink italic text-balance md:text-[30px]">
              {fmt(t.quoted, { quote: t.items[c.id].quote })}
            </blockquote>
            <p className="mt-4 text-[16.5px] leading-relaxed text-muted text-pretty">{t.items[c.id].gloss}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
