import type React from "react";
import type { Piece } from "../lib/diff";
import { imageOf, inline, sceneOf, splitParas, type Fragment } from "../lib/markdown";
import type { BookMeta } from "../lib/types";
import { useAtelier } from "./store";

function Fragments({ fragments }: { fragments: Fragment[] }) {
  const { t } = useAtelier();
  return (
    <>
      {fragments.map((f, i) => {
        let node: React.ReactNode = f.text;
        if (f.code) node = <code>{node}</code>;
        if (f.em) node = <em>{node}</em>;
        if (f.strong) node = <strong>{node}</strong>;
        if (f.kind === "del")
          return (
            <del key={i} data-change={f.change} aria-label={`${t.before} ${f.text}`}>
              {node}
            </del>
          );
        if (f.kind === "add")
          return (
            <ins key={i} data-change={f.change}>
              {node}
            </ins>
          );
        return <span key={i}>{node}</span>;
      })}
    </>
  );
}

/** Text with `**bold**`, `*italic*` and `` `code` `` (dialogue, summaries). */
export function Inline({ text }: { text: string }) {
  return <Fragments fragments={inline([{ kind: "same", text }])} />;
}

/** Highlights the search query inside an unchanged paragraph. */
function withMarks(fragments: Fragment[], query: string): React.ReactNode {
  if (!query) return <Fragments fragments={fragments} />;
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return fragments.map((f, i) => {
    const parts = f.text.split(re);
    const node = parts.map((p, j) => (j % 2 ? <mark key={j}>{p}</mark> : p));
    let out: React.ReactNode = node;
    if (f.code) out = <code>{out}</code>;
    if (f.em) out = <em>{out}</em>;
    if (f.strong) out = <strong>{out}</strong>;
    return <span key={i}>{out}</span>;
  });
}

/**
 * A chapter as a page of the book. `pieces` is the chapter body, unchanged (reading) or with numbered changes (history,
 * proposals). Paragraphs carry `data-p` (their rank) and scene markers `data-scene`, for the contents and the search.
 */
export function ChapterSheet({
  id,
  period,
  title,
  pieces,
  query = "",
  children,
  footer,
}: {
  id?: string;
  period?: string;
  title: React.ReactNode;
  pieces: Piece[];
  query?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const paras = splitParas(pieces);
  const firstText = paras.findIndex((p) => p.kind === "p" || p.kind === "dialog");
  const sceneRank = paras.map((_, i) => paras.slice(0, i).filter((p) => p.kind === "scene").length);
  return (
    <article id={id} className="sheet book scroll-mt-4" data-chapter={id}>
      {children}
      {period ? <p className="period">{period}</p> : null}
      <h2>{title}</h2>
      {paras.map((p, i) => {
        const key = i;
        const after = p.after.trim() ? p.after : p.before;
        if (p.kind === "comment") return null;
        if (p.kind === "scene") {
          const s = sceneOf(after);
          const n = sceneRank[i];
          return (
            <span key={key} className="scene-mark" data-scene={n} data-p={i}>
              <span className="scene-label" aria-hidden title={[s?.title, s?.date, s?.place].filter(Boolean).join(" · ")}>
                {s?.title}
              </span>
            </span>
          );
        }
        if (p.kind === "sep")
          return (
            <p key={key} className="sep" aria-hidden data-p={i}>
              * * *
            </p>
          );
        if (p.kind === "image") {
          const img = imageOf(after);
          return img ? (
            <figure key={key} data-p={i}>
              {/* eslint-disable-next-line @next/next/no-img-element -- illustration of the book, from /public */}
              <img src={img.src} alt={img.alt} loading="lazy" />
              {img.alt ? <figcaption>{img.alt}</figcaption> : null}
            </figure>
          ) : null;
        }
        if (p.kind === "heading")
          return (
            <h3 key={key} data-p={i}>
              <Fragments fragments={inline(p.pieces, { strip: /#{1,4}\s+/ })} />
            </h3>
          );
        if (p.kind === "quote")
          return (
            <blockquote key={key} data-p={i}>
              <Fragments fragments={inline(p.pieces, { strip: /> ?/ })} />
            </blockquote>
          );
        const frags = inline(p.pieces.map((x) => ({ ...x, text: x.text.replace(/\n/g, " ") })));
        const cls = [p.kind === "dialog" ? "dialog" : "", i === firstText ? "first" : ""].filter(Boolean).join(" ");
        return (
          <p key={key} className={cls || undefined} data-p={i}>
            {p.changed ? <Fragments fragments={frags} /> : withMarks(frags, query)}
          </p>
        );
      })}
      {footer}
    </article>
  );
}

export function FrontPage({ book, label }: { book: BookMeta; label: string }) {
  return (
    <section className="sheet book front" aria-label={label} id="front">
      <h1>{book.title}</h1>
      {book.subtitle ? <p className="sub">{book.subtitle}</p> : null}
      <p className="by">{book.author}</p>
      {book.epigraph ? (
        <div className="epigraph">
          <Inline text={book.epigraph.text} />
          {book.epigraph.source ? <cite>— {book.epigraph.source}</cite> : null}
        </div>
      ) : null}
    </section>
  );
}
