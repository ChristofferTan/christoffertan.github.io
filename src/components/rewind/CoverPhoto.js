"use client";

import { OPEN_EVENT } from "./PhotoGallery";

/** A memory's first photo, shown as a print beside the text. Opens the memory's photo viewer. */
export default function CoverPhoto({ memoryId, photo, count, tilt }) {
  return (
    <button
      type="button"
      onClick={(e) => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { memoryId, el: e.currentTarget } }))}
      className={`mx-auto block w-[220px] bg-white p-2.5 pb-8 shadow-[0_6px_20px_-12px_rgb(22_24_29/0.45)] transition-transform duration-200 hover:-translate-y-0.5 md:mx-0 ${tilt}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.thumb || photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        // follow the photo's own shape, within limits: very tall or very wide shots are trimmed a little
        style={{ aspectRatio: Math.min(1.6, Math.max(0.8, photo.width / photo.height)) }}
        className="w-full object-cover"
      />
      <span className="sr-only">
        Open photo 1 of {count}
      </span>
    </button>
  );
}
