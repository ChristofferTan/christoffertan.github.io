/**
 * Local, deterministic question matching over authored topics.
 * Nothing leaves the browser and nothing is generated: every result is a topic id,
 * a facet of a topic, a choice between two topics, or a fallback.
 */

const VARIANTS = {
  travelled: "traveled",
  travelling: "traveling",
  traveller: "traveler",
  favourite: "favorite",
  favourites: "favorites",
  colour: "color",
  behaviour: "behavior",
  analyse: "analyze",
  analysed: "analyzed",
  organise: "organize",
  organised: "organized",
  programme: "program",
  centre: "center",
  optimisation: "optimization",
  optimise: "optimize",
  modelling: "modeling",
  built: "build",
  building: "build",
  builds: "build",
  made: "make",
  did: "do",
  does: "do",
  negociate: "negotiate",
  negotation: "negotiation",
  negotate: "negotiate",
  hackaton: "hackathon",
  hackthon: "hackathon",
  barca: "barcelona",
  uoft: "uoft",
  utoronto: "uoft",
  resumé: "resume",
  cv: "cv",
  internships: "internship",
  gordon: "gordian",
  palembamg: "palembang",
  jakata: "jakarta",
  pickelball: "pickleball",
  hocky: "hockey",
  scouts: "scouts",
};

// Multi-word normalizations applied before tokenizing.
const PHRASE_VARIANTS = [
  [/\bu\s*of\s*t\b/g, "uoft"],
  [/\buniversity of toronto\b/g, "uoft"],
  [/\be[\s-]?mail\b/g, "email"],
  [/\blinked\s+in\b/g, "linkedin"],
  [/\bhack[\s-]?a[\s-]?thon\b/g, "hackathon"],
  [/\bred[\s-]?team(ing|ed)?\b/g, "redteam"],
  [/\bsecond[\s-]hand\b/g, "secondhand"],
  [/\bc\+\+/g, "cplusplus"],
  [/\bbang[\s-]?jamin\b/g, "bangjamin"],
  [/\b30[\s-]?sec(ond)?s?\b/g, "thirty second"],
  [/\$\s?90\s?m(illion)?\b/g, "90m"],
];

export function stem(w) {
  if (w.length <= 3) return w;
  const rules = [
    ["ations", "at"],
    ["ation", "at"],
    ["ied", "y"],
    ["ies", "y"],
    ["ings", ""],
    ["ing", ""],
    ["ed", ""],
    ["es", ""],
    ["e", ""],
    ["s", ""],
  ];
  for (const [suf, rep] of rules) {
    if (w.endsWith(suf) && w.length - suf.length + rep.length >= 3) {
      if (suf === "s" && w.endsWith("ss")) return w;
      return w.slice(0, w.length - suf.length) + rep;
    }
  }
  return w;
}

export function normalize(text) {
  let s = String(text || "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’‘`]/g, "'");
  for (const [re, rep] of PHRASE_VARIANTS) s = s.replace(re, rep);
  s = s.replace(/[^a-z0-9'+\s]/g, " ").replace(/'/g, "");
  return s
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => VARIANTS[w] || w);
}

export function tokens(text) {
  return normalize(text).map(stem);
}

function containsSeq(hay, needle) {
  if (!needle.length || needle.length > hay.length) return false;
  outer: for (let i = 0; i <= hay.length - needle.length; i++) {
    for (let j = 0; j < needle.length; j++) if (hay[i + j] !== needle[j]) continue outer;
    return true;
  }
  return false;
}

const FACET_CUES = {
  role: ["personally", "your role", "your part", "your contribution", "you contribute", "what do you do", "what do you build", "what did you work on", "you work on", "you yourself", "your job"],
  testing: ["test", "redteam", "evaluate", "evaluation", "validate", "validation", "how do you know", "accuracy", "check the label", "measure", "edge case"],
  memory: ["memory", "show me the memory", "behind the project", "behind it", "the story behind", "rewind", "album", "photo", "when was that", "when was this"],
};

function dedupe(list) {
  const seen = new Set();
  return list.filter((p) => p.length && !seen.has(p.join(" ")) && seen.add(p.join(" ")));
}

/** Pre-tokenize topic match data once. */
export function buildIndex(topics) {
  return topics.map((t) => ({
    id: t.id,
    facets: Object.keys(t.facets || {}),
    phrases: dedupe((t.match?.phrases || []).map(tokens)),
    generic: dedupe((t.match?.generic || []).map(tokens)),
    terms: Object.entries(t.match?.terms || {}).map(([w, weight]) => [stem(normalize(w)[0] || w), weight]),
  }));
}

const PRONOUN_FOLLOWUP = new Set(["it", "that", "this", "there", "then", "more"]);

function scoreTopic(entry, qTokens) {
  let score = 0;
  let strong = 0;
  for (const p of entry.phrases) {
    if (containsSeq(qTokens, p)) {
      // Specific, longer phrases outrank generic single words.
      const w = 6 + 2 * (p.length - 1);
      score += w;
      strong = Math.max(strong, w);
    }
  }
  // Generic phrases ("projects", "experience") count, but never as a specific entity.
  for (const p of entry.generic) if (containsSeq(qTokens, p)) score += 4;
  const seen = new Set();
  for (const [term, weight] of entry.terms) {
    if (!seen.has(term) && qTokens.includes(term)) {
      score += weight;
      seen.add(term);
    }
  }
  return { id: entry.id, score, strong };
}

export function detectFacet(qTokens) {
  for (const [facet, cues] of Object.entries(FACET_CUES)) {
    for (const cue of cues) if (containsSeq(qTokens, tokens(cue))) return facet;
  }
  return null;
}

export const THRESHOLD = 5;

/**
 * resolve(text, { index, context }) →
 *   { type: "empty" }
 *   { type: "topic", id, facet? }
 *   { type: "choice", options: [id, id] }
 *   { type: "fallback" }
 */
export function resolve(text, { index, context = null } = {}) {
  const raw = normalize(text);
  if (!raw.length) return { type: "empty" };
  const q = raw.map(stem);
  const facet = detectFacet(q);
  // Topics hit by a specific phrase (an entity) rank above topics matched only by generic words.
  const rank = (r) => (r.strong > 0 && r.score >= THRESHOLD ? 1000 : 0) + r.score;
  const scored = index.map((e) => scoreTopic(e, q)).sort((a, b) => rank(b) - rank(a) || b.strong - a.strong);
  const [top, second] = scored;
  const entry = (id) => index.find((e) => e.id === id);
  const ctx = context ? entry(context) : null;

  // 1. Follow-up about the current topic ("What did you personally build?", "How did you test it?").
  if (facet && ctx?.facets.includes(facet)) {
    const otherEntity = top.strong > 0 && top.id !== ctx.id && top.strong >= 8;
    if (!otherEntity) return { type: "topic", id: ctx.id, facet };
  }

  // 2. Vague pronoun follow-up ("tell me more about that") stays on the current topic.
  if (ctx && top.score < THRESHOLD && q.some((w) => PRONOUN_FOLLOWUP.has(w))) {
    return { type: "topic", id: ctx.id };
  }

  if (top.score < THRESHOLD) return { type: "fallback" };

  // 3. A facet cue plus a named topic that has that facet ("How did you test the hockey pipeline?").
  if (facet && facet !== "role" && entry(top.id).facets.includes(facet) && top.strong > 0) {
    return { type: "topic", id: top.id, facet };
  }

  // 4. Ties: offer a choice, unless one side is clearly more specific or is the current topic.
  const sameClass = (top.strong > 0) === (second?.strong > 0);
  if (second && sameClass && second.score >= THRESHOLD && second.score >= top.score * 0.85) {
    const specificWins = top.strong > second.strong * 1.5;
    if (!specificWins) {
      if (context === top.id) return { type: "topic", id: top.id };
      if (context === second.id) return { type: "topic", id: second.id };
      return { type: "choice", options: [top.id, second.id] };
    }
  }
  return { type: "topic", id: top.id };
}
