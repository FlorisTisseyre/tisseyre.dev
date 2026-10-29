import type { ReactNode } from "react";
import s from "./figure.module.css";

/**
 * The frame of an article's figure: a paper panel and its caption. The figures of src/components/figures/ take
 * their words as props, written in the MDX of each language, so the translator translates them with the text.
 */
export function Frame({ caption, children, className }: { caption?: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`not-prose ${s.figure}`}>
      <div className={`${s.body} ${className ?? ""}`}>{children}</div>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}

export { s as fig };
