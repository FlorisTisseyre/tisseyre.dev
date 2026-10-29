"use client";

import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { scenesOf } from "../lib/markdown";
import { plural } from "../lib/format";
import type { PlotEvent } from "../lib/types";
import { Icon, Portrait, Segmented } from "./common";
import { usePresence } from "./Characters";
import { Inline } from "./Sheet";
import { useAtelier } from "./store";

function Block({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="rounded-[10px] border border-(--line) bg-(--surface) px-[18px] py-4">
      <h2 className="mb-2.5 flex items-center justify-between gap-2.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-(--faint)">
        {title}
        {aside ? <span className="font-normal normal-case tracking-normal">{aside}</span> : null}
      </h2>
      {children}
    </section>
  );
}

/** `2023`, `2023-06` → `June 2023`, `2023-06-14` → `June 14, 2023`. */
function when(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  if (!m) return String(y);
  const at = new Date(Date.UTC(y, m - 1, d || 1));
  return at.toLocaleDateString("en-US", { month: "long", year: "numeric", ...(d ? { day: "numeric" } : {}), timeZone: "UTC" });
}

/**
 * The plot: its summary, then the intensity strip (one notch per chapter, one stroke per key moment) that picks a
 * chapter; under it the chapter's synthesis, scenes, key moments and the people in it. Or the dated timeline.
 */
export function PlotView() {
  const s = useAtelier();
  const { data, texts, plotChapter, setPlotChapter } = s;
  const presence = usePresence();
  const [vue, setVue] = useState<"chapters" | "timeline">("chapters");
  const byChapter = useMemo(() => {
    const m = new Map<string, PlotEvent[]>();
    for (const e of data.plot.events) m.set(e.chapter, [...(m.get(e.chapter) ?? []), e]);
    return m;
  }, [data.plot.events]);
  const index = Math.max(0, data.chapters.findIndex((c) => c.id === plotChapter));
  const chapter = data.chapters[index];
  const step = (d: -1 | 1) => {
    const next = data.chapters[index + d];
    if (next) setPlotChapter(next.id);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.closest("input, textarea")) return;
      const d = e.key === "ArrowRight" || e.key === "j" ? 1 : e.key === "ArrowLeft" || e.key === "k" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const next = data.chapters[index + d];
      if (next) setPlotChapter(next.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [data.chapters, index, setPlotChapter]);
  if (!chapter) return null;

  const periods = [...new Set(data.chapters.map((c) => c.period))];
  const max = Math.max(1, ...[...byChapter.values()].map((v) => v.length));
  const moments = byChapter.get(chapter.id) ?? [];
  const scenes = scenesOf(texts[chapter.id].body);
  const people = data.characters.map((c) => ({ c, n: presence.get(c.slug)?.[index] ?? 0 })).filter((p) => p.n);
  const most = Math.max(1, ...people.map((p) => p.n));

  return (
    <div className="pb-16">
      <div className="border-b border-(--line) px-10 pb-6 pt-8 max-sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-book text-4xl leading-none tracking-tight">Plot</h1>
          <div className="w-56">
            <Segmented
              label="View"
              value={vue}
              onChange={setVue}
              options={[
                { id: "chapters", label: "Chapters" },
                { id: "timeline", label: "Timeline" },
              ]}
            />
          </div>
        </div>
        <p className="mt-4 max-w-3xl leading-relaxed text-(--muted)">
          <Inline text={data.plot.summary} />
        </p>
      </div>

      {vue === "chapters" ? (
        <>
          <div className="border-b border-(--line) px-10 pb-5 pt-5 max-sm:px-4">
            <div className="flex gap-6 overflow-x-auto" role="group" aria-label="Chapters strip">
              {periods.map((period) => {
                const mine = data.chapters.filter((c) => c.period === period);
                return (
                  <div key={period} className="min-w-0" style={{ flex: `${mine.length} 1 0` }}>
                    <p className="mb-0.5 px-1 text-[11px] text-(--faint)">{period || "—"}</p>
                    <div className="relative flex">
                      <span aria-hidden className="absolute inset-x-0 top-[29px] h-px bg-(--line)" />
                      {mine.map((c) => {
                        const k = byChapter.get(c.id)?.length ?? 0;
                        const on = c.id === chapter.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setPlotChapter(c.id)}
                            aria-current={on ? "true" : undefined}
                            title={`${c.num}. ${texts[c.id].title}${k ? ` — ${plural(k, "key moment")}` : ""}`}
                            className={`group relative flex min-w-12 max-w-20 flex-1 flex-col items-center rounded-md pb-1 pt-0.5 ${on ? "bg-(--accent-soft)" : "hover:bg-(--raised)"}`}
                          >
                            <span className="flex h-6 flex-col-reverse items-center gap-px">
                              {Array.from({ length: Math.min(k, max) }, (_, i) => (
                                <span key={i} className="block h-[3px] w-3 rounded-full bg-(--accent)/70" />
                              ))}
                            </span>
                            <span className={`relative mt-px block size-2.5 rounded-full border-2 ${k ? "border-(--accent) bg-(--accent)" : "border-(--line) bg-(--bg)"} ${on ? "ring-4 ring-(--accent)/35" : ""}`} />
                            <span className={`mt-1 text-[10px] tabular-nums ${on ? "font-semibold text-(--accent)" : "text-(--ink)"}`}>{c.num}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2 className="font-book text-2xl leading-tight">
                {chapter.num}. {texts[chapter.id].title}
              </h2>
              {chapter.period ? <span className="rounded border border-(--line) px-1.5 py-0.5 text-[11px] text-(--muted)">{chapter.period}</span> : null}
              <span className="text-xs text-(--muted)">
                {plural(scenes.length, "scene")} · {plural(moments.length, "key moment")} · {plural(people.length, "character")}
              </span>
              <button type="button" onClick={() => s.goToChapter(chapter.id)} className="text-xs text-(--accent) hover:underline">
                Open the chapter →
              </button>
              <span className="ml-auto flex gap-1.5">
                <button type="button" aria-label="Previous chapter" disabled={index === 0} onClick={() => step(-1)} className="rounded-md border border-(--line) p-1.5 text-(--muted) hover:text-(--ink) disabled:opacity-30">
                  <Icon name="arrow-left" />
                </button>
                <button type="button" aria-label="Next chapter" disabled={index === data.chapters.length - 1} onClick={() => step(1)} className="rounded-md border border-(--line) p-1.5 text-(--muted) hover:text-(--ink) disabled:opacity-30">
                  <Icon name="arrow-right" />
                </button>
              </span>
            </div>
          </div>
          <div className="grid gap-5 px-10 pt-6 max-sm:px-4 lg:grid-cols-[1.45fr_1fr]">
            <div className="space-y-5">
              <Block title="Synthesis">
                <p className="font-book text-[16.5px] leading-relaxed">
                  <Inline text={chapter.summary || "No summary yet."} />
                </p>
              </Block>
              {scenes.length ? (
                <Block title="Scenes" aside={scenes.length}>
                  <ol className="space-y-1.5">
                    {scenes.map((sc, i) => (
                      <li key={i}>
                        <button type="button" onClick={() => s.goToChapter(chapter.id, { scene: i })} className="flex w-full items-baseline gap-2.5 rounded-md px-2 py-1.5 text-left hover:bg-(--raised)">
                          <span className="w-4 shrink-0 text-right text-xs tabular-nums text-(--faint)">{i + 1}</span>
                          <span>{sc.title}</span>
                          {sc.date || sc.place ? <span className="ml-auto text-xs text-(--faint)">{[sc.date, sc.place].filter(Boolean).join(" · ")}</span> : null}
                        </button>
                      </li>
                    ))}
                  </ol>
                </Block>
              ) : null}
            </div>
            <div className="space-y-5">
              <Block title="Key moments" aside={moments.length}>
                {moments.length ? (
                  <ol className="space-y-2">
                    {moments.map((m, i) => (
                      <li key={i} className="rounded-lg border border-(--line) bg-(--bg) px-3 py-2.5">
                        <p className="text-xs text-(--accent)">{when(m.date)}</p>
                        <p className="mt-0.5">{m.title}</p>
                        {m.text ? <p className="mt-0.5 text-[13px] text-(--muted)">{m.text}</p> : null}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-(--faint)">No key moment in this chapter.</p>
                )}
              </Block>
              <Block title="Characters" aside="mentions">
                {people.length ? (
                  <ul className="space-y-2.5">
                    {people.map(({ c, n }) => (
                      <li key={c.slug}>
                        <button type="button" onClick={() => (s.setCharacter(c.slug), s.setSection("characters"))} className="flex w-full items-center gap-3 text-left hover:text-(--accent)">
                          <Portrait name={c.name} src={c.portrait} size="sm" />
                          <span className="min-w-0 flex-1 truncate">{c.name}</span>
                          <span className="h-1 w-20 overflow-hidden rounded-full bg-(--line)">
                            <span className="block h-full rounded-full bg-(--accent)" style={{ width: `${(100 * n) / most}%` }} />
                          </span>
                          <span className="w-6 text-right text-xs tabular-nums text-(--muted)">{n}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-(--faint)">Nobody is named in this chapter.</p>
                )}
              </Block>
            </div>
          </div>
        </>
      ) : (
        <Timeline />
      )}
    </div>
  );
}

function Timeline() {
  const s = useAtelier();
  const events = [...s.data.plot.events].sort((a, b) => a.date.localeCompare(b.date));
  const years = [...new Set(events.map((e) => e.date.slice(0, 4)))];
  return (
    <div className="mx-auto max-w-3xl px-10 pt-8 max-sm:px-4">
      {years.map((y) => (
        <section key={y} className="mb-8">
          <h2 className="font-book mb-3 text-3xl text-(--accent)">{y}</h2>
          <ol className="relative ml-2 space-y-4 border-l border-(--accent)/30 pl-6">
            {events
              .filter((e) => e.date.startsWith(y))
              .map((e, i) => (
                <li key={i} className="relative">
                  <span aria-hidden className="absolute top-[6px] rounded-full border-2 border-(--bg) bg-(--accent)" style={{ width: 9 + 2 * (e.intensity ?? 1), height: 9 + 2 * (e.intensity ?? 1), left: -24.5 - (9 + 2 * (e.intensity ?? 1)) / 2 }} />
                  <p className="flex flex-wrap items-baseline gap-2">
                    <span className="text-xs text-(--faint)">{when(e.date)}</span>
                    <span className="font-medium">{e.title}</span>
                    <button type="button" onClick={() => s.goToChapter(e.chapter)} className="rounded bg-(--raised) px-1.5 text-[11px] tabular-nums text-(--muted) hover:text-(--ink)">
                      ch. {s.num[e.chapter]}
                    </button>
                  </p>
                  {e.text ? <p className="mt-0.5 text-[13px] text-(--muted)">{e.text}</p> : null}
                </li>
              ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
