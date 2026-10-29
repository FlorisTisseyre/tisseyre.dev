import Link from "next/link";
import { EntryList } from "@/components/EntryList";
import { SectionHead } from "@/components/SectionHead";
import type { EntryMeta } from "@/lib/content";

export function Writing({ n, articles }: { n: string; articles: (EntryMeta & { slug: string })[] }) {
  if (articles.length === 0) return null;
  return (
    <section id="writing" className="wrap scroll-mt-20 pt-28">
      <SectionHead
        n={n}
        label="Writing"
        title={
          <>
            Notes <em>from the work.</em>
          </>
        }
        aside="Short essays on working with agents: what held, what broke, and the numbers behind both."
      />
      <div className="mt-12">
        <EntryList entries={articles.slice(0, 3)} base="/writing" />
      </div>
      <p className="mt-8">
        <Link href="/writing" className="label link !text-[12.5px] !text-ink">
          All writing →
        </Link>
      </p>
    </section>
  );
}
