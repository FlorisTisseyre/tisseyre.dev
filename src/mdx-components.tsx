import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  /** Render a video (mp4) instead of an image. */
  video?: boolean;
  poster?: string;
};

/** Image or video with a caption. Files live in public/ (e.g. /work/jarvis/brain.png). */
function Figure({ src, alt, caption, video, poster }: FigureProps) {
  return (
    <figure>
      {video ? (
        <video src={src} poster={poster} controls playsInline preload="metadata" aria-label={alt} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Lead(props: ComponentPropsWithoutRef<"p">) {
  return <p className="lead" {...props} />;
}

// Available in every MDX file without import: <Figure>, <Lead>. <Receipt> and localized links come with the page's
// language, from mdxComponentsIn(lang) (src/components/EntryPage.tsx).
const components: MDXComponents = {
  Figure,
  Lead,
};

export function useMDXComponents(other: MDXComponents): MDXComponents {
  return { ...components, ...other };
}
