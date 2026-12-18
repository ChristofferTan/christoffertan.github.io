/**
 * The illustrative kitchen estimate for the Gordian story. Not client data.
 *
 * The puzzle has to be solvable from what's on the page: the estimate pays to plumb in a
 * dishwasher but never buys one. That "this line needs a partner" pattern is the kind of clue
 * the real model learns from many estimates. Every other choice gets its own explanation.
 */
export const KITCHEN = Object.freeze({
  contract: 4000,
  expectedCost: 3000,
  included: [
    { id: "range", label: "Range" },
    { id: "range-hood", label: "Range hood" },
    { id: "fridge", label: "Fridge" },
    { id: "microwave", label: "Microwave" },
    { id: "sink", label: "Sink and faucet" },
    { id: "dishwasher-hookup", label: "Dishwasher hookup (water and drain)" },
  ],
  candidates: [
    {
      id: "range-hood",
      label: "Range hood",
      feedback: "That one’s already on the estimate. Look for a line that needs something else to go with it.",
    },
    {
      id: "backsplash",
      label: "Backsplash tile",
      feedback: "Could be, but nothing on this estimate points to it. One line here needs a partner that isn’t there.",
    },
    {
      id: "dishwasher",
      label: "Dishwasher",
      feedback: "That’s it. The estimate pays to hook up a dishwasher but never buys one.",
    },
    {
      id: "cabinet-hardware",
      label: "Cabinet hardware",
      feedback: "Maybe, but there’s no hint of it on this estimate. Look at what each line would need to actually work.",
    },
  ],
  missing: { id: "dishwasher", label: "Dishwasher", cost: 1500 },
});

export function profit(contract, cost) {
  return contract - cost;
}

export function scenario(k = KITCHEN) {
  const before = profit(k.contract, k.expectedCost);
  const costAfter = k.expectedCost + k.missing.cost;
  const after = profit(k.contract, costAfter);
  return { before, costAfter, after, swing: before - after };
}

/** What a guess means: { correct, feedback }. Unknown ids are not correct. */
export function checkGuess(id, k = KITCHEN) {
  const c = k.candidates.find((x) => x.id === id);
  if (!c) return { correct: false, feedback: "" };
  return { correct: c.id === k.missing.id, feedback: c.feedback };
}

export function formatMoney(n) {
  const sign = n < 0 ? "−" : "";
  return `${sign}$${Math.abs(n).toLocaleString("en-US")}`;
}
