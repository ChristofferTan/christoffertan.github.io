"use client";

import { useEffect, useRef, useState } from "react";
import Illustration from "@/components/illustrations/Illustration";

/*
 * A boxed side note inside a memory (e.g. the TA role inside "U of T life").
 * Its drawing sketches itself in the first time the box scrolls into view.
 * Without JavaScript, or with reduced motion, the drawing is simply shown.
 */
export default function HighlightBox({ highlight }) {
  const ref = useRef(null);
  const [state, setState] = useState("static"); // static → armed (lines hidden) → drawn

  useEffect(() => {
    const el = ref.current;
    if (!el || !highlight.illustration) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;
    setState("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("drawn");
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [highlight.illustration]);

  return (
    <aside
      ref={ref}
      aria-label={highlight.title}
      className="mt-6 flex max-w-[36rem] flex-col gap-4 rounded-[8px] border-[1.5px] border-ink bg-white/70 p-5 shadow-[3px_3px_0_rgba(22,24,29,0.12)] sm:flex-row sm:items-center sm:gap-5"
    >
      {highlight.illustration && (
        <div className="sketch-draw shrink-0" data-state={state}>
          <Illustration id={highlight.illustration} className="h-[90px] w-[120px] text-ink" />
        </div>
      )}
      <div>
        <p className="kicker text-garnet-dark">
          {highlight.title}
          {highlight.period && <span className="ml-2 text-ink-muted">· {highlight.period}</span>}
        </p>
        <p className="mt-1.5 text-[16px] leading-relaxed text-ink">{highlight.text}</p>
      </div>
    </aside>
  );
}
