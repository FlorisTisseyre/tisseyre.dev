"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/i18n/config";
import { applyProposal, diffLine, diffText, revertBody } from "../lib/diff";
import { chapterText } from "../lib/frontmatter";
import type { BookData, HistoryData, Proposal, Text, Turn, Version } from "../lib/types";
import { strings } from "./strings";

export type Section = "book" | "characters" | "plot" | "history";
export type Decision = "pending" | "accepted" | "refused";
export type BookView = { kind: "read" } | { kind: "review"; chapter: string; at: number };
export type RevertPreview =
  | { ok: true; chapters: { chapter: string; changes: number }[] }
  | { ok: false; reason: "added"; chapters: string[] }
  | { ok: false; reason: "conflict"; conflicts: { chapter: string; later: Version[] }[] };

/** Versions of git history.json, made readable: chapter texts from their blobs, a kind from the commit. */
function fromHistory(h: HistoryData): Version[] {
  const text = (blob: string | null): Text | null => (blob && h.blobs[blob] !== undefined ? chapterText(h.blobs[blob]) : null);
  return h.versions
    .map(
      (v): Version => ({
        id: v.sha,
        local: false,
        date: v.date,
        author: v.author,
        kind: /^(revert|annuler)\b/i.test(v.title) ? "revert" : v.dialogue.length ? "conversation" : "writing",
        title: v.title,
        body: v.body,
        dialogue: v.dialogue,
        files: v.files.map((f) => ({ chapter: f.chapter, before: text(f.before), after: text(f.after) })),
      }),
    )
    .reverse();
}

/** Number of changes a version made to each chapter (the counts the real atelier shows next to each chapter). */
export function versionCounts(v: Version): Record<string, number> {
  const out: Record<string, number> = {};
  for (const f of v.files) {
    if (!f.before || !f.after) out[f.chapter] = 0;
    else out[f.chapter] = diffLine(f.before.title, f.after.title).changes + diffText(f.before.body, f.after.body).changes;
  }
  return out;
}

/** The history of the book in its language: one chunk per language, loaded after the first paint. */
const loadHistory = (lang: Lang) => (lang === "fr" ? import("@/content/book/fr/history.json") : import("@/content/book/en/history.json"));

function useStore(data: BookData, lang: Lang) {
  const t = strings[lang];
  const initialTexts = useMemo(() => Object.fromEntries(data.chapters.map((c) => [c.id, { title: c.title, body: c.body }])) as Record<string, Text>, [data.chapters]);
  const [texts, setTexts] = useState<Record<string, Text>>(initialTexts);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [local, setLocal] = useState<Version[]>([]);
  const [revertedBy, setRevertedBy] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Version[] | null>(null);
  const [historyError, setHistoryError] = useState(false);
  const [extraTurns, setExtraTurns] = useState<Turn[]>([]);

  const [section, setSection] = useState<Section>("book");
  const [bookView, setBookView] = useState<BookView>({ kind: "read" });
  const [version, setVersion] = useState<{ id: string; chapter: string | null } | null>(null);
  const [character, setCharacter] = useState<string>(data.characters[0]?.slug ?? "");
  const [plotChapter, setPlotChapter] = useState<string>(data.chapters[0]?.id ?? "");
  const [position, setPosition] = useState<{ chapter: string; scene: string | null }>({ chapter: data.chapters[0]?.id ?? "", scene: null });
  const [jump, setJump] = useState<{ chapter: string; scene?: number; paragraph?: number; seq: number } | null>(null);
  /** A turn of the dialogue to show (opens the conversation panel on it). */
  const [focusTurn, setFocusTurn] = useState<{ id: string; seq: number } | null>(null);
  const showTurn = useCallback((id: string) => setFocusTurn({ id, seq: Date.now() }), []);

  // The git history is a separate chunk, loaded right after the first paint.
  useEffect(() => {
    let alive = true;
    loadHistory(data.lang)
      .then((m) => alive && setHistory(fromHistory(m.default as unknown as HistoryData)))
      .catch(() => alive && setHistoryError(true));
    return () => {
      alive = false;
    };
  }, [data.lang]);

  const versions = useMemo(() => [...local, ...(history ?? [])], [local, history]);
  const counts = useMemo(() => new Map(versions.map((v) => [v.id, versionCounts(v)])), [versions]);
  const pending = useMemo(() => data.proposals.filter((p) => (decisions[p.id] ?? "pending") === "pending"), [data.proposals, decisions]);
  const titles = useMemo(() => Object.fromEntries(Object.entries(texts).map(([id, t]) => [id, t.title])), [texts]);
  const num = useMemo(() => Object.fromEntries(data.chapters.map((c) => [c.id, c.num])), [data.chapters]);

  /** The author's request that led to a proposal: its message becomes the version's title, as in the real atelier. */
  const requestOf = useCallback(
    (p: Proposal) => {
      const at = data.dialogue.findIndex((t) => t.id === p.turn);
      for (let i = at - 1; i >= 0; i--) if (data.dialogue[i].who === "author") return data.dialogue[i].text;
      return p.rationale;
    },
    [data.dialogue],
  );

  const decide = useCallback(
    (ids: string[], decision: "accept" | "refuse", edited?: string) => {
      const chosen = data.proposals.filter((p) => ids.includes(p.id));
      if (decision === "refuse") {
        setDecisions((d) => ({ ...d, ...Object.fromEntries(chosen.map((p) => [p.id, "refused" as const])) }));
        return;
      }
      const next = { ...texts };
      const files = new Map<string, { before: Text; after: Text }>();
      const done: string[] = [];
      for (const p of chosen) {
        const cur = next[p.chapter];
        const body = applyProposal(cur.body, p.before, edited ?? p.after);
        if (body === null) continue;
        const after = { ...cur, body };
        files.set(p.chapter, { before: files.get(p.chapter)?.before ?? cur, after });
        next[p.chapter] = after;
        done.push(p.id);
      }
      if (!done.length) return;
      setTexts(next);
      setDecisions((d) => ({ ...d, ...Object.fromEntries(done.map((id) => [id, "accepted" as const])) }));
      const first = chosen[0];
      const v: Version = {
        id: `local-${Date.now()}`,
        local: true,
        date: new Date().toISOString(),
        author: t.you,
        kind: "conversation",
        title: requestOf(first),
        body: `${t.acceptedVersion(done.length, data.book.voices.agent, Boolean(edited))}${chosen
          .filter((p) => done.includes(p.id))
          .map((p) => p.rationale)
          .join(" · ")}`,
        dialogue: first.turn ? [first.turn] : [],
        files: [...files].map(([chapter, f]) => ({ chapter, ...f })),
      };
      setLocal((l) => [v, ...l]);
    },
    [data.proposals, data.book.voices.agent, texts, requestOf, t],
  );

  const previewRevert = useCallback(
    (id: string): RevertPreview => {
      const v = versions.find((x) => x.id === id);
      if (!v) return { ok: false, reason: "conflict", conflicts: [] };
      const added = v.files.filter((f) => !f.before || !f.after).map((f) => f.chapter);
      if (added.length) return { ok: false, reason: "added", chapters: added };
      const later = versions.slice(0, versions.indexOf(v)).filter((x) => !revertedBy[x.id] && x.kind !== "revert");
      const conflicts: { chapter: string; later: Version[] }[] = [];
      const c = counts.get(id) ?? {};
      for (const f of v.files) {
        const cur = texts[f.chapter];
        if (!cur || revertBody(cur.body, f.before!.body, f.after!.body) === null)
          conflicts.push({ chapter: f.chapter, later: later.filter((x) => x.files.some((g) => g.chapter === f.chapter)) });
      }
      if (conflicts.length) return { ok: false, reason: "conflict", conflicts };
      return { ok: true, chapters: v.files.map((f) => ({ chapter: f.chapter, changes: c[f.chapter] ?? 0 })) };
    },
    [versions, counts, texts, revertedBy],
  );

  const revert = useCallback(
    (id: string): boolean => {
      const v = versions.find((x) => x.id === id);
      if (!v || previewRevert(id).ok === false) return false;
      const next = { ...texts };
      const files: Version["files"] = [];
      for (const f of v.files) {
        const cur = next[f.chapter];
        const body = revertBody(cur.body, f.before!.body, f.after!.body)!;
        const after = { title: cur.title === f.after!.title ? f.before!.title : cur.title, body };
        files.push({ chapter: f.chapter, before: cur, after });
        next[f.chapter] = after;
      }
      const r: Version = {
        id: `local-${Date.now()}`,
        local: true,
        date: new Date().toISOString(),
        author: t.you,
        kind: "revert",
        title: t.revertTitle(v.title.replace(/\.$/, "")),
        body: "",
        dialogue: [],
        files,
        reverts: v.id,
      };
      setTexts(next);
      setLocal((l) => [r, ...l]);
      setRevertedBy((m) => ({ ...m, [v.id]: r.id }));
      // Undoing an accepted proposal puts it back to review, as the agent would propose it again.
      if (v.local && v.kind === "conversation") {
        const back = data.proposals.filter((p) => decisions[p.id] === "accepted" && v.files.some((f) => f.chapter === p.chapter && f.after!.body.includes(p.after)));
        if (back.length) setDecisions((d) => ({ ...d, ...Object.fromEntries(back.map((p) => [p.id, "pending" as const])) }));
      }
      return true;
    },
    [versions, previewRevert, texts, data.proposals, decisions, t],
  );

  const reset = useCallback(() => {
    setTexts(initialTexts);
    setDecisions({});
    setLocal([]);
    setRevertedBy({});
    setExtraTurns([]);
    setBookView({ kind: "read" });
    setVersion(null);
  }, [initialTexts]);

  const goToChapter = useCallback((chapter: string, opts: { scene?: number; paragraph?: number } = {}) => {
    setSection("book");
    setBookView({ kind: "read" });
    setJump({ chapter, ...opts, seq: Date.now() });
  }, []);
  const openReview = useCallback(
    (chapter?: string, proposal?: string) => {
      const list = data.proposals.filter((p) => (decisions[p.id] ?? "pending") === "pending");
      const target = chapter ?? (proposal ? list.find((p) => p.id === proposal)?.chapter : undefined) ?? list[0]?.chapter;
      if (!target) return;
      const mine = list.filter((p) => p.chapter === target).sort((a, b) => texts[target].body.indexOf(a.before) - texts[target].body.indexOf(b.before));
      setSection("book");
      setBookView({ kind: "review", chapter: target, at: Math.max(0, proposal ? mine.findIndex((p) => p.id === proposal) : 0) });
    },
    [data.proposals, decisions, texts],
  );
  const openVersion = useCallback((id: string, chapter: string | null = null) => {
    setSection("history");
    setVersion({ id, chapter });
  }, []);

  return {
    data,
    lang,
    t,
    texts,
    decisions,
    pending,
    versions,
    counts,
    historyLoaded: history !== null,
    historyError,
    revertedBy,
    titles,
    num,
    extraTurns,
    setExtraTurns,
    section,
    setSection,
    bookView,
    setBookView,
    version,
    setVersion,
    character,
    setCharacter,
    plotChapter,
    setPlotChapter,
    position,
    setPosition,
    jump,
    focusTurn,
    showTurn,
    decide,
    previewRevert,
    revert,
    reset,
    goToChapter,
    openReview,
    openVersion,
  };
}

export type Store = ReturnType<typeof useStore>;
const Ctx = createContext<Store | null>(null);

/** `lang`: the page's language, for the studio's own words; the book is in `data.lang`. */
export function StoreProvider({ data, lang, children }: { data: BookData; lang: Lang; children: React.ReactNode }) {
  const store = useStore(data, lang);
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useAtelier(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useAtelier outside StoreProvider");
  return s;
}

/** "1. First contact" */
export const chapterName = (num: number, title: string) => `${num}. ${title}`;
