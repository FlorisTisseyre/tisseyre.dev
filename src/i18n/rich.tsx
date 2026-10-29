import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { localize, type Lang } from "./config";

type RichOptions = {
  /** Values of the {slot}s, e.g. a <Receipt>. */
  slots?: Record<string, ReactNode>;
  /** Language of the page: internal links are localized ("/work" → "/fr/work"). */
  lang?: Lang;
  /** Class of the <em> (e.g. "text-ink-2"). */
  em?: string;
};

/**
 * The little markup UI strings may carry, so a translation keeps its emphasis, links and inline pieces:
 *   *words*        → <em>
 *   [label](href)  → a link; an internal path goes through next/link, in the page's language
 *   {slot}         → options.slots[slot]
 */
export function rich(text: string, { slots = {}, lang = "en", em }: RichOptions = {}): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)|\{(\w+)\}/g;
  let at = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > at) parts.push(text.slice(at, m.index));
    const key = parts.length;
    if (m[1] !== undefined) {
      parts.push(
        <em key={key} className={em}>
          {m[1]}
        </em>,
      );
    } else if (m[2] !== undefined) {
      const href = m[3];
      parts.push(
        href.startsWith("/") ? (
          <Link key={key} href={localize(lang, href)} className="link">
            {m[2]}
          </Link>
        ) : (
          <a key={key} href={href} className="link">
            {m[2]}
          </a>
        ),
      );
    } else parts.push(<Fragment key={key}>{slots[m[4]] ?? m[0]}</Fragment>);
    at = re.lastIndex;
  }
  if (at < text.length) parts.push(text.slice(at));
  return parts.length === 1 ? parts[0] : <>{parts}</>;
}
