import Link from "next/link";
import { Receipt } from "@/components/Receipt";
import { SectionHead } from "@/components/SectionHead";
import { dict } from "@/i18n";
import { localize, type Lang } from "@/i18n/config";
import { rich } from "@/i18n/rich";

type RoleId = keyof ReturnType<typeof dict>["home"]["career"]["roles"];

// Words: home.career.roles.<id> in src/i18n.
const roles: RoleId[] = ["scaleup", "octo", "anaqua", "arcelor", "steria"];

export function Career({ lang, n }: { lang: Lang; n: string }) {
  const t = dict(lang).home.career;
  return (
    <section id="career" className="wrap scroll-mt-20 pt-28 pb-28">
      <SectionHead
        n={n}
        label={t.label}
        title={rich(t.title)}
        aside={rich(t.aside, { slots: { receipt: <Receipt id="career" lang={lang} /> } })}
      />
      <ol className="mt-14 border-t border-ink">
        {roles.map((id) => {
          const r = t.roles[id];
          return (
            <li key={id} className="reveal grid gap-2 border-b border-rule py-6 md:grid-cols-12 md:gap-8">
              <div className="label num pt-1 md:col-span-2">{r.years}</div>
              <div className="md:col-span-4">
                <div className="font-serif text-[22px] leading-tight tracking-[-0.01em]">{r.role}</div>
                <div className="mt-1 text-[15px] text-muted">{r.org}</div>
              </div>
              <p className="text-[16px] leading-relaxed text-ink-2 text-pretty md:col-span-6">{r.line}</p>
            </li>
          );
        })}
      </ol>
      <p className="mt-8">
        <Link href={localize(lang, "/cv")} className="label link !text-[12.5px] !text-ink">
          {t.more}
        </Link>
      </p>
    </section>
  );
}
