import { test } from "node:test";
import assert from "node:assert/strict";
import { DESK, initialState, bid, accept, walkAway, parsePrice } from "../src/lib/negotiation.js";
import { KITCHEN, scenario, formatMoney, checkGuess } from "../src/lib/kitchen.js";

const play = (...bids) => bids.reduce((s, b) => bid(s, String(b)), initialState());

test("seller opens at the $350 asking price", () => {
  const s = initialState();
  assert.equal(s.price, 350);
  assert.equal(s.status, "open");
  assert.equal(s.log[0].from, "seller");
});

test("a bid of $250 or more is accepted on the spot", () => {
  for (const b of [250, 260, 349]) {
    const s = play(b);
    assert.equal(s.status, "deal", String(b));
    assert.equal(s.dealPrice, b);
    assert.equal(s.round, 1);
  }
});

test("a bid under $200 gets 'can't go that low' and uses a round", () => {
  const s = play(150);
  assert.equal(s.status, "open");
  assert.equal(s.round, 1);
  assert.equal(s.price, 350, "seller holds its price");
  assert.match(s.log.at(-1).text, /can’t go that low/);
});

test("$200–$249 gets a counteroffer, then is accepted in round 3", () => {
  const s1 = play(200);
  assert.equal(s1.status, "open");
  assert.equal(s1.price, 240);
  const s2 = bid(s1, "200");
  assert.equal(s2.price, 220);
  assert.match(s2.log.at(-1).text, /Last chance/);
  const s3 = bid(s2, "200");
  assert.equal(s3.status, "deal");
  assert.equal(s3.dealPrice, 200);
});

test("the counteroffer always stays above the bid and never goes back up", () => {
  const s1 = play(245);
  assert.ok(s1.price > 245 && s1.price <= 350);
  const s2 = bid(s1, "235");
  assert.ok(s2.price <= s1.price && s2.price > 235);
});

test("no agreement after 3 rounds: the seller walks away", () => {
  const s = play(100, 150, 199);
  assert.equal(s.status, "seller-walked");
  assert.equal(s.round, 3);
  assert.equal(bid(s, "300"), s, "no moves after the end");
});

test("exhaustive: never sells below $200, never runs past round 3", () => {
  const bids = [];
  for (let p = 50; p <= 350; p += 5) bids.push(p);
  let paths = 0;
  const walk = (s, depth) => {
    if (s.status === "deal") assert.ok(s.dealPrice >= DESK.floor, `sold at ${s.dealPrice}`);
    assert.ok(s.round <= DESK.maxRounds);
    if (s.status !== "open") return paths++;
    assert.ok(depth > 0, "still open after the round limit");
    for (const b of bids) {
      const next = bid(s, String(b));
      if (next.error) continue;
      walk(next, depth - 1);
    }
    walk(accept(s), 0);
  };
  walk(initialState(), DESK.maxRounds);
  assert.ok(paths > 1000);
});

test("invalid bids are rejected without using a round", () => {
  const s0 = initialState();
  for (const bad of ["", "abc", "-5", "0", "350", "400", "12.345"]) {
    const s = bid(s0, bad);
    assert.ok(s.error, `expected error for "${bad}"`);
    assert.equal(s.round, 0);
    assert.equal(s.status, "open");
  }
  assert.equal(parsePrice("$220", s0).value, 220);
  assert.match(bid(play(210), "240").error, /only asking \$240/);
});

test("accept takes the seller's current price; walk away ends it", () => {
  assert.equal(accept(initialState()).dealPrice, 350);
  assert.equal(accept(play(210)).dealPrice, 240);
  assert.equal(walkAway(initialState()).status, "walked");
});

test("kitchen math: $1,000 expected profit becomes a $500 loss", () => {
  const s = scenario();
  assert.equal(KITCHEN.contract, 4000);
  assert.equal(KITCHEN.expectedCost, 3000);
  assert.equal(KITCHEN.missing.cost, 1500);
  assert.equal(s.before, 1000);
  assert.equal(s.costAfter, 4500);
  assert.equal(s.after, -500);
  assert.equal(formatMoney(s.after), "−$500");
  assert.ok(KITCHEN.candidates.some((c) => c.id === KITCHEN.missing.id));
});

test("kitchen puzzle is solvable: the estimate has the dishwasher hookup but not the dishwasher", () => {
  const included = KITCHEN.included.map((i) => i.id);
  assert.ok(included.includes("dishwasher-hookup"));
  assert.ok(!included.includes("dishwasher"));
});

test("kitchen guesses: only the dishwasher is right, and every wrong guess explains itself", () => {
  assert.equal(checkGuess("dishwasher").correct, true);
  for (const c of KITCHEN.candidates.filter((c) => c.id !== "dishwasher")) {
    const g = checkGuess(c.id);
    assert.equal(g.correct, false, c.id);
    assert.ok(g.feedback.length > 20, `${c.id} needs its own explanation`);
    assert.doesNotMatch(g.feedback, /dishwasher/i, `${c.id} feedback should not give the answer away`);
  }
  assert.equal(checkGuess("nope").correct, false);
});
