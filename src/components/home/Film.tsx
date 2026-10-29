"use client";

import { useState } from "react";

/** A play chip on a demo poster; the video loads only once asked for, in the poster's frame. */
export function Film({ src, poster, length, name }: { src: string; poster: string; length: string; name: string }) {
  const [playing, setPlaying] = useState(false);
  if (!playing) {
    return (
      <button type="button" className="film-play" onClick={() => setPlaying(true)}>
        <span className="disc" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 10 10">
            <path d="M2 1l7 4-7 4z" fill="currentColor" />
          </svg>
        </span>
        Watch the film · {length}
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
        aria-label={`${name}, a ${length} film of the real interface on fictional data`}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        className="film-play !top-3 !right-3 !bottom-auto !left-auto !px-3"
        onClick={() => setPlaying(false)}
        aria-label="Close the film"
      >
        Close
      </button>
    </div>
  );
}
