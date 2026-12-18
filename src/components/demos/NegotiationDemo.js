"use client";

import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { DESK, initialState, bid, accept, walkAway } from "@/lib/negotiation.js";
import Illustration from "@/components/illustrations/Illustration";

const OUTCOME = {
  deal: (s) =>
    s.dealPrice <= DESK.floor
      ? `You got it for $${s.dealPrice}, the lowest it would go. Nicely done.`
      : s.dealPrice < DESK.acceptAt
        ? `You got it for $${s.dealPrice}. Good haggling.`
        : `You got it for $${s.dealPrice}. You could have pushed lower.`,
  walked: () => "You walked away. The desk is still for sale.",
  "seller-walked": () => "The seller walked away. No desk this time.",
};

export default function NegotiationDemo() {
  const [state, setState] = useState(() => initialState());
  const [price, setPrice] = useState("");
  const inputRef = useRef(null);
  const ids = useId();
  const open = state.status === "open";
  const wantFocus = useRef(false);
  useEffect(() => {
    if (open && wantFocus.current) {
      wantFocus.current = false;
      inputRef.current?.focus();
    }
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    const next = bid(state, price);
    setState(next);
    if (!next.error) setPrice("");
    inputRef.current?.focus();
  };
  const replay = () => {
    setState(initialState());
    setPrice("");
    wantFocus.current = true;
  };

  return (
    <section aria-labelledby={`${ids}-t`} className="overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-white">
      <div className="flex items-center gap-4 border-b border-line bg-paper/60 px-4 py-3">
        <Illustration id="standing-desk" decorative className="hidden h-12 w-16 text-ink sm:block" />
        <div className="min-w-0 flex-1">
          <h3 id={`${ids}-t`} className="text-[16px] font-medium text-ink">
            {DESK.item}
          </h3>
          <p className="text-sm text-ink-muted">You’re the buyer</p>
        </div>
        <dl className="grid shrink-0 grid-cols-2 gap-x-4 text-right">
          <dt className="kicker">Asking</dt>
          <dt className="kicker">Seller’s price</dt>
          <dd className="font-mono text-[18px] text-ink">${DESK.asking}</dd>
          <dd className="font-mono text-[18px] text-cobalt-dark">
            ${state.price}
          </dd>
        </dl>
      </div>

      <ol className="max-h-[260px] space-y-2 overflow-y-auto px-4 py-4" aria-live="polite" aria-relevant="additions" aria-label="Negotiation so far">
        {state.log.map((m, i) => (
          <li key={i} className={`rise flex ${m.from === "buyer" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] rounded-[8px] px-3.5 py-2 text-[15px] leading-snug ${
                m.from === "buyer" ? "rounded-br-md bg-ink text-ivory" : "rounded-bl-md bg-cobalt-wash text-ink"
              }`}
            >
              <span className="sr-only">{m.from === "buyer" ? "You: " : "Seller: "}</span>
              {m.text}
            </p>
          </li>
        ))}
      </ol>

      <div className="border-t border-line px-4 py-4">
        {open ? (
          <>
            <form onSubmit={submit} className="flex flex-wrap items-end gap-2" noValidate>
              <div className="min-w-[150px] flex-1">
                <label htmlFor={`${ids}-p`} className="mb-1 block text-sm font-medium text-ink">
                  Your offer
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-ink-muted">$</span>
                  <input
                    ref={inputRef}
                    id={`${ids}-p`}
                    inputMode="numeric"
                    autoComplete="off"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    aria-invalid={state.error ? true : undefined}
                    aria-describedby={`${ids}-hint ${state.error ? `${ids}-err` : ""}`}
                    placeholder={String(state.round === 0 ? 220 : DESK.floor)}
                    className="h-11 w-full rounded-xl border border-line-strong bg-ivory pl-7 pr-3 font-mono text-[16px] text-ink placeholder:text-ink-muted/60 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/25"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary" disabled={!price.trim()}>
                Offer
              </button>
              <button type="button" className="btn-quiet" onClick={() => setState(accept(state))}>
                Accept ${state.price}
              </button>
              <button type="button" className="btn-quiet" onClick={() => setState(walkAway(state))}>
                Walk away
              </button>
            </form>
            <p id={`${ids}-hint`} className="mt-2 text-[13px] text-ink-muted">
              Round {Math.min(state.round + 1, DESK.maxRounds)} of {DESK.maxRounds}
              {state.round === DESK.maxRounds - 1 ? " · Last round" : ""}
            </p>
            {state.error && (
              <p id={`${ids}-err`} role="alert" className="mt-1 text-[14px] text-garnet-dark">
                {state.error}
              </p>
            )}
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[16px] font-medium text-ink" role="status">
              {OUTCOME[state.status](state)}
            </p>
            <button type="button" className="btn-quiet" onClick={replay}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Replay
            </button>
          </div>
        )}
      </div>
      <p className="border-t border-line bg-paper/40 px-4 py-2.5 text-[13px] text-ink-muted">
        A simple stand-in I wrote for this page, not the real agent.
      </p>
    </section>
  );
}
