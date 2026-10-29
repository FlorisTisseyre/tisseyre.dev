"use client";

import { useState } from "react";

/** A play chip on a demo poster; the video loads only once asked for, in the poster's frame. */
type FilmLabels = { watch: string; aria: string; close: string; closeLabel: string };

export function Film({ src, poster, labels }: { src: string; poster: string; length: string; labels: FilmLabels }) {
  const [playing, setPlaying] = useState(false);
  if (!playing) {
    return (
      <button type="button" className="film-play" onClick={() => setPlaying(true)}>
        <span className="disc" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 10 10">
            <path d="M2 1l7 4-7 4z" fill="currentColor" />
          </svg>
        </span>
        {labels.watch}
      </button>
    );
  }
  return (
    <div className="film-frame">
      <video
        src={src}
        poster={poster}
        controls
        autoPlay
        playsInline
        preload="none"
        aria-label={labels.aria}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        className="film-play !top-3 !right-3 !bottom-auto !left-auto !px-3"
        onClick={() => setPlaying(false)}
        aria-label={labels.closeLabel}
      >
        {labels.close}
      </button>
    </div>
  );
}
