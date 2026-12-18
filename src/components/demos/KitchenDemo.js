"use client";

import { useId, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { KITCHEN, scenario, checkGuess, formatMoney } from "@/lib/kitchen.js";
import Illustration from "@/components/illustrations/Illustration";

/*
 * A small puzzle: one thing the estimate needs isn't on it. Each guess gets its own answer,
 * wrong guesses can be retried, and "Show me" gives the answer away.
 */
export default function KitchenDemo() {
  const [tried, setTried] = useState([]); // wrong guesses, in order
  const [last, setLast] = useState(null); // id of the most recent guess
  const [revealed, setRevealed] = useState(false);
  const ids = useId();
  const s = scenario();
  const cost = revealed ? s.costAfter : KITCHEN.expectedCost;
  const margin = revealed ? s.after : s.before;
  const solved = revealed && last === KITCHEN.missing.id;

  const guess = (id) => {
    setLast(id);
    if (checkGuess(id).correct) setRevealed(true);
    else setTried((t) => (t.includes(id) ? t : [...t, id]));
  };
  const showMe = () => {
    setLast(null);
    setRevealed(true);
  };
  const reset = () => {
    setTried([]);
    setLast(null);
    setRevealed(false);
  };

  const lastFeedback = last ? checkGuess(last).feedback : "";

  return (
    <section aria-labelledby={`${ids}-t`} className="overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-white">
      <div className="grid gap-0 sm:grid-cols-[1fr_200px]">
        <div className="px-4 py-4">
          <h3 id={`${ids}-t`} className="kicker">
            Kitchen job · estimate
          </h3>
          <table className="mt-3 w-full text-[15px]">
            <caption className="sr-only">Illustrative kitchen estimate</caption>
            <tbody className="divide-y divide-line">
              <tr>
                <th scope="row" className="py-2 text-left font-normal text-ink-soft">
                  Fixed-price contract
                </th>
                <td className="py-2 text-right font-mono text-ink">{formatMoney(KITCHEN.contract)}</td>
              </tr>
              {KITCHEN.included.map((i) => {
                const clue = revealed && i.id === "dishwasher-hookup";
                return (
                  <tr key={i.id}>
                    <th scope="row" className="py-1.5 text-left font-normal text-ink">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                        <span className={clue ? "underline decoration-garnet decoration-2 underline-offset-4" : ""}>{i.label}</span>
                        <span className="sr-only">(included)</span>
                      </span>
                    </th>
                    <td className="py-1.5 text-right text-[13px] text-ink-muted">included</td>
                  </tr>
                );
              })}
              {revealed && (
                <tr className="rise bg-garnet-wash/60">
                  <th scope="row" className="py-2 pl-1 text-left font-medium text-garnet-dark">
                    + {KITCHEN.missing.label} (missing)
                  </th>
                  <td className="py-2 pr-1 text-right font-mono text-garnet-dark">+{formatMoney(KITCHEN.missing.cost)}</td>
                </tr>
              )}
              <tr>
                <th scope="row" className="py-2 text-left font-normal text-ink-soft">
                  Expected cost
                </th>
                <td className="py-2 text-right font-mono text-ink">{formatMoney(cost)}</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 text-left font-medium text-ink">
                  Expected profit
                </th>
                <td className={`py-2 text-right font-mono text-[17px] font-medium transition-colors duration-200 ${margin < 0 ? "text-garnet-dark" : "text-ink"}`}>
                  {formatMoney(margin)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="hidden items-center justify-center border-l border-line bg-paper/50 sm:flex">
          {revealed ? (
            <Illustration id="dishwasher" decorative tone="garnet" className="rise h-28 w-36 text-ink" />
          ) : (
            <span className="font-display text-[72px] leading-none text-ink/25" aria-hidden="true">?</span>
          )}
        </div>
      </div>

      <div className="border-t border-line px-4 py-4">
        <p id={`${ids}-q`} className="text-[15px] font-medium text-ink">
          What’s missing?
        </p>
        <ul className="mt-2 flex flex-wrap gap-2" aria-labelledby={`${ids}-q`}>
          {KITCHEN.candidates.map((c) => {
            const wrong = tried.includes(c.id);
            const right = revealed && c.id === KITCHEN.missing.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  className={`chip ${right ? "border-garnet bg-garnet-wash text-garnet-dark" : ""} ${wrong ? "cursor-default text-ink-muted line-through decoration-ink-muted/60" : ""} ${revealed && !right ? "cursor-default opacity-60" : ""}`}
                  onClick={() => !(revealed || wrong) && guess(c.id)}
                  aria-disabled={revealed || wrong ? true : undefined}
                  aria-describedby={last === c.id ? `${ids}-fb` : undefined}
                >
                  {wrong && <X className="h-3.5 w-3.5" aria-hidden="true" />}
                  {right && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  {c.label}
                  {wrong && <span className="sr-only"> (not it)</span>}
                </button>
              </li>
            );
          })}
        </ul>

        <div id={`${ids}-fb`} className="mt-3 text-[15px] leading-relaxed text-ink" role="status" aria-live="polite">
          {!revealed && lastFeedback && <p className="rise">{lastFeedback}</p>}
          {revealed && (
            <p className="rise">
              {solved ? lastFeedback : "It’s the dishwasher. The estimate pays to hook one up but never buys it."} Adding{" "}
              {formatMoney(KITCHEN.missing.cost)} turns {formatMoney(s.before)} of expected profit into a {formatMoney(-s.after)} loss.
            </p>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {!revealed ? (
            <button type="button" className="btn-quiet" onClick={showMe}>
              Show me
            </button>
          ) : (
            <button type="button" className="btn-quiet" onClick={reset}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          )}
        </div>
      </div>
      <p className="border-t border-line bg-paper/40 px-4 py-2.5 text-[13px] text-ink-muted">
        A made-up example. No client data.
      </p>
    </section>
  );
}
