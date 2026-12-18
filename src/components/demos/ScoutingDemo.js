"use client";

import { useId, useState } from "react";

// A fictional sentence and simplified, illustrative categories (not the study's coding scheme).
const PHRASES = [
  {
    id: "skating",
    text: "An explosive skater",
    category: "Physical tools",
    color: "#2F55F4",
    wash: "#E7ECFF",
    note: "How the player moves: speed, strength, acceleration.",
  },
  {
    id: "composure",
    text: "who stays calm under pressure",
    category: "Mental traits",
    color: "#8A0F31",
    wash: "#F6E2E8",
    note: "What the player is like under stress. More about character than skill.",
  },
  {
    id: "anticipation",
    text: "and anticipates passing lanes.",
    category: "Hockey sense",
    color: "#2F6B4F",
    wash: "#E6F1EA",
    note: "Seeing the play before it happens.",
  },
];

export default function ScoutingDemo() {
  const [selected, setSelected] = useState(null);
  const ids = useId();
  const active = PHRASES.find((p) => p.id === selected);

  return (
    <section aria-labelledby={`${ids}-t`} className="overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-white">
      <div className="px-4 py-5 sm:px-6">
        <h3 id={`${ids}-t`} className="kicker">
          Fictional scouting note
        </h3>
        <p className="mt-3 font-display text-[22px] leading-[1.55] text-ink sm:text-[24px]">
          {PHRASES.map((p) => {
            const on = selected === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => setSelected(on ? null : p.id)}
                className="mr-1.5 inline rounded-md px-1 text-left transition-colors duration-200 hover:bg-paper"
                style={{
                  backgroundColor: on ? p.wash : undefined,
                  textDecorationLine: "underline",
                  textDecorationColor: on ? p.color : "rgb(22 24 29 / 0.25)",
                  textDecorationThickness: on ? "3px" : "1.5px",
                  textDecorationStyle: on ? "solid" : "dotted",
                  textUnderlineOffset: "6px",
                }}
              >
                {p.text}
              </button>
            );
          })}
        </p>
        <div className="mt-4 min-h-[76px]" aria-live="polite">
          {active ? (
            <div className="rise flex items-start gap-3">
              <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium" style={{ backgroundColor: active.wash, color: active.color }}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: active.color }} aria-hidden="true" />
                {active.category}
              </span>
              <p className="text-[15px] leading-relaxed text-ink-soft">{active.note}</p>
            </div>
          ) : (
            <p className="text-[15px] text-ink-muted">Tap a phrase.</p>
          )}
        </div>
      </div>
      <p className="border-t border-line bg-paper/40 px-4 py-2.5 text-[13px] text-ink-muted sm:px-6">
        A made-up sentence with simplified labels, not the ones from the study.
      </p>
    </section>
  );
}
