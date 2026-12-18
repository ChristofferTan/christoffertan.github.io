"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** ← / → move between years when focus isn't in a form field or dialog. */
export default function YearKeys({ prev, next }) {
  const router = useRouter();
  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const t = e.target;
      if (t.closest?.("input, textarea, select, [contenteditable], dialog")) return;
      if (e.key === "ArrowLeft" && prev) router.push(`/rewind/${prev}/`);
      if (e.key === "ArrowRight" && next) router.push(`/rewind/${next}/`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);
  return null;
}
