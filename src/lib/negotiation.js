/**
 * A simplified, deterministic seller for the Scout demo. Illustrative only:
 * this is not the hackathon agent or any model, just fixed rules.
 *
 * The visitor is the buyer; the bot sells a standing desk listed at $350.
 *   - A bid of $250 or more is accepted on the spot.
 *   - A bid under $200 is refused ("can't go that low"), and still uses a round.
 *   - A bid from $200 to $249 gets a counteroffer in rounds 1 and 2, and is accepted in round 3.
 *   - After 3 rounds without a deal, the seller walks away.
 * So $200 is the best price, and only a patient buyer gets it.
 */
export const DESK = Object.freeze({
  item: "Standing desk",
  asking: 350,
  acceptAt: 250, // bids at or above this are accepted immediately
  floor: 200, // the seller never goes below this
  maxRounds: 3,
  counters: [240, 220], // the seller's price after rounds 1 and 2, if it has to counter
});

const roundTo5 = (n) => Math.round(n / 5) * 5;
const money = (n) => `$${n}`;

export function initialState(cfg = DESK) {
  return {
    cfg,
    status: "open", // open | deal | walked (buyer left) | seller-walked
    round: 0,
    price: cfg.asking, // the seller's current price
    lastBid: null,
    dealPrice: null,
    log: [{ from: "seller", text: `Hi! The ${cfg.item.toLowerCase()} is ${money(cfg.asking)}. Make me an offer.` }],
    error: null,
  };
}

/** Parse a visitor-entered bid. Returns { ok, value } or { ok: false, error }. */
export function parsePrice(input, state) {
  const cleaned = String(input ?? "").replace(/[$,\s]/g, "");
  if (cleaned === "") return { ok: false, error: "Enter a price in dollars." };
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return { ok: false, error: "Use a number, like 220." };
  const value = Math.round(Number(cleaned));
  if (value < 1) return { ok: false, error: "The price has to be at least $1." };
  // Offering the seller's price or more is just accepting, for the same money or more.
  if (value >= state.price)
    return { ok: false, error: `The seller is only asking ${money(state.price)}. Press Accept to take it.` };
  return { ok: true, value };
}

/** The visitor makes an offer. */
export function bid(state, input) {
  if (state.status !== "open") return state;
  const parsed = parsePrice(input, state);
  if (!parsed.ok) return { ...state, error: parsed.error };
  const b = parsed.value;
  const { acceptAt, floor, maxRounds, counters } = state.cfg;
  const round = state.round + 1;
  const lastRound = round >= maxRounds;
  const log = [...state.log, { from: "buyer", text: `Would you take ${money(b)}?` }];
  const base = { ...state, round, lastBid: b, error: null, log };
  const deal = (text) => ({ ...base, status: "deal", dealPrice: b, price: b, log: [...log, { from: "seller", text }] });

  if (b >= acceptAt) return deal(`${money(b)} works. Deal!`);

  if (b < floor) {
    if (lastRound) {
      return { ...base, status: "seller-walked", log: [...log, { from: "seller", text: "That’s still too low. I’ll wait for another buyer. Thanks anyway!" }] };
    }
    return { ...base, log: [...log, { from: "seller", text: `Sorry, I can’t go that low. I’m at ${money(state.price)}.` }] };
  }

  // $200–$249
  if (lastRound) return deal(`OK, ${money(b)}. It’s yours.`);
  // Counter: the scheduled price, but always a little above the bid and never above the last price.
  const next = Math.min(state.price, Math.max(counters[round - 1] ?? floor, roundTo5(b) + 5));
  const text = round === maxRounds - 1 ? `I can do ${money(next)}. Last chance to make me an offer.` : `How about ${money(next)}?`;
  return { ...base, price: next, log: [...log, { from: "seller", text }] };
}

/** The visitor takes the seller's current price. */
export function accept(state) {
  if (state.status !== "open") return state;
  return {
    ...state,
    status: "deal",
    dealPrice: state.price,
    error: null,
    log: [...state.log, { from: "buyer", text: `OK, ${money(state.price)} it is.` }, { from: "seller", text: "Great, deal!" }],
  };
}

/** The visitor ends the negotiation. */
export function walkAway(state) {
  if (state.status !== "open") return state;
  return { ...state, status: "walked", error: null, log: [...state.log, { from: "buyer", text: "I’ll pass, thanks." }, { from: "seller", text: "No problem. Good luck!" }] };
}
