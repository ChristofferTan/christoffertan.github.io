"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";
import { memories, memoryHref } from "@/content/index.js";

/** Opens a random published memory. Without JavaScript it links to the newest one. */
export default function ShufflePick({ className = "" }) {
  const router = useRouter();
  const newest = [...memories].sort((a, b) => b.year - a.year)[0];
  return (
    <Link
      href={memoryHref(newest)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        const m = memories[Math.floor(Math.random() * memories.length)];
        router.push(memoryHref(m));
      }}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border-[1.5px] border-ink bg-white px-4 text-[15px] text-ink transition-colors duration-150 hover:border-garnet hover:text-garnet-dark ${className}`}
    >
      <Shuffle className="h-4 w-4" aria-hidden="true" /> Pick a memory
    </Link>
  );
}
