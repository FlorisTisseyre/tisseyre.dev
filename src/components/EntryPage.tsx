import Link from "next/link";
import type { ReactNode } from "react";
import { HeldBy } from "./EntryList";
import { ArrowLeft, ArrowRight } from "./icons";
import { formatDate, type EntryMeta } from "@/lib/content";

/** Layout of one case study or article: header, then the MDX body as prose. */
export function EntryPage({
  meta,
  back,
  heldBy,
  children,
}: {
  meta: EntryMeta;
  heldBy?: string[];
  back: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <article className="pb-32">
      <header className="wrap pt-12 md:pt-20">
        <Link href={back.href} className="label link inline-flex items-center gap-2 !no-underline hover:!text-ink">
          <ArrowLeft /> {back.label}
        </Link>
        <div className="mt-10 grid gap-8 border-t border-ink pt-6 md:grid-cols-12 md:gap-10">
          <div className="label md:col-span-3">
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            {meta.length && <span> · {meta.length}</span>}
            {meta.draft && <span className="text-accent"> · draft</span>}
            {heldBy?.length ? <HeldBy flags={heldBy} /> : null}
            {meta.kicker && <div className="mt-1">{meta.kicker}</div>}
          </div>
          <div className="md:col-span-9">
            <h1 className="display rise text-[clamp(40px,6vw,84px)]">{meta.title}</h1>
            <p className="lede rise mt-6 max-w-[52ch]" style={{ "--i": 1 } as React.CSSProperties}>
              {meta.summary}
            </p>
            {meta.demo && (
              <p className="rise mt-8" style={{ "--i": 2 } as React.CSSProperties}>
                <Link href={meta.demo} className="btn btn-solid">
                  Walk into the demo <ArrowRight className="arrow" />
                </Link>
              </p>
            )}
          </div>
        </div>
      </header>
      <div className="wrap mt-14 md:mt-20">
        <div className="grid md:grid-cols-12 md:gap-10">
          <div className="prose md:col-span-9 md:col-start-4">{children}</div>
        </div>
      </div>
    </article>
  );
}
