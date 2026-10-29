/* Ported from tanpi (src/components/ui/RichText.tsx), read-only copy for the showroom demo. */
import rendered from "@/app/demos/tanpi/_data/katex.json";
import { Fragment, type ReactNode } from "react";
import { parseBlocks, parseInline } from "@/app/demos/tanpi/_tanpi/lib/exercises/richtext";

const strongClass = "rounded-sm bg-[#ffd166]/70 px-1 font-extrabold";

/**
 * Formule LaTeX en HTML, à la française : la virgule décimale devient {,} (sans espace après) et les
 * grands nombres sont groupés par trois (100 000), que la formule les écrive avec ou sans espace.
 */
export function frenchTex(tex: string): string {
  return tex
    .replace(/(?<![\d,])\d{1,3}(?: \d{3})+(?!\d)/g, (n) => n.replace(/ /g, ""))
    .replace(/(?<![\d,])\d{5,}/g, (n) => n.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,"))
    .replace(/(\d),(?=\d)/g, "$1{,}");
}

/*
 * Demo: no KaTeX at runtime. Every formula of the demo's data is rendered once, offline, by tanpi's own
 * KaTeX and `frenchTex` (`_data/katex.json`, built by the demo's `katex-build` script).
 */
const KATEX = rendered as Record<string, string>;

function Math({ tex }: { tex: string }) {
  const html = KATEX[frenchTex(tex)];
  if (html === undefined) return <span className="font-mono">{tex}</span>;
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Rend une ligne avec le gras **…** et les formules $…$. Utilisable dans un span. */
export function Inline({ text, renderText }: { text: string; renderText?: (s: string, key: number) => ReactNode }) {
  return (
    <>
      {parseInline(text).map((seg, i) => {
        const content = seg.math ? <Math tex={seg.text} /> : !seg.bold && renderText ? renderText(seg.text, i) : seg.text;
        return seg.bold ? (
          <strong key={i} className={strongClass}>
            {content}
          </strong>
        ) : (
          <Fragment key={i}>{content}</Fragment>
        );
      })}
    </>
  );
}

/** Rend un texte multi-lignes : paragraphes et listes à puces. `as` fixe la balise des paragraphes. */
export function RichText({ text, className = "", renderText }: { text: string; className?: string; renderText?: (s: string, key: number) => ReactNode }) {
  const blocks = parseBlocks(text);
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {blocks.map((b, i) =>
        b.type === "ul" ? (
          <ul key={i} className="flex list-disc flex-col gap-1 pl-5">
            {b.items.map((item, j) => (
              <li key={j}>
                <Inline text={item} renderText={renderText} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Inline text={b.text} renderText={renderText} />
          </p>
        ),
      )}
    </div>
  );
}
