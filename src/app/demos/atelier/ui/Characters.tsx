"use client";

import { useMemo, useState } from "react";
import { plain } from "../lib/markdown";
import { plural } from "../lib/format";
import type { Character } from "../lib/types";
import { Icon, Portrait } from "./common";
import { useAtelier } from "./store";

/** Mentions of a character in each chapter, counted from the text itself (no AI), like the real atelier's presence. */
export function usePresence(): Map<string, number[]> {
  const { data, texts } = useAtelier();
  return useMemo(() => {
    const plainTexts = data.chapters.map((c) => plain(`${texts[c.id].title}\n${texts[c.id].body}`));
    return new Map(
      data.characters.map((ch) => {
        const names = [ch.name, ...(ch.aliases ?? [])].filter(Boolean).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
        const re = new RegExp(`(?<![\\p{L}])(${names.join("|")})(?![\\p{L}])`, "giu");
        return [ch.slug, plainTexts.map((t) => (t.match(re) ?? []).length)];
      }),
    );
  }, [data.chapters, data.characters, texts]);
}

function MiniBars({ counts }: { counts: number[] }) {
  const max = Math.max(1, ...counts);
  return (
    <span className="mt-1.5 flex h-3 items-end gap-[3px]" aria-hidden>
      {counts.map((n, i) => (
        <span key={i} className={`w-[5px] rounded-[1px] ${n ? "bg-(--accent)" : "bg-(--line)"}`} style={{ height: `${n ? 30 + (70 * n) / max : 18}%` }} />
      ))}
    </span>
  );
}

export function CharacterList({ onPick }: { onPick?: () => void }) {
  const { data, character, setCharacter } = useAtelier();
  const presence = usePresence();
  const [q, setQ] = useState("");
  const list = data.characters.filter((c) => !q.trim() || `${c.name} ${c.role} ${(c.aliases ?? []).join(" ")}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 rounded-md border border-(--line) bg-(--surface) px-2.5 py-1.5 text-[13px] focus-within:border-(--accent)">
        <Icon name="search" className="text-(--faint)" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a character" aria-label="Find a character" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-(--faint)" />
      </label>
      <ol className="space-y-0.5">
        {list.map((c) => {
          const on = c.slug === character;
          return (
            <li key={c.slug}>
              <button
                type="button"
                onClick={() => {
                  setCharacter(c.slug);
                  onPick?.();
                }}
                aria-current={on ? "true" : undefined}
                className={`flex w-full items-start gap-3 rounded-lg px-2 py-2 text-left ${on ? "bg-(--accent-soft)" : "hover:bg-(--surface)"}`}
              >
                <Portrait name={c.name} src={c.portrait} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-[13px] font-medium ${on ? "text-(--ink)" : ""}`}>{c.name}</span>
                  <span className="block truncate text-xs text-(--muted)">{c.role}</span>
                  <MiniBars counts={presence.get(c.slug) ?? []} />
                </span>
              </button>
            </li>
          );
        })}
        {!list.length ? <li className="px-2 py-3 text-xs text-(--faint)">No one by that name.</li> : null}
      </ol>
    </div>
  );
}

/** A character's sheet: portrait, role, links, how they change, their arc chapter by chapter, and their presence. */
export function CharacterSheet() {
  const s = useAtelier();
  const presence = usePresence();
  const c: Character | undefined = s.data.characters.find((x) => x.slug === s.character) ?? s.data.characters[0];
  if (!c) return <p className="px-8 py-24 text-center text-(--muted)">No characters yet.</p>;
  const counts = presence.get(c.slug) ?? [];
  const max = Math.max(1, ...counts);
  const inChapters = counts.filter(Boolean).length;
  const total = counts.reduce((a, b) => a + b, 0);
  const byId = new Map(s.data.characters.map((x) => [x.slug, x]));
  return (
    <article className="mx-auto max-w-3xl px-8 py-8 max-sm:px-4" data-testid="character">
      <header className="flex gap-7 max-sm:gap-4">
        <Portrait name={c.name} src={c.portrait} size="lg" />
        <div className="min-w-0 flex-1 pt-1">
          <h1 className="font-book text-3xl leading-tight tracking-tight max-sm:text-2xl">{c.name}</h1>
          <p className="mt-2 leading-relaxed text-(--muted)">{c.role}</p>
          {c.links?.length ? (
            <ul className="mt-5 space-y-1 text-[13px]">
              {c.links.map((l) => (
                <li key={l.slug}>
                  <button type="button" onClick={() => s.setCharacter(l.slug)} className="font-medium hover:text-(--accent)">
                    {byId.get(l.slug)?.name ?? l.slug}
                  </button>
                  <span className="text-(--faint)"> · </span>
                  <span className="text-(--muted)">{l.text}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {c.evolution ? <p className="mt-5 whitespace-pre-line border-l-2 border-(--accent)/50 pl-3 leading-relaxed">{c.evolution}</p> : null}
        </div>
      </header>

      {c.summary ? <p className="mt-8 rounded-[10px] border border-(--line) bg-(--surface) px-[18px] py-3.5 text-[13.5px] leading-relaxed text-(--muted)">{c.summary}</p> : null}

      {c.traits || c.arc?.length ? (
        <section className="mt-9" aria-label="Character">
          <h2 className="mb-1.5 text-xs font-medium text-(--faint)">Character</h2>
          {c.traits ? <p className="whitespace-pre-line leading-relaxed">{c.traits}</p> : null}
          {c.arc?.length ? (
            <div role="group" aria-label="Through the story" className="mt-5">
              <h3 className="mb-3 text-xs font-medium text-(--faint)">Through the story</h3>
              <ol className="relative ml-1 space-y-3 border-l border-(--accent)/30 pl-5">
                {c.arc.map((a, i) => (
                  <li key={i} className="relative leading-relaxed">
                    <span aria-hidden className="absolute -left-[25px] top-[7px] size-2 rounded-full border-2 border-(--bg) bg-(--accent)" />
                    <span className="flex items-baseline">
                      <button type="button" onClick={() => s.goToChapter(a.chapter)} className="mr-1.5 shrink-0 rounded bg-(--raised) px-1.5 text-[11px] tabular-nums text-(--muted) hover:text-(--ink)">
                        ch. {s.num[a.chapter]}
                      </button>
                      <span>{a.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="mt-9">
        <h2 className="mb-2 flex items-baseline justify-between gap-3 text-xs font-medium text-(--faint)">
          <span>Presence</span>
          <span className="font-normal">
            named {plural(total, "time")} in {plural(inChapters, "chapter")} · counted from the text, no AI
          </span>
        </h2>
        <div className="flex gap-1.5" role="group" aria-label="Presence by chapter">
          {s.data.chapters.map((ch, i) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => s.goToChapter(ch.id)}
              title={`${ch.num}. ${s.titles[ch.id]} — ${plural(counts[i] ?? 0, "mention")}`}
              className="group flex min-w-0 flex-1 flex-col items-stretch"
            >
              <span className="flex h-20 items-end border-b border-(--line) px-[14%]">
                <span className={`block w-full rounded-t-[3px] ${counts[i] ? "bg-(--accent) group-hover:opacity-80" : "bg-(--line)"}`} style={{ height: `${counts[i] ? 12 + (88 * counts[i]) / max : 4}%` }} />
              </span>
              <span className="mt-1 truncate text-center text-[10px] tabular-nums text-(--muted) group-hover:text-(--ink)">
                {ch.num} · {counts[i] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </section>
    </article>
  );
}
