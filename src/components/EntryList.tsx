import Link from "next/link";
import { dict, fmt } from "@/i18n";
import { formatDate, localize, type Lang } from "@/i18n/config";
import type { EntryMeta } from "@/lib/content";
import { ArrowRight } from "./icons";

/** heldBy: agreements still missing, shown only where uncleared work shows (dev, review builds). */
type Entry = EntryMeta & { slug: string; heldBy?: string[] };

/** Review builds only: the entry is not public until these flags are true (src/lib/clearance.ts). */
export function HeldBy({ flags, lang }: { flags: string[]; lang: Lang }) {
  const t = dict(lang).entry;
  const names = flags.map((f) => t.flags[f as keyof typeof t.flags] ?? f);
  return (
    <span className="mt-1 block text-accent" title={t.heldByTitle}>
      {fmt(t.heldBy, { flags: names.join(" + ") })}
    </span>
  );
}

/** Editorial list of MDX entries (case studies or articles). */
export function EntryList({ entries, base, lang }: { entries: Entry[]; base: "/work" | "/writing"; lang: Lang }) {
  const t = dict(lang).entry;
  return (
    <ul className="border-t border-ink">
      {entries.map((e) => (
        <li key={e.slug} className="reveal border-b border-rule">
          <Link
            href={localize(lang, `${base}/${e.slug}`)}
            className="group grid gap-3 py-7 md:grid-cols-12 md:gap-8 md:py-9"
          >
            <div className="label md:col-span-3 md:pt-2">
              <time dateTime={e.date}>{formatDate(e.date, lang)}</time>
              {e.draft && <span className="ml-2 text-accent">· {t.draft}</span>}
              {e.heldBy?.length ? <HeldBy flags={e.heldBy} lang={lang} /> : null}
              {e.kicker && <div className="mt-1 hidden md:block">{e.kicker}</div>}
            </div>
            <div className="md:col-span-8">
              <h3 className="font-serif text-[28px] leading-[1.1] tracking-[-0.02em] text-balance transition-colors group-hover:text-accent md:text-[34px]">
                {e.title}
              </h3>
              <p className="mt-2 max-w-[60ch] text-[16.5px] leading-relaxed text-muted text-pretty">
                {e.summary}
              </p>
            </div>
            <div className="hidden items-start justify-end pt-3 text-[20px] text-faint transition-all group-hover:translate-x-1 group-hover:text-accent md:col-span-1 md:flex">
              <ArrowRight />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
