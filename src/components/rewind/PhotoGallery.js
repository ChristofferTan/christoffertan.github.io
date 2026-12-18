"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export const OPEN_EVENT = "rewind:open-photo";

/**
 * Thumbnails that open an accessible viewer. Escape closes; focus returns to what opened it.
 * Photo 1 is the memory's cover (CoverPhoto, beside the text), so the thumbnails start at photo 2.
 * Any number of photos: the first few show as prints, the rest behind a "+N" tile. All are in the viewer.
 */
export default function PhotoGallery({ photos, title, memoryId }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const [index, setIndex] = useState(0);

  const open = (i, el) => {
    openerRef.current = el;
    setIndex(i);
    dialogRef.current?.showModal();
  };

  // The cover lives elsewhere in the page and asks this gallery to open its viewer.
  useEffect(() => {
    const onOpen = (e) => {
      if (e.detail?.memoryId === memoryId) open(0, e.detail.el);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [memoryId]);

  if (!photos?.length) return null;
  const photo = photos[index];
  const MAX = 5;
  const rest = photos.slice(1).map((p, k) => ({ p, i: k + 1 }));
  const shown = rest.length > MAX + 1 ? rest.slice(0, MAX) : rest;
  const extra = rest.length - shown.length;
  const more = shown.length + 1; // index of the first photo behind the "+N" tile
  const step = (d) => setIndex((i) => (i + d + photos.length) % photos.length);

  return (
    <>
      {shown.length > 0 && (
      <ul className="mt-4 flex flex-wrap gap-3">
        {shown.map(({ p, i }) => (
          <li key={p.src} className={i % 2 ? "rotate-[1.2deg]" : "-rotate-[1deg]"}>
            <button type="button" onClick={(e) => open(i, e.currentTarget)} className="block bg-white p-1.5 pb-5 shadow-[0_2px_10px_-4px_rgb(22_24_29/0.25)]">
              <Image src={p.thumb || p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" sizes="200px" className="h-28 w-auto object-cover sm:h-36" />
              <span className="sr-only">Open photo {i + 1} of {photos.length}</span>
            </button>
          </li>
        ))}
        {extra > 0 && (
          <li className="rotate-[1.2deg]">
            {/* the next photo, dimmed, as a "+N more" tile that opens the viewer there */}
            <button type="button" onClick={(e) => open(more, e.currentTarget)} className="relative block bg-white p-1.5 pb-5 shadow-[0_2px_10px_-4px_rgb(22_24_29/0.25)]">
              <Image src={photos[more].thumb || photos[more].src} alt="" width={photos[more].width} height={photos[more].height} loading="lazy" sizes="200px" className="h-28 w-auto object-cover opacity-30 sm:h-36" />
              <span className="absolute inset-x-1.5 bottom-5 top-1.5 flex items-center justify-center font-display text-[28px] text-ink" aria-hidden="true">
                +{extra}
              </span>
              <span className="sr-only">See {extra} more photos</span>
            </button>
          </li>
        )}
      </ul>
      )}
      <dialog
        ref={dialogRef}
        aria-label={`Photos: ${title}`}
        onClose={() => openerRef.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        className="max-h-[92dvh] w-[min(92vw,1000px)] max-w-none rounded-2xl bg-ivory p-0"
      >
        <figure className="flex flex-col">
          <div className="flex items-center justify-between px-3 py-2">
            <p className="font-mono text-[13px] text-ink-muted">
              {index + 1} / {photos.length}
            </p>
            <button type="button" autoFocus onClick={() => dialogRef.current?.close()} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-paper">
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="92vw" className="max-h-[72dvh] w-full bg-paper object-contain" />
          <figcaption className="flex items-center justify-between gap-3 px-3 py-3 text-[15px] text-ink-soft">
            <span>{photo.caption || photo.alt}</span>
            {photos.length > 1 && (
              <span className="flex gap-1">
                <button type="button" onClick={() => step(-1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-paper">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button type="button" onClick={() => step(1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-paper">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Next photo</span>
                </button>
              </span>
            )}
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
