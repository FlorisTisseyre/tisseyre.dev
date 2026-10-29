import { Frame, fig } from "../Frame";
import s from "./Passages.module.css";

type Kind = "adopted" | "changed" | "removed" | "pending";
type Item = { date: string; kind: Kind; title: string; note: string } | { gap: string };

const KINDS: Kind[] = ["adopted", "changed", "removed", "pending"];

/** The fate of each sign, drawn in the ink: full, half, crossed, dashed. */
function Mark({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 16 16" className={s.mark} aria-hidden="true">
      {kind === "adopted" && <circle cx="8" cy="8" r="6.5" className={s.fill} />}
      {kind === "changed" && (
        <>
          <circle cx="8" cy="8" r="6.5" className={s.ring} />
          <path d="M8 1.5a6.5 6.5 0 0 0 0 13z" className={s.fill} />
        </>
      )}
      {kind === "removed" && (
        <>
          <circle cx="8" cy="8" r="6.5" className={s.ring} />
          <path d="M5 5l6 6M5 11l6-6" className={s.ring} />
        </>
      )}
      {kind === "pending" && <circle cx="8" cy="8" r="6.5" className={`${s.ring} ${s.dashed}`} />}
    </svg>
  );
}

/** Eleven passes through the chain, June to October, each with its date and its fate. */
export function Passages({
  title,
  legend,
  items,
  caption,
}: {
  title: string;
  legend: Record<Kind, string>;
  items: Item[];
  caption?: string;
}) {
  return (
    <Frame caption={caption}>
      <p className={s.title}>{title}</p>
      <ul className={s.legend}>
        {KINDS.map((k) => (
          <li key={k}>
            <Mark kind={k} />
            {legend[k]}
          </li>
        ))}
      </ul>
      <ol className={s.items}>
        {items.map((item, i) =>
          "gap" in item ? (
            <li key={i} className={s.gap}>
              {item.gap}
            </li>
          ) : (
            <li key={i} className={s.item}>
              <span className={`${fig.mono} ${s.date}`}>{item.date}</span>
              <span className={s.dot}>
                <Mark kind={item.kind} />
                <span className="sr-only">{legend[item.kind]}</span>
              </span>
              <span className={s.text}>
                <span className={s.name}>{item.title}</span>
                <span className={s.note}>{item.note}</span>
              </span>
            </li>
          ),
        )}
      </ol>
    </Frame>
  );
}
