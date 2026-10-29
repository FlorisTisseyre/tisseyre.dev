"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { proposalPieces } from "../lib/diff";
import { button } from "./common";
import { ChapterSheet, Inline } from "./Sheet";
import { useAtelier } from "./store";

/**
 * The agent's proposals in the page, as in the real atelier: the before struck through, the after highlighted, the
 * current one outlined. Accept (A), Reject (R) or Edit (E) one by one, or all at once. J / K go from one to the next,
 * then to the next chapter with changes. An accepted change becomes a version in the History.
 */
export function Review({ chapter, at }: { chapter: string; at: number }) {
  const s = useAtelier();
  const { data, texts, pending, setBookView, t } = s;
  const sheet = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ text: string; version?: boolean } | null>(null);
  const body = texts[chapter].body;
  const mine = useMemo(() => pending.filter((p) => p.chapter === chapter), [pending, chapter]);
  const { pieces, placed, stale } = useMemo(() => proposalPieces(body, mine), [body, mine]);
  const index = Math.min(at, placed.length - 1);
  const current = index >= 0 ? data.proposals.find((p) => p.id === placed[index].id) ?? null : null;
  const chaptersWith = data.chapters.filter((c) => pending.some((p) => p.chapter === c.id));
  const position = chaptersWith.findIndex((c) => c.id === chapter);
  const before = chaptersWith.slice(0, Math.max(0, position)).reduce((n, c) => n + pending.filter((p) => p.chapter === c.id).length, 0);
  const heading = current?.turn ? data.dialogue.slice(0, data.dialogue.findIndex((t) => t.id === current.turn)).findLast((t) => t.who === "author")?.text : undefined;

  // A chapter fully sorted: on to the next chapter that still has changes waiting.
  const nextWith = chaptersWith.find((c) => c.id !== chapter)?.id;
  useEffect(() => {
    if (placed.length || stale.length || !nextWith) return;
    const t = setTimeout(() => setBookView({ kind: "review", chapter: nextWith, at: 0 }), 450);
    return () => clearTimeout(t);
  }, [placed.length, stale.length, nextWith, setBookView]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(t);
  }, [notice]);

  useEffect(() => {
    const root = sheet.current;
    if (!root) return;
    root.querySelectorAll("[data-current]").forEach((e) => e.removeAttribute("data-current"));
    if (index < 0) return;
    const marks = root.querySelectorAll(`[data-change="${index}"]`);
    marks.forEach((e) => e.setAttribute("data-current", ""));
    marks[0]?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [index, pieces]);

  const move = useCallback(
    (delta: 1 | -1) => {
      const next = index + delta;
      if (next >= 0 && next < placed.length) return setBookView({ kind: "review", chapter, at: next });
      const neighbour = chaptersWith[position + delta];
      if (neighbour) setBookView({ kind: "review", chapter: neighbour.id, at: delta === 1 ? 0 : pending.filter((p) => p.chapter === neighbour.id).length - 1 });
    },
    [index, placed.length, chaptersWith, position, chapter, pending, setBookView],
  );
  const back = useCallback(() => s.goToChapter(chapter), [s, chapter]);
  const accept = useCallback(
    (ids: string[], edited?: string) => {
      s.decide(ids, "accept", edited);
      setDraft(null);
      setNotice({ text: t.accepted(ids.length), version: true });
    },
    [s, t],
  );
  const refuse = useCallback(
    (ids: string[]) => {
      s.decide(ids, "refuse");
      setNotice({ text: t.rejected(ids.length) });
    },
    [s, t],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
      const reviewing = current && draft === null;
      const command = {
        j: () => move(1),
        k: () => move(-1),
        Escape: back,
        ...(reviewing ? { a: () => accept([current.id]), r: () => refuse([current.id]), e: () => setDraft(current.after) } : {}),
      }[e.key];
      if (!command) return;
      e.preventDefault();
      command();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move, back, current, draft, accept, refuse]);

  const total = pending.length;
  const all = pending.map((p) => p.id);
  return (
    <div>
      <div className="sticky top-0 z-10 flex h-11 items-center gap-3 border-b border-(--line) bg-(--bg)/90 px-5 text-xs backdrop-blur max-sm:px-3">
        <span className="min-w-0 truncate text-(--muted)" title={heading}>
          <b className="font-medium text-(--ink)">
            {s.num[chapter]}. {texts[chapter].title}
          </b>
          {heading ? <span className="max-md:hidden"> · « {heading} »</span> : null}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-2 tabular-nums text-(--muted)">
          {current ? (
            <span data-testid="position">{t.changeOf(before + index + 1, total)}</span>
          ) : (
            <span>{t.nothingHere}</span>
          )}
          <button aria-label={t.previousChange} className="rounded px-1 hover:text-(--ink)" onClick={() => move(-1)}>
            <kbd>K</kbd>
          </button>
          <button aria-label={t.nextChange} className="rounded px-1 hover:text-(--ink)" onClick={() => move(1)}>
            <kbd>J</kbd>
          </button>
          <button className="ml-2 rounded-md border border-(--line) px-2 py-1 text-(--muted) hover:text-(--ink)" onClick={back}>
            {t.backToBook}
          </button>
        </span>
      </div>
      <div className="sticky top-11 z-10 border-b border-(--line) bg-(--surface)/95 px-5 py-2 text-xs backdrop-blur max-sm:px-3" data-testid="review" data-tour="review-bar">
        {current && draft === null ? (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-(--muted)">{t.thisChange}</span>
              <button className={button.primary} onClick={() => accept([current.id])}>
                {t.accept} <kbd className="ml-1 border-0 text-(--accent-ink) opacity-70">A</kbd>
              </button>
              <button className={button.ghost} onClick={() => refuse([current.id])}>
                {t.reject} <kbd className="ml-1 border-0 opacity-70">R</kbd>
              </button>
              <button className={button.ghost} onClick={() => setDraft(current.after)}>
                {t.edit} <kbd className="ml-1 border-0 opacity-70">E</kbd>
              </button>
              {all.length > 1 ? (
                <span className="ml-auto flex items-center gap-1 max-md:ml-0">
                  <span className="text-(--faint)">{t.waiting(all.length)}</span>
                  <button className={button.ghost} onClick={() => accept(all)}>
                    {t.acceptAll}
                  </button>
                  <button className={button.ghost} onClick={() => refuse(all)}>
                    {t.rejectAll}
                  </button>
                </span>
              ) : null}
            </div>
            <p className="text-[12.5px] leading-snug text-(--muted)">
              <span className="text-(--faint)">{t.reasonOf(data.book.voices.agent)}</span>
              <Inline text={current.rationale} />
            </p>
          </div>
        ) : current && draft !== null ? (
          <div className="space-y-2">
            <p className="text-(--muted)">{t.yourVersionOf}</p>
            <textarea
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) accept([current.id], draft);
                if (e.key === "Escape") setDraft(null);
              }}
              rows={Math.min(10, Math.max(3, Math.ceil(draft.length / 90) + 1))}
              className="font-book w-full rounded-md border border-(--line) bg-(--bg) p-3 text-[15px] leading-relaxed text-(--ink) outline-none focus:border-(--accent)"
              aria-label={t.yourVersion}
            />
            <div className="flex items-center gap-2">
              <button className={button.primary} onClick={() => accept([current.id], draft)} disabled={!draft.trim()}>
                {t.acceptMine} <kbd className="ml-1 border-0 text-(--accent-ink) opacity-70">⌘↵</kbd>
              </button>
              <button className={button.ghost} onClick={() => setDraft(null)}>
                {t.cancel}
              </button>
            </div>
          </div>
        ) : stale.length ? null : (
          <div className="flex flex-wrap items-center gap-2 text-(--muted)">
            <span>{pending.length ? t.nothingLeft : t.allSorted}</span>
            {chaptersWith[0] ? (
              <button className={button.ghost} onClick={() => s.openReview(chaptersWith[0].id)}>
                {t.nextWithChanges}
              </button>
            ) : (
              <button className={button.ghost} onClick={() => s.setSection("history")}>
                {t.seeInHistory}
              </button>
            )}
          </div>
        )}
        {stale.map((id) => {
          const p = data.proposals.find((x) => x.id === id)!;
          return (
            <div key={id} className="mt-2 space-y-2" data-testid="stale">
              <p className="text-(--warn)">{t.staleLead(data.book.voices.agent)}</p>
              <blockquote className="font-book max-h-40 overflow-y-auto border-l-2 border-(--warn) pl-3 text-[14px] leading-relaxed text-(--ink)">{p.after}</blockquote>
              <div className="flex flex-wrap items-center gap-2">
                <button className={button.primary} onClick={() => refuse([id])}>
                  {t.setAside}
                </button>
                <button className={button.ghost} onClick={() => void navigator.clipboard?.writeText(p.after).catch(() => undefined)}>
                  {t.copyText}
                </button>
                <span className="text-(--faint)">{t.bookUnchanged}</span>
              </div>
            </div>
          );
        })}
        {notice ? (
          <p role="status" className="rise mt-1.5 text-(--done)">
            {notice.text}{" "}
            {notice.version ? (
              <button className="underline underline-offset-2 hover:text-(--ink)" onClick={() => s.openVersion(s.versions[0]?.id ?? "")}>
                {t.nowAVersion}
              </button>
            ) : null}
          </p>
        ) : null}
      </div>
      <div ref={sheet} className="book-col px-6 pb-24 pt-8 max-[620px]:px-0 max-[620px]:pt-0">
        <ChapterSheet id={`review-${chapter}`} period={data.chapters.find((c) => c.id === chapter)?.period} title={texts[chapter].title} pieces={pieces} />
      </div>
    </div>
  );
}
