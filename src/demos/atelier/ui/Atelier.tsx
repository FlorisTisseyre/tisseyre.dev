"use client";
import type { Lang } from "@/i18n/config";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import type { BookData } from "../lib/types";
import { CharacterList, CharacterSheet } from "./Characters";
import { Badge, Icon } from "./common";
import { Conversation } from "./Conversation";
import { VersionDetail, VersionList, useCurrentVersion } from "./History";
import { PlotView } from "./Plot";
import { Reader } from "./Reader";
import { Review } from "./Review";
import { Sommaire } from "./Sommaire";
import { StoreProvider, useAtelier, type Section } from "./store";
import { Tour, useTour } from "./Tour";

const SECTIONS: { id: Section; label: string }[] = [
  { id: "book", label: "Book" },
  { id: "characters", label: "Characters" },
  { id: "plot", label: "Plot" },
  { id: "history", label: "History" },
];
const ASIDE: Partial<Record<Section, string>> = { book: "Contents", characters: "Characters", history: "Versions" };

function useStored<T extends string>(key: string, initial: T, valid: (v: string) => v is T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const v = localStorage.getItem(key);
      if (v && valid(v)) setValue(v); // eslint-disable-line react-hooks/set-state-in-effect -- browser preference, read after the server render
    } catch {
      /* storage unavailable: default */
    }
  }, [key, valid]);
  const set = (v: T) => {
    setValue(v);
    try {
      localStorage.setItem(key, v);
    } catch {
      /* the choice holds for this page only */
    }
  };
  return [value, set];
}
const isTheme = (v: string): v is "dark" | "light" => v === "dark" || v === "light";

/** The right panel, resizable by its left edge like the real one (width kept in this browser). */
function Dock({ children, hidden }: { children: React.ReactNode; hidden: boolean }) {
  const [width, setWidth] = useState(372);
  const drag = useRef<{ x: number; w: number } | null>(null);
  const clamp = (w: number) => Math.min(Math.max(300, Math.round(w)), Math.max(300, Math.min(620, window.innerWidth * 0.45)));
  return (
    <aside aria-label="Conversation" data-tour="conversation" className={`relative shrink-0 flex-col border-l border-(--line) ${hidden ? "hidden" : "hidden xl:flex"}`} style={{ width }}>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Width of the conversation panel"
        aria-valuenow={width}
        tabIndex={0}
        title="Drag to resize · double-click: original width"
        className="absolute inset-y-0 -left-1 z-20 w-2 cursor-col-resize touch-none outline-none hover:bg-(--accent)/30 focus-visible:bg-(--accent)/40"
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, w: width };
        }}
        onPointerMove={(e) => drag.current && setWidth(clamp(drag.current.w + drag.current.x - e.clientX))}
        onPointerUp={() => (drag.current = null)}
        onDoubleClick={() => setWidth(372)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setWidth(clamp(width + 24));
          if (e.key === "ArrowRight") setWidth(clamp(width - 24));
        }}
      />
      {children}
    </aside>
  );
}

function Drawer({ side, open, onClose, label, children }: { side: "left" | "right"; open: boolean; onClose: () => void; label: string; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-40" role="dialog" aria-label={label}>
      <button type="button" aria-label="Close" className="absolute inset-0 bg-black/45" onClick={onClose} />
      <div className={`rise absolute inset-y-0 flex flex-col bg-(--bg) shadow-2xl ${side === "left" ? "left-0 w-[min(320px,88vw)] border-r" : "right-0 w-[min(420px,100vw)] border-l"} border-(--line)`}>
        {children}
      </div>
    </div>
  );
}

function Shell() {
  const s = useAtelier();
  const { data, section, setSection, bookView, position, texts, pending } = s;
  const [theme, setTheme] = useStored("atl-theme", "dark", isTheme);
  const [query, setQuery] = useState("");
  const [left, setLeft] = useState(false);
  const [chat, setChat] = useState<boolean | null>(null);
  const tour = useTour();
  const version = useCurrentVersion();
  const touched = s.versions.some((v) => v.local) || Object.keys(s.decisions).length > 0 || s.extraTurns.length > 0;

  // The address follows the section (#characters, #plot, #history), and the section follows the address on load.
  useEffect(() => {
    const h = location.hash.slice(1);
    if (h === "characters" || h === "plot" || h === "history") setSection(h);
    else if (h === "review") s.openReview();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on load
  }, []);
  useEffect(() => {
    const want = section === "book" ? (bookView.kind === "review" ? "#review" : "") : `#${section}`;
    if (location.hash !== want) history.replaceState(null, "", `${location.pathname}${location.search}${want}`);
  }, [section, bookView.kind]);
  // A dialogue turn asked for: open the conversation on it.
  useEffect(() => {
    if (s.focusTurn) setChat(true); // eslint-disable-line react-hooks/set-state-in-effect -- follows an explicit request
  }, [s.focusTurn]);

  // Going somewhere from a drawer (a version, a review, a chapter) closes the drawer, so the destination shows.
  const where = `${section}|${bookView.kind === "review" ? bookView.chapter : bookView.kind}|${s.version?.id ?? ""}|${s.jump?.seq ?? ""}`;
  const [seenWhere, setSeenWhere] = useState(where);
  if (where !== seenWhere) {
    setSeenWhere(where);
    if (chat === true) setChat(null);
    if (left) setLeft(false);
  }
  const docked = chat !== false;
  const crumb =
    section === "book"
      ? bookView.kind === "review"
        ? `Review · ${s.num[bookView.chapter]}. ${texts[bookView.chapter].title}`
        : `${s.num[position.chapter] ?? ""}. ${texts[position.chapter]?.title ?? ""}${position.scene ? ` · ${position.scene}` : ""}`
      : section === "history"
        ? (version?.title ?? "History")
        : section === "characters"
          ? (data.characters.find((c) => c.slug === s.character)?.name ?? "")
          : `${s.num[s.plotChapter]}. ${texts[s.plotChapter]?.title ?? ""}`;
  const aside =
    section === "book" ? (
      <Sommaire query={query} setQuery={setQuery} onPick={() => setLeft(false)} />
    ) : section === "characters" ? (
      <CharacterList onPick={() => setLeft(false)} />
    ) : section === "history" ? (
      <VersionList onPick={() => setLeft(false)} />
    ) : null;
  const conversation = <Conversation />;

  return (
    <div className="atl relative flex flex-col overflow-hidden" data-theme={theme}>
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-(--line) px-4 max-md:gap-2 max-md:px-2.5">
        <button type="button" onClick={() => s.goToChapter(position.chapter)} className="shrink-0 font-semibold tracking-tight max-sm:hidden" title={data.book.title}>
          Atelier
        </button>
        <nav className="flex min-w-0 gap-0.5 overflow-x-auto max-md:text-[13px]" aria-label="Sections">
          {SECTIONS.map((l) => (
            <button
              key={l.id}
              type="button"
              data-tour={l.id === "history" ? "history-tab" : undefined}
              onClick={() => (l.id === "book" ? s.goToChapter(position.chapter) : setSection(l.id))}
              aria-current={l.id === section ? "page" : undefined}
              className={`shrink-0 rounded-md px-2.5 py-1 max-md:px-2 ${l.id === section ? "bg-(--raised) text-(--ink)" : "text-(--muted) hover:text-(--ink)"}`}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <span className="text-(--faint) max-lg:hidden">/</span>
        <span className="min-w-0 truncate font-medium max-lg:hidden" title={crumb}>
          {crumb}
        </span>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          {data.book.placeholder ? (
            <span className="max-xl:hidden">
              <Badge tone="warn" title="The real book is being written: these pages hold its place">
                Placeholder book
              </Badge>
            </span>
          ) : null}
          {touched ? (
            <button type="button" onClick={s.reset} className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-(--muted) hover:bg-(--surface) hover:text-(--ink)" title="Put the book back as it was published">
              <Icon name="reset" /> <span className="max-md:hidden">Reset</span>
            </button>
          ) : null}
          <button type="button" onClick={tour.start} className="rounded-md p-1.5 max-sm:hidden text-(--muted) hover:bg-(--surface) hover:text-(--ink)" aria-label="Show the intro again" title="Show the intro again">
            <Icon name="help" />
          </button>
          <button
            type="button"
            data-tour="chat-button"
            onClick={() => setChat(window.matchMedia("(min-width: 1280px)").matches ? !docked : true)}
            aria-pressed={docked}
            className="flex items-center gap-1.5 rounded-md p-1.5 text-(--muted) hover:bg-(--surface) hover:text-(--ink)"
            title="Conversation"
            aria-label="Conversation"
          >
            <Icon name={"chat"} className="xl:hidden" />
            <Icon name="panel" className="max-xl:hidden" />
            {pending.length ? <span className="rounded-full bg-(--accent-soft) px-1.5 text-[11px] font-medium tabular-nums text-(--accent) xl:hidden">{pending.length}</span> : null}
          </button>
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-md p-1.5 text-(--muted) hover:bg-(--surface) hover:text-(--ink)"
            aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
          >
            <Icon name={theme === "dark" ? "moon" : "sun"} />
          </button>
        </div>
      </header>

      {aside ? (
        <div className="flex h-10 shrink-0 items-center gap-2 border-b border-(--line) px-3 text-[13px] lg:hidden">
          <button type="button" onClick={() => setLeft(true)} className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-(--muted) hover:text-(--ink)" data-tour="contents-button">
            <Icon name="menu" /> {ASIDE[section]}
          </button>
          <span className="min-w-0 truncate text-(--faint)">{crumb}</span>
        </div>
      ) : null}

      <div className="flex min-h-0 flex-1">
        {aside ? <aside className="scroll w-72 shrink-0 overflow-y-auto border-r border-(--line) p-4 max-lg:hidden">{aside}</aside> : null}
        <main className="relative min-w-0 flex-1">
          <Reader active={section === "book" && bookView.kind === "read"} query={query} />
          {section === "book" && bookView.kind === "review" ? (
            <div className="scroll h-full overflow-y-auto">
              <Review chapter={bookView.chapter} at={bookView.at} />
            </div>
          ) : null}
          {section === "characters" ? (
            <div className="scroll h-full overflow-y-auto">
              <CharacterSheet />
            </div>
          ) : null}
          {section === "plot" ? (
            <div className="scroll h-full overflow-y-auto">
              <PlotView />
            </div>
          ) : null}
          {section === "history" ? (
            <div className="scroll h-full overflow-y-auto" key={version?.id}>
              <VersionDetail />
            </div>
          ) : null}
        </main>
        <Dock hidden={!docked}>{conversation}</Dock>
      </div>

      <Drawer side="left" open={left} onClose={() => setLeft(false)} label={ASIDE[section] ?? "List"}>
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-(--line) px-4 text-xs font-medium text-(--faint)">
          {ASIDE[section]}
          <button type="button" onClick={() => setLeft(false)} aria-label="Close" className="text-(--muted) hover:text-(--ink)">
            <Icon name="close" />
          </button>
        </div>
        <div className="scroll min-h-0 flex-1 overflow-y-auto p-4">{aside}</div>
      </Drawer>
      <div className="xl:hidden">
        <Drawer side="right" open={chat === true} onClose={() => setChat(null)} label="Conversation">
          <Conversation onClose={() => setChat(null)} />
        </Drawer>
      </div>

      {tour.step !== null ? (
        <Tour
          step={tour.step}
          setStep={tour.setStep}
          close={tour.close}
          onReview={() => {
            setChat(null);
            s.openReview();
          }}
        />
      ) : null}
    </div>
  );
}

/** `lang`: the page's language, for the studio's own UI and book when they exist in French (English for now). */
export function Atelier({ data }: { data: BookData; lang?: Lang }) {
  return (
    <StoreProvider data={data}>
      <Shell />
    </StoreProvider>
  );
}
