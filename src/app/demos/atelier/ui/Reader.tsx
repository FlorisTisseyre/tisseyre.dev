"use client";

import { Fragment, useEffect, useRef } from "react";
import { scenesOf } from "../lib/markdown";
import { plural } from "../lib/format";
import { ChapterSheet, FrontPage } from "./Sheet";
import { useAtelier } from "./store";

/**
 * The book, continuous: the title page, then each chapter on its page, a band between chapters. The position (chapter
 * and scene under the reader's eyes) follows the scroll; a hairline shows how far into the book the reader is.
 */
export function Reader({ active, query }: { active: boolean; query: string }) {
  const s = useAtelier();
  const { data, texts, pending, position, setPosition, jump } = s;
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const here = useRef(position);

  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = root.scrollHeight - root.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, root.scrollTop / max) : 0})`;
      const line = root.getBoundingClientRect().top + root.clientHeight * 0.32;
      let chapter = data.chapters[0]?.id ?? "";
      let sheet: Element | null = null;
      root.querySelectorAll<HTMLElement>("article[data-chapter]").forEach((el) => {
        if (el.getBoundingClientRect().top <= line) {
          chapter = el.dataset.chapter ?? chapter;
          sheet = el;
        }
      });
      let scene: string | null = null;
      if (sheet) {
        let n = -1;
        (sheet as Element).querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
          if (el.getBoundingClientRect().top <= line) n = Number(el.dataset.scene);
        });
        if (n >= 0) scene = scenesOf(texts[chapter]?.body ?? "")[n]?.title ?? null;
      }
      if (here.current.chapter !== chapter || here.current.scene !== scene) {
        here.current = { chapter, scene };
        setPosition({ chapter, scene });
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [data.chapters, texts, setPosition, active]);

  // Going to a chapter, a scene or a paragraph (contents, search, plot, a character's arc).
  useEffect(() => {
    if (!jump || !active) return;
    const root = scroller.current;
    const sheet = root?.querySelector<HTMLElement>(`article[data-chapter="${jump.chapter}"]`);
    if (!root || !sheet) return;
    const target =
      jump.paragraph !== undefined
        ? sheet.querySelector<HTMLElement>(`[data-p="${jump.paragraph}"]`)
        : jump.scene !== undefined
          ? sheet.querySelector<HTMLElement>(`[data-scene="${jump.scene}"]`)
          : null;
    const frame = requestAnimationFrame(() => {
      if (target) target.scrollIntoView({ block: jump.paragraph !== undefined ? "center" : "start", behavior: "smooth" });
      else {
        const gap = sheet.previousElementSibling as HTMLElement | null;
        root.scrollTo({ top: (gap ?? sheet).offsetTop - 8, behavior: "smooth" });
      }
      if (target && jump.paragraph !== undefined) {
        target.setAttribute("data-flash", "");
        setTimeout(() => target.removeAttribute("data-flash"), 1600);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [jump, active]);

  return (
    <div ref={scroller} className={`book-col scroll h-full overflow-y-auto ${active ? "" : "hidden"}`} data-tour="book">
      <div className="progress" aria-hidden>
        <span ref={bar} style={{ transform: "scaleX(0)" }} />
      </div>
      <div className="px-6 pb-24 pt-8 max-[620px]:px-0 max-[620px]:pt-0">
        <FrontPage book={data.book} />
        {data.chapters.map((c, i) => {
          const t = texts[c.id];
          const mine = pending.filter((p) => p.chapter === c.id);
          const next = data.chapters[i + 1];
          return (
            <Fragment key={c.id}>
              <div className="chap-gap" aria-hidden>
                <span className="gap-num">{c.num}</span>
                <span className="gap-name">{t.title}</span>
                {c.period ? <span className="gap-period">{c.period}</span> : null}
              </div>
              <ChapterSheet
                id={c.id}
                period={c.period}
                title={t.title}
                pieces={[{ kind: "same", text: t.body }]}
                query={query}
                footer={
                  <div className="mt-10 flex items-center justify-center gap-3 ui text-[13px]">
                    {next ? (
                      <button type="button" onClick={() => s.goToChapter(next.id)} className="rounded-full border border-(--line) px-4 py-1.5 text-(--muted) hover:border-(--accent) hover:text-(--ink)">
                        Next · {next.num}. {texts[next.id].title} →
                      </button>
                    ) : (
                      <span className="end">· · ·</span>
                    )}
                  </div>
                }
              >
                {mine.length ? (
                  <button
                    type="button"
                    onClick={() => s.openReview(c.id)}
                    className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-(--accent-soft) px-2.5 py-1 ui text-[12px] font-medium text-(--accent) hover:bg-(--accent) hover:text-(--accent-ink) max-[620px]:static max-[620px]:mb-6 max-[620px]:inline-flex"
                  >
                    <span className="size-1.5 rounded-full bg-current" />
                    {plural(mine.length, "change")} proposed · review
                  </button>
                ) : null}
              </ChapterSheet>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
