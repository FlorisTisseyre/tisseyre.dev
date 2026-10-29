"use client";

import { useEffect, useMemo, useRef } from "react";
import { paragraphs } from "../lib/diff";
import { kindOf, plain, scenesOf, wordCount } from "../lib/markdown";
import { minutes, plural } from "../lib/format";
import { Icon } from "./common";
import { useAtelier } from "./store";

type Hit = { chapter: string; paragraph: number; before: string; match: string; after: string };

function useSearch(query: string): Hit[] {
  const { data, texts } = useAtelier();
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: Hit[] = [];
    for (const c of data.chapters) {
      paragraphs(texts[c.id].body).forEach((p, i) => {
        if (!["p", "dialog", "quote", "heading"].includes(kindOf(p))) return;
        const text = plain(p).replace(/\s+/g, " ");
        const at = text.toLowerCase().indexOf(q);
        if (at < 0 || hits.length >= 60) return;
        hits.push({ chapter: c.id, paragraph: i, before: text.slice(Math.max(0, at - 40), at), match: text.slice(at, at + q.length), after: text.slice(at + q.length, at + q.length + 70) });
      });
    }
    return hits;
  }, [query, data.chapters, texts]);
}

/**
 * The contents, as in the real atelier: one chapter per line (number, name), the open chapter unfolds its scenes.
 * Chapters with changes waiting for the author light up with their count, like the modified files of an IDE.
 */
export function Sommaire({ query, setQuery, onPick }: { query: string; setQuery: (q: string) => void; onPick?: () => void }) {
  const s = useAtelier();
  const { data, texts, pending, position, bookView } = s;
  const field = useRef<HTMLInputElement>(null);
  const hits = useSearch(query);
  const words = useMemo(() => data.chapters.reduce((n, c) => n + wordCount(texts[c.id].body), 0), [data.chapters, texts]);
  const lit = new Set(pending.map((p) => p.chapter)).size;
  const reviewing = bookView.kind === "review" ? bookView.chapter : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f" && field.current?.offsetParent) {
        e.preventDefault();
        field.current.focus();
        field.current.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 rounded-md border border-(--line) bg-(--surface) px-2.5 py-1.5 text-[13px] focus-within:border-(--accent)">
        <Icon name="search" className="text-(--faint)" />
        <input
          ref={field}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setQuery("")}
          placeholder="Search the book"
          aria-label="Search the book"
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-(--faint)"
        />
        {query ? (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear the search" className="text-(--faint) hover:text-(--ink)">
            <Icon name="close" />
          </button>
        ) : (
          <kbd>⌘F</kbd>
        )}
      </label>

      {query.trim().length >= 2 ? (
        <section aria-label="Search results" className="text-[13px]">
          <p className="mb-2 px-2 text-xs font-medium text-(--faint)">{hits.length ? plural(hits.length, "passage") : "Nothing found"}</p>
          <ol className="space-y-0.5">
            {hits.map((h) => (
              <li key={`${h.chapter}:${h.paragraph}`}>
                <button
                  type="button"
                  onClick={() => {
                    s.goToChapter(h.chapter, { paragraph: h.paragraph });
                    onPick?.();
                  }}
                  className="block w-full rounded-md px-2 py-1.5 text-left hover:bg-(--surface)"
                >
                  <span className="block text-[11px] text-(--faint)">
                    {s.num[h.chapter]}. {texts[h.chapter].title}
                  </span>
                  <span className="line-clamp-2 leading-snug text-(--muted)">
                    {h.before ? "…" : ""}
                    {h.before}
                    <mark className="rounded-sm bg-(--warn-soft) text-(--warn)">{h.match}</mark>
                    {h.after}…
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <nav aria-label="Contents" className="text-[13px]" data-tour="contents">
          <p className="mb-2 flex items-baseline justify-between px-2 text-xs font-medium text-(--faint)">
            <span>Contents</span>
            {lit ? (
              <button type="button" onClick={() => (s.openReview(), onPick?.())} className="text-(--accent) hover:underline" title="Chapters with changes proposed by the agent">
                {lit} with changes
              </button>
            ) : (
              <span className="font-normal">{minutes(words)} min read</span>
            )}
          </p>
          <ol className="space-y-px">
            {data.chapters.map((c) => {
              const here = reviewing ? reviewing === c.id : position.chapter === c.id;
              const count = pending.filter((p) => p.chapter === c.id).length;
              const scenes = scenesOf(texts[c.id].body);
              return (
                <li key={c.id}>
                  <div className={`group flex items-center rounded-md ${here ? "bg-(--surface) text-(--ink)" : count ? "text-(--ink)" : "text-(--muted)"} hover:bg-(--surface) hover:text-(--ink)`}>
                    <button
                      type="button"
                      onClick={() => {
                        s.goToChapter(c.id);
                        onPick?.();
                      }}
                      aria-current={here ? "location" : undefined}
                      className="flex min-w-0 flex-1 items-center gap-2.5 px-2 py-1.5 text-left"
                    >
                      <span className="w-5 shrink-0 text-right tabular-nums text-(--faint)">{c.num}</span>
                      <span className={`truncate ${count ? "font-medium" : ""}`}>{texts[c.id].title}</span>
                      {c.period ? <span className="ml-auto shrink-0 pl-1 text-[11px] tabular-nums text-(--faint)">{c.period}</span> : null}
                    </button>
                    {count ? (
                      <button
                        type="button"
                        onClick={() => {
                          s.openReview(c.id);
                          onPick?.();
                        }}
                        title={`Review the ${plural(count, "change")} the agent proposes in this chapter`}
                        data-tour="proposals-badge"
                        className="mr-1.5 shrink-0 rounded-full bg-(--accent-soft) px-1.5 text-xs font-medium tabular-nums text-(--accent) hover:bg-(--accent) hover:text-(--accent-ink)"
                      >
                        {count}
                      </button>
                    ) : null}
                  </div>
                  {here && scenes.length && !reviewing ? (
                    <ol className="mb-1.5 ml-[30px] border-l border-(--line)">
                      {scenes.map((sc, i) => {
                        const now = position.scene === sc.title;
                        return (
                          <li key={i}>
                            <button
                              type="button"
                              onClick={() => {
                                s.goToChapter(c.id, { scene: i });
                                onPick?.();
                              }}
                              className={`-ml-px block w-full truncate border-l py-1 pl-3 pr-2 text-left text-xs ${now ? "border-(--accent) text-(--ink)" : "border-transparent text-(--muted) hover:text-(--ink)"}`}
                            >
                              {sc.title}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <p className="mt-6 px-2 text-xs leading-relaxed text-(--faint)">
            {plural(data.chapters.length, "chapter")} · {words.toLocaleString("en-US")} words
          </p>
        </nav>
      )}
    </div>
  );
}
