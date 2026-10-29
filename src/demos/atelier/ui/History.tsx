"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { diffLine, diffText, type Piece } from "../lib/diff";
import { formatDate, withoutYear } from "../lib/format";
import type { Version } from "../lib/types";
import { Badge, button } from "./common";
import { ChapterSheet } from "./Sheet";
import type { Strings } from "./strings";
import { useAtelier, type RevertPreview } from "./store";

const total = (c: Record<string, number> | undefined) => Object.values(c ?? {}).reduce((a, b) => a + b, 0);

/** The selected version: the one asked for, or the most recent. */
export function useCurrentVersion(): Version | null {
  const { versions, version } = useAtelier();
  return versions.find((v) => v.id === version?.id) ?? versions[0] ?? null;
}

function summary(t: Strings, v: Version, counts: Record<string, number> | undefined) {
  const added = v.files.filter((f) => !f.before).length;
  if (added === v.files.length) return t.newChapters(added);
  return t.chaptersChanges(v.files.length, total(counts));
}

/** Every version of the book, most recent first (left column), as in the real atelier. */
export function VersionList({ onPick }: { onPick?: () => void }) {
  const { versions, counts, revertedBy, historyLoaded, historyError, setVersion, t } = useAtelier();
  const current = useCurrentVersion();
  if (!historyLoaded && !versions.length) return <p className="px-2 py-4 text-xs text-(--faint)">{historyError ? t.historyError : t.historyLoading}</p>;
  return (
    <nav aria-label={t.versions} data-tour="history-list">
      <p className="mb-2 flex items-baseline justify-between px-1 text-xs font-medium text-(--faint)">
        <span>{t.versionCount(versions.length)}</span>
        <span className="font-normal">{t.fromGit}</span>
      </p>
      <ol className="space-y-0.5">
        {versions.map((v) => {
          const on = v.id === current?.id;
          const undone = revertedBy[v.id];
          return (
            <li key={v.id}>
              <button
                type="button"
                onClick={() => {
                  setVersion({ id: v.id, chapter: null });
                  onPick?.();
                }}
                aria-current={on ? "true" : undefined}
                className={`block w-full rounded-md px-2.5 py-2 text-left ${on ? "bg-(--surface) text-(--ink) shadow-sm" : "text-(--muted) hover:text-(--ink)"}`}
              >
                <span className="flex items-center gap-2 text-xs text-(--faint)">
                  <span>{t.kind[v.kind]}</span>
                  <span>·</span>
                  <span className="truncate">{v.local ? t.justNow : withoutYear(formatDate(v.date, t.locale))}</span>
                  {undone ? <span className="ml-auto text-(--warn)">{t.reverted}</span> : v.local ? <span className="ml-auto size-1.5 shrink-0 rounded-full bg-(--accent)" /> : null}
                </span>
                <span className={`mt-0.5 line-clamp-2 leading-snug ${undone ? "line-through decoration-(--faint)" : ""}`}>{v.title}</span>
                <span className="mt-0.5 block text-xs text-(--faint)">
                  {summary(t, v, counts.get(v.id))}
                  {v.local ? "" : ` · ${v.id.slice(0, 7)}`}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** « Go back before »: first what would change (or the conflict that prevents it), then the confirmation. */
function RevertPanel({ v }: { v: Version }) {
  const s = useAtelier();
  const { t } = s;
  const [preview, setPreview] = useState<RevertPreview | null>(null);
  const name = (chapter: string) => `${s.num[chapter]}. ${s.titles[chapter] ?? chapter}`;
  if (!preview)
    return (
      <button className={button.secondary} onClick={() => setPreview(s.previewRevert(v.id))} data-testid="revert">
        {t.goBackBefore}
      </button>
    );
  if (!preview.ok && preview.reason === "added")
    return (
      <section className="rounded-lg border border-(--line) bg-(--surface) p-4 text-[13px]">
        <p className="font-medium">{t.createdThese(preview.chapters.length)}</p>
        <p className="mt-1 text-(--muted)">{t.wouldRemove(preview.chapters.map(name).join(", "))}</p>
        <button className="mt-2 text-xs underline" onClick={() => setPreview(null)}>
          {t.close}
        </button>
      </section>
    );
  if (!preview.ok && preview.reason === "conflict")
    return (
      <section role="alert" className="rounded-lg border border-(--warn)/40 bg-(--warn-soft) p-4 text-[13px] text-(--warn)">
        <p className="font-medium">{t.cantUndo}</p>
        <p className="mt-1">{t.touchedSame}</p>
        <ul className="mt-2 space-y-1">
          {preview.conflicts.map((c) => (
            <li key={c.chapter}>
              <span className="font-medium">{name(c.chapter)}</span>
              {c.later.length ? (
                <>
                  {" "}
                  — {t.touchedSince}{" "}
                  {c.later.map((l, i) => (
                    <span key={l.id}>
                      {i ? ", " : ""}« {l.title} »
                    </span>
                  ))}
                </>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="mt-2">{t.undoRecentFirst}</p>
        <button className="mt-2 text-xs underline" onClick={() => setPreview(null)}>
          {t.close}
        </button>
      </section>
    );
  if (!preview.ok) return null;
  const n = preview.chapters.reduce((a, c) => a + c.changes, 0);
  return (
    <section className="rise rounded-lg border border-(--line) bg-(--surface) p-4 text-[13px]">
      <p className="font-medium">{t.goBackQuestion}</p>
      <p className="mt-1 text-(--muted)">{t.goBackEffect(preview.chapters.length, n)}</p>
      <div className="mt-3 flex gap-2">
        <button className={button.ghost} onClick={() => setPreview(null)}>
          {t.keep}
        </button>
        <button
          className={button.primary}
          onClick={() => {
            if (s.revert(v.id)) setPreview(null);
            else setPreview(s.previewRevert(v.id));
          }}
        >
          {t.goBackBefore}
        </button>
      </div>
    </section>
  );
}

/** A version: its message, the chapters it touched, the diff in the page (J / K from one change to the next). */
export function VersionDetail() {
  const s = useAtelier();
  const { t } = s;
  const v = useCurrentVersion();
  const sheet = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const file = v ? (v.files.find((f) => f.chapter === s.version?.chapter) ?? v.files[0]) : null;
  const diff = useMemo(() => {
    if (!file?.after) return null;
    if (!file.before) return { title: [{ kind: "same", text: file.after.title }] as Piece[], pieces: [{ kind: "same", text: file.after.body }] as Piece[], changes: 0 };
    const t = diffLine(file.before.title, file.after.title);
    const b = diffText(file.before.body, file.after.body);
    const pieces = b.pieces.map((p) => (p.kind === "same" ? p : { ...p, change: p.change + t.changes }));
    return { title: t.pieces, pieces, changes: t.changes + b.changes };
  }, [file]);
  const changes = diff?.changes ?? 0;
  const current = Math.min(at, Math.max(0, changes - 1));
  const moved = useRef(false);

  const key = `${v?.id}:${file?.chapter}`;
  const [seen, setSeen] = useState(key);
  if (seen !== key) {
    setSeen(key);
    setAt(0);
  }

  useEffect(() => {
    const root = sheet.current;
    if (!root || !changes) return;
    root.querySelectorAll("[data-current]").forEach((e) => e.removeAttribute("data-current"));
    const marks = root.querySelectorAll(`[data-change="${current}"]`);
    marks.forEach((e) => e.setAttribute("data-current", ""));
    // First display: bring the change into view, except on a phone where the version's title and "Go back before"
    // come first; then centre each move.
    if (moved.current || window.innerWidth >= 768) marks[0]?.scrollIntoView({ block: moved.current ? "center" : "nearest", behavior: "smooth" });
  }, [current, changes, diff]);

  const move = useCallback(
    (d: 1 | -1) => {
      moved.current = true;
      setAt((c) => Math.max(0, Math.min(changes - 1, c + d)));
    },
    [changes],
  );
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== "j" && e.key !== "k") return;
      e.preventDefault();
      move(e.key === "j" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  if (!v) return <p className="px-8 py-24 text-center text-(--muted)">{s.historyError ? t.historyError : t.historyLoading}</p>;
  const counts = s.counts.get(v.id);
  const undone = s.revertedBy[v.id];
  const undoneBy = undone ? s.versions.find((x) => x.id === undone) : null;
  const reverts = v.reverts ? s.versions.find((x) => x.id === v.reverts) : null;
  const request = v.dialogue.length ? s.data.dialogue.find((t) => t.id === v.dialogue[0]) : null;
  return (
    <div>
      <header className="mx-auto max-w-[640px] px-6 pt-10 max-sm:px-4 max-sm:pt-6">
        <p className="flex flex-wrap items-center gap-2 text-xs text-(--faint)">
          <span>{t.kind[v.kind]}</span>
          <span>·</span>
          <span>{v.local ? t.justNowHere : formatDate(v.date, t.locale)}</span>
          {v.local ? null : (
            <>
              <span>·</span>
              <span className="font-mono" title={`git commit ${v.id}`}>
                {v.id.slice(0, 7)}
              </span>
            </>
          )}
          {undoneBy ? <Badge tone="warn">{t.revertedBadge}</Badge> : null}
        </p>
        <h1 className="mt-2 text-xl font-semibold leading-snug tracking-tight">{v.title}</h1>
        {reverts ? <p className="mt-1 text-(--muted)">{t.goesBackOn(reverts.title.replace(/\.$/, ""))}</p> : null}
        {v.body ? <p className="mt-3 whitespace-pre-line leading-relaxed text-(--muted)">{v.body}</p> : null}
        {request ? (
          <p className="mt-3 text-xs text-(--faint)">
            {t.madeInConversation} ·{" "}
            <button className="text-(--accent) hover:underline" onClick={() => s.showTurn(request.id)}>
              {t.seeExchange}
            </button>
          </p>
        ) : null}
        {!undoneBy ? (
          <div className="mt-5">
            <RevertPanel key={v.id} v={v} />
          </div>
        ) : null}
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.chaptersTouched}>
          {v.files.map((f) => (
            <li key={f.chapter}>
              <button
                type="button"
                onClick={() => s.setVersion({ id: v.id, chapter: f.chapter })}
                aria-current={f.chapter === file?.chapter ? "true" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${f.chapter === file?.chapter ? "border-(--accent) bg-(--accent-soft) text-(--accent)" : "border-(--line) text-(--muted) hover:text-(--ink)"}`}
              >
                <span>{(f.after ?? f.before)?.title ?? f.chapter}</span>
                <span className="tabular-nums text-(--faint)">{f.before ? (counts?.[f.chapter] ?? 0) : t.newMark}</span>
              </button>
            </li>
          ))}
        </ul>
      </header>
      {diff ? (
        <>
          <div className="sticky top-0 z-10 mt-4 flex h-11 items-center justify-end gap-3 border-b border-(--line) bg-(--bg)/90 px-5 text-xs tabular-nums text-(--muted) backdrop-blur">
            {changes ? (
              <>
                <span data-testid="position">{t.changeOf(current + 1, changes)}</span>
                <button aria-label={t.previousChange} className="rounded px-1 hover:text-(--ink)" onClick={() => move(-1)}>
                  <kbd>K</kbd>
                </button>
                <button aria-label={t.nextChange} className="rounded px-1 hover:text-(--ink)" onClick={() => move(1)}>
                  <kbd>J</kbd>
                </button>
              </>
            ) : (
              <span>{file?.before ? t.noVisibleChange : t.firstWritten}</span>
            )}
          </div>
          <div ref={sheet} className="book-col px-6 pb-24 pt-8 max-[620px]:px-0 max-[620px]:pt-0">
            <ChapterSheet id={`v-${file?.chapter}`} title={<HistoryTitle pieces={diff.title} />} pieces={diff.pieces} />
          </div>
        </>
      ) : (
        <p className="px-8 py-16 text-center text-(--muted)">{t.removedChapter}</p>
      )}
    </div>
  );
}

function HistoryTitle({ pieces }: { pieces: Piece[] }) {
  return (
    <>
      {pieces.map((p, i) =>
        p.kind === "same" ? (
          <span key={i}>{p.text}</span>
        ) : p.kind === "del" ? (
          <del key={i} data-change={p.change}>
            {p.text}
          </del>
        ) : (
          <ins key={i} data-change={p.change}>
            {p.text}
          </ins>
        ),
      )}
    </>
  );
}
