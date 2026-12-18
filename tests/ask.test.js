import { test } from "node:test";
import assert from "node:assert/strict";
import { topics, getTopic, getPlaceIndex, places } from "../src/content/index.js";
import { buildIndex, resolve, normalize, tokens } from "../src/lib/match.js";

const index = buildIndex(topics);
const ask = (q, context = null) => resolve(q, { index, context });

test("empty input resolves to empty", () => {
  assert.deepEqual(ask("   "), { type: "empty" });
});

test("RBC routes to the RBC answer, which says about 73%", () => {
  const r = ask("RBC");
  assert.equal(r.type, "topic");
  assert.equal(r.id, "rbc");
  assert.match(getTopic("rbc").summary.join(" "), /about 73%/);
  assert.doesNotMatch(JSON.stringify(getTopic("rbc")), /80%|5,000/);
});

test("Jakarta routes to Bang Jamin", () => {
  assert.deepEqual(ask("What did you do in Jakarta?"), { type: "topic", id: "bang-jamin" });
});

test("personal-role follow-up after Scout answers with the negotiation tools", () => {
  const r = ask("What did you personally build?", "scout");
  assert.deepEqual(r, { type: "topic", id: "scout", facet: "role" });
  assert.match(getTopic("scout").facets.role.text.join(" "), /negotiation tools/);
});

test("testing and memory follow-ups use the current topic", () => {
  assert.deepEqual(ask("How did you test it?", "scout"), { type: "topic", id: "scout", facet: "testing" });
  assert.deepEqual(ask("Show me the memory", "gordian"), { type: "topic", id: "gordian", facet: "memory" });
  assert.deepEqual(ask("How did you test the hockey pipeline?"), { type: "topic", id: "hockey-research", facet: "testing" });
});

test("a named entity beats the current context", () => {
  assert.equal(ask("What about RBC?", "scout").id, "rbc");
});

test("travel answers list verified places only", () => {
  assert.equal(ask("Where have you travelled?").id, "travel");
  assert.equal(ask("where have you traveled").id, "travel");
  // Every place Christoffer listed himself (December 2026). Adding one here should be a deliberate act.
  const verified = new Set([
    "palembang", "bali", "jakarta", "lombok", "gili-trawangan",
    "toronto", "blue-mountain", "montreal", "banff", "vancouver",
    "manchester", "brighton", "birmingham", "edinburgh", "london", "liverpool",
    "switzerland", "netherlands", "cancun",
    "new-york", "orlando", "cambridge", "portland-maine",
  ]);
  for (const p of getPlaceIndex()) assert.ok(verified.has(p.id), `unexpected place ${p.id}`);
  assert.deepEqual(new Set(places.map((p) => p.id)), verified);
  const text = getTopic("travel").summary.join(" ");
  for (const city of ["Paris", "Tokyo", "Singapore", "Sydney"]) assert.ok(!text.includes(city));
});

test("questions about specific trips find the travel answer", () => {
  for (const q of ["have you been to London?", "did you go to Bali", "have you been skiing", "trip to Cancun", "what did you do in Switzerland"]) {
    assert.equal(ask(q).id, "travel", q);
  }
  // …without stealing questions that belong elsewhere
  assert.equal(ask("what did you do in Jakarta?").id, "bang-jamin");
  assert.equal(ask("why Toronto?").id, "journey");
});

test("unrelated requests get the friendly fallback", () => {
  assert.deepEqual(ask("What's the best pizza topping?"), { type: "fallback" });
  assert.deepEqual(ask("Write me a poem about the moon"), { type: "fallback" });
  assert.deepEqual(ask("asdfghjkl"), { type: "fallback" });
});

test("an ambiguous request offers a choice", () => {
  const r = ask("Tell me about the hackathon");
  assert.equal(r.type, "choice");
  assert.deepEqual([...r.options].sort(), ["education", "scout"]);
  // ...unless the visitor is already talking about one of them
  assert.deepEqual(ask("Tell me about the hackathon", "scout"), { type: "topic", id: "scout" });
});

test("suggested questions resolve to their own topic when typed", () => {
  for (const id of ["intro", "work", "scout", "journey", "outside-work"]) {
    const r = ask(getTopic(id).question);
    assert.equal(r.id, id, `"${getTopic(id).question}" → ${JSON.stringify(r)}`);
  }
});

test("every topic's representative question routes back to that topic", () => {
  for (const t of topics) {
    const r = ask(t.question);
    assert.ok(r.type === "topic" && r.id === t.id, `"${t.question}" → ${JSON.stringify(r)} (expected ${t.id})`);
  }
});

test("short aliases do not match inside unrelated words", () => {
  // "rbc" must not fire inside "herbcide", "ta" not inside "data", "ai" not inside "said"
  assert.notEqual(ask("herbcide").id, "rbc");
  assert.notEqual(ask("data").id, "teaching");
});

test("common spelling variations", () => {
  assert.equal(ask("Can I negociate with your agent").id, "scout");
  assert.equal(ask("favourite food?").id, "outside-work");
  assert.equal(ask("what's your résumé").id, "resume");
  assert.equal(ask("u of t").id, "education");
  assert.equal(ask("Barça").id, "outside-work");
  assert.equal(ask("royal bank of canada internship").id, "rbc");
});

test("specific entities beat generic terms", () => {
  assert.equal(ask("What project did you do with Gordian?").id, "gordian");
  assert.equal(ask("tell me about your NHL project").id, "hockey-research");
  assert.equal(ask("What did you work on at Bang Jamin?").id, "bang-jamin");
});

test("normalization is stable", () => {
  assert.deepEqual(normalize("Travelled!!"), ["traveled"]);
  assert.deepEqual(tokens("Negotiating"), tokens("negotiation"));
});
