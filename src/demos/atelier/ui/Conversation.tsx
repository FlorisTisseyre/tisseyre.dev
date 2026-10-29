"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatDate, formatDuration } from "../lib/format";
import type { Turn, Version } from "../lib/types";
import { button, Icon } from "./common";
import { Inline } from "./Sheet";
import { useAtelier, type RevertPreview } from "./store";

function Paragraphs({ text, words }: { text: string; words?: number }) {
  const shown = words === undefined ? text : text.split(/(\s+)/).slice(0, words * 2).join("");
  return (
    <div className={`space-y-2 leading-relaxed ${words !== undefined ? "caret" : ""}`}>
      {shown.split(/\n\s*\n/).map((p, i) => (
        <p key={i} className="whitespace-pre-line">
          <Inline text={p} />
        </p>
      ))}
    </div>
  );
}

/** « Undo this change », compact, under the message that made it. */
function UndoInline({ v }: { v: Version }) {
  const s = useAtelier();
  const { t } = s;
  const [preview, setPreview] = useState<RevertPreview | null>(null);
  if (!preview)
    return (
      <button className="text-xs text-(--muted) underline-offset-2 hover:text-(--ink) hover:underline" onClick={() => setPreview(s.previewRevert(v.id))}>
        {t.undoThis}
      </button>
    );
  if (!preview.ok)
    return (
      <p className="mt-1 rounded-md bg-(--warn-soft) px-2.5 py-2 text-xs text-(--warn)">
        {preview.reason === "added" ? t.undoAdded : t.undoConflict}{" "}
        <button className="underline" onClick={() => setPreview(null)}>
          {t.close}
        </button>
      </p>
    );
  return (
    <div className="rise mt-1.5 rounded-md border border-(--line) bg-(--bg) p-2.5 text-xs">
      <p className="text-(--muted)">{t.undoQuestion}</p>
      <div className="mt-2 flex gap-2">
        <button className="rounded px-2 py-1 text-(--muted) hover:text-(--ink)" onClick={() => setPreview(null)}>
          {t.keep}
        </button>
        <button className="rounded bg-(--accent) px-2 py-1 font-medium text-(--accent-ink)" onClick={() => s.revert(v.id) && setPreview(null)}>
          {t.undoConfirm}
        </button>
      </div>
    </div>
  );
}

function AgentTurn({ t, words, flash }: { t: Turn; words?: number; flash: boolean }) {
  const s = useAtelier();
  const { data, decisions, versions, counts, revertedBy, t: tr } = s;
  const made = versions.filter((v) => v.dialogue.includes(t.id));
  const mine = (t.proposals ?? []).map((id) => data.proposals.find((p) => p.id === id)!).filter(Boolean);
  const pendingN = mine.filter((p) => (decisions[p.id] ?? "pending") === "pending").length;
  const accepted = mine.filter((p) => decisions[p.id] === "accepted").length;
  const refused = mine.filter((p) => decisions[p.id] === "refused").length;
  const typing = words !== undefined;
  return (
    <li className={`pr-2 ${flash ? "rounded-lg bg-(--accent-soft)/60 ring-8 ring-(--accent-soft)/60" : ""}`} data-turn={t.id}>
      <p className="mb-1 flex items-center gap-1.5 text-xs text-(--faint)">
        <span>{data.book.voices.agent}</span>
        {typing ? (
          <>
            <span className="relative mx-0.5 flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-(--accent) opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-(--accent)" />
            </span>
            <span>{tr.answering}</span>
          </>
        ) : t.durationMs ? (
          <span>· {formatDuration(t.durationMs)}</span>
        ) : null}
      </p>
      <Paragraphs text={t.text} words={words} />
      {!typing && mine.length ? (
        <div className="mt-2.5 rounded-lg border border-(--line) px-3 py-2" data-tour="proposals">
          {pendingN ? (
            <button type="button" onClick={() => s.openReview(undefined, mine.find((p) => (decisions[p.id] ?? "pending") === "pending")?.id)} className="text-[13px] font-medium text-(--accent) hover:underline">
              {tr.toReview(pendingN)}
            </button>
          ) : (
            <span className="text-[13px] text-(--muted)">{tr.sorted}</span>
          )}
          {accepted || refused ? <span className="text-xs text-(--faint)"> · {[accepted ? tr.acceptedN(accepted) : "", refused ? tr.rejectedN(refused) : ""].filter(Boolean).join(", ")}</span> : null}
        </div>
      ) : null}
      {!typing && made.length > 3 ? (
        // One turn that made many versions (a chapter each, e.g. a translation): one card, not a column of them.
        <div className="mt-2.5 rounded-lg border border-(--line) px-3 py-2">
          <button type="button" onClick={() => s.openVersion(made[0].id)} className="text-[13px] font-medium text-(--accent) hover:underline">
            {made.every((v) => v.files.every((f) => !f.before)) ? tr.chaptersWritten(made.reduce((n, v) => n + v.files.length, 0)) : tr.chaptersChanged(new Set(made.flatMap((v) => v.files.map((f) => f.chapter))).size)}
          </button>
          <span className="text-xs text-(--faint)"> · {tr.versionCount(made.length)}</span>
        </div>
      ) : null}
      {!typing && made.length <= 3
        ? made.map((v) => {
            const c = counts.get(v.id) ?? {};
            const n = Object.values(c).reduce((a, b) => a + b, 0);
            const added = v.files.every((f) => !f.before);
            const undone = revertedBy[v.id];
            return (
              <div key={v.id} className={`mt-2.5 rounded-lg border border-(--line) px-3 py-2 ${undone ? "opacity-60" : ""}`}>
                <button type="button" onClick={() => s.openVersion(v.id)} className="text-[13px] font-medium text-(--accent) hover:underline">
                  {added ? tr.chaptersWritten(v.files.length) : tr.chaptersChanged(v.files.length)}
                  {added ? null : <span className="font-normal text-(--faint)"> · {tr.changes(n)}</span>}
                </button>
                {v.local ? <span className="text-xs text-(--faint)"> · {tr.acceptedByYou}</span> : null}
                <div className="mt-1">{undone ? <p className="text-xs text-(--warn)">{tr.undone}</p> : <UndoInline v={v} />}</div>
              </div>
            );
          })
        : null}
    </li>
  );
}

/** The replay of the dialogue that wrote the book: requests, answers, and what each answer changed. */
export function Conversation({ onClose }: { onClose?: () => void }) {
  const s = useAtelier();
  const { data, extraTurns, setExtraTurns, focusTurn, position, section, bookView, texts, pending, t: words } = s;
  const turns = useMemo(() => [...data.dialogue, ...extraTurns], [data.dialogue, extraTurns]);
  const [tab, setTab] = useState<"conversation" | "review">("conversation");
  const [replay, setReplay] = useState<{ shown: number; words?: number } | null>(null);
  const [draft, setDraft] = useState("");
  const [deep, setDeep] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);

  // Replay: author turns appear, agent turns type themselves out, then the next one.
  useEffect(() => {
    if (!replay) return;
    if (replay.shown > turns.length) {
      const t = setTimeout(() => setReplay(null), 200);
      return () => clearTimeout(t);
    }
    const t = turns[replay.shown - 1];
    const total = t ? t.text.split(/\s+/).length : 0;
    if (t?.who === "agent" && (replay.words ?? 0) < total) {
      const id = setTimeout(() => setReplay({ shown: replay.shown, words: Math.min(total, (replay.words ?? 0) + 3) }), 45);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setReplay({ shown: replay.shown + 1, words: 0 }), t?.who === "author" ? 900 : 650);
    return () => clearTimeout(id);
  }, [replay, turns]);

  const visible = replay ? turns.slice(0, replay.shown) : turns;
  const lastKey = `${visible.length}:${replay?.words ?? ""}:${s.versions.length}`;
  useEffect(() => {
    const el = list.current;
    if (el && !focusTurn) el.scrollTop = el.scrollHeight;
  }, [lastKey, focusTurn]);

  const [seenFocus, setSeenFocus] = useState(focusTurn?.seq);
  if (focusTurn && focusTurn.seq !== seenFocus) {
    setSeenFocus(focusTurn.seq);
    setTab("conversation");
    setReplay(null);
    setFlash(focusTurn.id);
  }
  useEffect(() => {
    if (!focusTurn) return;
    const frame = requestAnimationFrame(() => list.current?.querySelector(`[data-turn="${focusTurn.id}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" }));
    const t = setTimeout(() => setFlash(null), 1800);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(t);
    };
  }, [focusTurn]);

  const context =
    section === "book"
      ? bookView.kind === "review"
        ? words.ctxReview(texts[bookView.chapter].title)
        : `${words.quoted(texts[position.chapter]?.title ?? "")}${position.scene ? words.ctxScene(position.scene) : ""}`
      : section === "characters"
        ? words.ctxSheet(data.characters.find((c) => c.slug === s.character)?.name ?? "")
        : section === "plot"
          ? words.ctxPlot(texts[s.plotChapter]?.title ?? "")
          : words.ctxVersion(s.versions.find((v) => v.id === s.version?.id)?.title ?? s.versions[0]?.title ?? "");

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const now = new Date().toISOString();
    setExtraTurns((x) => [
      ...x,
      { id: `you-${x.length}`, who: "author", date: now, text, context: undefined },
      {
        id: `echo-${x.length}`,
        who: "agent",
        date: now,
        text: words.echo(data.book.voices.agent, deep, context),
      },
    ]);
    setDraft("");
    setDeep(false);
  };

  const label = (t: Turn) => (t.context ? (texts[t.context] ? words.quoted(texts[t.context].title) : t.context) : null);
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex h-11 shrink-0 items-center gap-4 border-b border-(--line) px-4">
        {(["conversation", "review"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-pressed={tab === id}
            className={`-mb-px flex h-11 items-center gap-1.5 border-b-2 text-xs font-medium ${tab === id ? "border-(--accent) text-(--ink)" : "border-transparent text-(--faint) hover:text-(--ink)"}`}
          >
            {id === "conversation" ? words.conversation : words.tabReview}
            {id === "review" && pending.length ? <span className="rounded-full bg-(--accent-soft) px-1.5 text-[11px] tabular-nums text-(--accent)">{pending.length}</span> : null}
          </button>
        ))}
        <span className="ml-auto flex items-center gap-1">
          {tab === "conversation" ? (
            replay ? (
              <button className="text-xs text-(--muted) hover:text-(--ink)" onClick={() => setReplay(null)}>
                {words.showAll}
              </button>
            ) : (
              <button className="flex items-center gap-1 text-xs text-(--faint) hover:text-(--ink)" onClick={() => setReplay({ shown: 1, words: 0 })} title={words.replayTitle}>
                <Icon name="play" className="size-3" /> {words.replay}
              </button>
            )
          ) : null}
          {onClose ? (
            <button type="button" onClick={onClose} aria-label={words.closeConversation} className="ml-2 rounded p-1 text-(--muted) hover:text-(--ink)">
              <Icon name="close" />
            </button>
          ) : null}
        </span>
      </div>

      {tab === "conversation" ? (
        <div ref={list} className="scroll min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <p className="mb-5 rounded-lg border border-dashed border-(--line) px-3 py-2 text-xs leading-relaxed text-(--faint)">
            {words.replayIntro}
          </p>
          <ol className="space-y-5">
            {visible.map((t, i) =>
              t.who === "author" ? (
                <li key={t.id} className={`ml-8 ${replay && i === visible.length - 1 ? "rise" : ""}`} data-turn={t.id}>
                  <p className="mb-1 text-right text-[11px] text-(--faint)">
                    {data.book.voices.author} · {t.id.startsWith("you-") ? words.now : formatDate(t.date, words.locale)}
                  </p>
                  <div className="whitespace-pre-wrap rounded-2xl rounded-br-md bg-(--raised) px-3.5 py-2.5 leading-relaxed">{t.text}</div>
                  {label(t) ? <p className="mt-1 text-right text-[11px] text-(--faint)">{words.lookingAt(label(t) ?? "")}</p> : null}
                </li>
              ) : (
                <AgentTurn key={t.id} t={t} words={replay && i === visible.length - 1 ? replay.words : undefined} flash={flash === t.id} />
              ),
            )}
          </ol>
        </div>
      ) : (
        <ReviewQueue />
      )}

      <div className="shrink-0 border-t border-(--line) p-3">
        <p className="mb-1.5 truncate text-[11px] text-(--faint)" title={words.knowsTitle}>
          {words.underEyes} <span className="text-(--muted)">{context}</span>
        </p>
        <label htmlFor="atl-message" className="sr-only">
          {words.yourMessage}
        </label>
        <textarea
          id="atl-message"
          rows={2}
          value={draft}
          placeholder={words.writePlaceholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
          className="block w-full resize-none rounded-lg border border-(--line) bg-(--surface) px-3 py-2.5 leading-relaxed outline-none placeholder:text-(--faint) focus:border-(--accent)"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <span className="min-w-0 text-xs text-(--faint) max-sm:hidden">{words.sendHint}</span>
          <span className="ml-auto flex items-center gap-2">
            <button
              type="button"
              aria-pressed={deep}
              onClick={() => setDeep(!deep)}
              title={words.thinkTitle}
              className={`shrink-0 rounded-md border px-2 py-1 text-xs ${deep ? "border-(--accent) text-(--accent)" : "border-(--line) text-(--muted) hover:text-(--ink)"}`}
            >
              {words.think}
            </button>
            <button className={button.primary} disabled={!draft.trim()} onClick={send}>
              {words.send}
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}

/** One queue of what waits for the author: every proposal, its chapter, its reason, its state. */
function ReviewQueue() {
  const s = useAtelier();
  const { data, decisions, texts, t } = s;
  const state = t.queueState;
  return (
    <div className="scroll min-h-0 flex-1 overflow-y-auto px-4 py-4">
      <p className="mb-3 text-xs leading-relaxed text-(--faint)">{t.queueIntro}</p>
      <ol className="space-y-2">
        {data.proposals.map((p) => {
          const d = decisions[p.id] ?? "pending";
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => (d === "pending" ? s.openReview(p.chapter, p.id) : s.goToChapter(p.chapter))}
                className={`block w-full rounded-lg border px-3 py-2.5 text-left ${d === "pending" ? "border-(--line) hover:border-(--accent)" : "border-transparent bg-(--surface) opacity-70 hover:opacity-100"}`}
              >
                <span className="flex items-center gap-2 text-[11px] text-(--faint)">
                  <span className="truncate">
                    {s.num[p.chapter]}. {texts[p.chapter].title}
                  </span>
                  <span className={`ml-auto shrink-0 ${d === "pending" ? "text-(--accent)" : d === "accepted" ? "text-(--done)" : ""}`}>{state[d]}</span>
                </span>
                <span className="mt-1 block text-[13px] leading-snug">
                  <Inline text={p.rationale} />
                </span>
                <span className="font-book mt-1.5 block text-[13px] leading-snug">
                  <del className="rounded-sm bg-(--del-soft) px-0.5 text-(--del) line-through decoration-(--del)/60">{p.before.length > 90 ? `${p.before.slice(0, 90)}…` : p.before}</del>{" "}
                  <ins className="rounded-sm bg-(--add-soft) px-0.5 text-(--add) no-underline">{p.after.length > 90 ? `${p.after.slice(0, 90)}…` : p.after}</ins>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
