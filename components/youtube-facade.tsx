"use client";

import { useState } from "react";

// A click-to-load YouTube player. Until the visitor presses play this is just
// the video's thumbnail and a button, so opening a dialog does not pull in
// YouTube's player (about 1MB of script and several third-party connections).
// Pressing play swaps in the real embed, which starts playing straight away.
export function YouTubeFacade({ src, title }: { src: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const videoId = src.split("/embed/")[1]?.split(/[?&#]/)[0] ?? "";

  if (playing) {
    const url = new URL(src);
    url.searchParams.set("autoplay", "1");
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface">
        <iframe
          src={url.toString()}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"
    >
      {videoId && !thumbFailed && (
        // A plain <img>: the thumbnail comes straight from YouTube's image CDN,
        // which is not one of the optimizer's allowed hosts.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setThumbFailed(true)}
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity duration-150 group-hover:opacity-100"
        />
      )}
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-14 w-20 place-items-center rounded-2xl bg-black/70 text-white transition-colors duration-150 group-hover:bg-[#ff0000]">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
