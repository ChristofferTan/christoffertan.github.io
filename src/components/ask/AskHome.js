"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { useSession } from "./SessionProvider";
import Composer from "./Composer";
import Turn from "./Turn";
import { profile, suggestions, getTopic } from "@/content/index.js";
import { exploreLinks } from "@/components/site/nav";
import Flag from "@/components/site/Flag";
import Squiggle from "@/components/site/Squiggle";
import Songket from "@/components/site/Songket";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function Portrait() {
  return (
    <figure className="relative mx-auto w-[150px] sm:w-[220px]">
      {/* the stamp, posted from Palembang */}
      <div className="stamp-shadow relative rotate-[3deg]">
        <div className="stamp">
          <Image
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            width={profile.portrait.width}
            height={profile.portrait.height}
            priority
            sizes="(min-width: 640px) 220px, 150px"
            className="block aspect-[4/5] w-full object-cover"
          />
          <Songket className="block" height={8} />
        </div>
      </div>
      {/* hand-drawn note */}
      <svg viewBox="0 0 120 60" className="pointer-events-none absolute -left-[74px] top-[44%] hidden w-[110px] sm:block" aria-hidden="true">
        <path d="M6 14 C 30 6, 70 10, 104 40" fill="none" stroke="#2F55F4" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M96 40 l9 1 l-3 -9" fill="none" stroke="#2F55F4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <figcaption className="pointer-events-none absolute -left-[118px] top-[calc(44%-26px)] hidden -rotate-[4deg] font-mono text-[12px] text-cobalt-dark sm:block">
        that’s me
      </figcaption>
    </figure>
  );
}

function Hero({ onAsk, onSuggest }) {
  return (
    <div className="mx-auto w-full max-w-[1080px] px-5 pb-16 pt-8 sm:px-8 sm:pt-16">
      <div className="grid items-start gap-8 md:grid-cols-[1fr_260px] md:gap-14">
        <div className="order-2 md:order-1">
          <p className="kicker flex flex-wrap items-center gap-x-2 text-ink-muted">
            <span className="inline-flex items-center gap-1.5"><Flag country="id" />Indonesia</span>
            {/* each arrow stays with the country after it, so a phone-width wrap never strands an arrow */}
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><span aria-hidden="true" className="mr-0.5 text-garnet">→</span><Flag country="ca" />Canada</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><span aria-hidden="true" className="mr-0.5 text-garnet">→</span><Flag country="us" />United States</span>
          </p>
          <h1 className="mt-4 font-display text-[46px] leading-[0.98] text-ink sm:text-[76px]">
            Hey, I’m <span className="relative whitespace-nowrap text-cobalt">Christoffer.<Squiggle className="absolute -bottom-2 left-0 h-[12px] w-full" color="#A3123A" width={3} /></span>
          </h1>
          <p className="mt-7 max-w-[36rem] text-[22px] font-medium leading-[1.35] tracking-[-0.01em] text-ink sm:text-[26px]">
            I build things, explore places, and ask too many questions.
          </p>
        </div>
        <div className="order-1 md:order-2 md:pt-6">
          <Portrait />
        </div>
      </div>

      <div className="mt-10 max-w-[760px] rounded-[10px] border-[1.5px] border-ink bg-white p-5 shadow-[5px_5px_0_#16181D] sm:mt-14 sm:p-7">
        <Composer
          onSubmit={onAsk}
          showLabel
          label="Ask me something"
          placeholder="Ask about my work, projects, or life outside the laptop…"
          hint="Press Enter to send, Shift and Enter for a new line."
        />
        <p className="mt-4 text-[14px] text-ink-muted">Search stories I’ve written, or pick a question below.</p>

        <h2 className="sr-only">Suggested questions</h2>
        <ol className="mt-5 grid gap-x-6 sm:grid-cols-2">
          {suggestions.map((id, i) => (
            <li key={id} className="border-t border-dashed border-line-strong">
              <button
                type="button"
                onClick={() => onSuggest(id)}
                className="group flex min-h-[52px] w-full items-center gap-3 py-2 text-left text-[16px] text-ink transition-colors duration-150 hover:text-cobalt-dark"
              >
                <span className="w-6 shrink-0 font-mono text-[12px] text-garnet">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{getTopic(id).question}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cobalt" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>

      <nav aria-label="Browse without typing" className="mt-10">
        <h2 className="kicker mb-2">Or flip to</h2>
        <ul className="flex flex-wrap gap-2">
          {exploreLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="chip">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={profile.github} className="chip">
              GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} className="chip">
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/** For each turn, the answers shown so far (up to and including it), so its chips skip what's been read. */
function seenByTurn(turns) {
  const seen = new Set();
  return turns.map((turn) => {
    const r = turn.result;
    if (r.type === "topic") seen.add(r.facet ? `${r.id}#${r.facet}` : r.id);
    return { turn, seen: new Set(seen) };
  });
}

export default function AskHome() {
  const session = useSession();
  const { turns, ask, askRef, startOver, scrollRef } = session;
  const composerRef = useRef(null);
  const pending = useRef(null); // { id, focus: boolean }
  const announcer = useRef(null);

  // Restore scroll when coming back (Back button or link), or jump to the newest turn after "continue".
  useIsoLayoutEffect(() => {
    if (!turns.length) return;
    const saved = scrollRef.current;
    if (saved === -1) {
      const last = document.getElementById(`turn-${turns[turns.length - 1].id}`);
      last?.scrollIntoView({ block: "start" });
    } else if (saved > 0) {
      window.scrollTo(0, saved);
    }
    const save = () => {
      scrollRef.current = window.scrollY;
    };
    return save;
    // only on mount/unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // After a new turn renders: scroll it into view and (for clicks) move focus to its heading.
  useEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    const el = document.getElementById(`turn-${p.id}`);
    if (!el) return;
    el.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    if (p.focus) document.getElementById(`turn-${p.id}-h`)?.focus({ preventScroll: true });
    if (announcer.current) announcer.current.textContent = "New answer below.";
  }, [turns]);

  const onAsk = (text) => {
    const t = ask(text);
    if (t) pending.current = { id: t.id, focus: false };
  };
  const onRef = (ref) => {
    const t = askRef(ref);
    if (t) pending.current = { id: t.id, focus: true };
  };

  if (!turns.length) {
    return (
      <>
        <Hero onAsk={onAsk} onSuggest={onRef} />
        <p ref={announcer} className="sr-only" aria-live="polite" />
      </>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-column flex-col px-5">
      <div className="pb-2 pt-6">
        <h1 className="font-display text-[24px] text-ink">
          Ask <span className="text-cobalt">Christoffer</span>
        </h1>
      </div>
      <p className="mb-2 text-[13px] text-ink-muted">I wrote these answers myself. Nothing you type leaves this page.</p>

      <div className="space-y-12 pb-10 pt-4">
        {seenByTurn(turns).map(({ turn, seen }) => (
          <Turn key={turn.id} turn={turn} seen={seen} onAsk={onRef} />
        ))}
      </div>
      <p ref={announcer} className="sr-only" aria-live="polite" />

      <div className="no-print sticky bottom-0 z-10 -mx-5 mt-auto px-5 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-4">
        {/* "Start over" lives in the pinned bar so it's always in reach, however long the conversation gets */}
        <div className="flex items-stretch gap-2.5">
          <button
            type="button"
            onClick={startOver}
            className="flex w-[64px] shrink-0 flex-col items-center justify-center gap-1 rounded-[10px] border-[1.5px] border-ink bg-white text-[11px] font-medium leading-tight text-ink shadow-[4px_4px_0_#16181D] transition-colors duration-200 hover:bg-cobalt-wash hover:text-cobalt-dark sm:w-[76px] sm:text-[12px]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start over
          </button>
          <div className="min-w-0 flex-1 rounded-[10px] border-[1.5px] border-ink bg-white px-4 py-3 shadow-[4px_4px_0_#16181D]">
            <Composer ref={composerRef} onSubmit={onAsk} size="small" label="Ask a follow-up" placeholder="Ask a follow-up…" hint="Press Enter to send, Shift and Enter for a new line." />
          </div>
        </div>
      </div>
    </div>
  );
}
