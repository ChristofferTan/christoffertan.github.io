// Single entry point for all public content. Pure data + helpers (no React), so tests can import it.
import { profile } from "./profile.js";
import { education } from "./education.js";
import { experience } from "./experience.js";
import { featuredProjects, earlierProjects } from "./projects.js";
import { skillGroups } from "./skills.js";
import { topics, suggestions, stories, explore, fallbackOptions } from "./topics.js";
import { memories as authoredMemories } from "./rewind/memories.js";
import { photos as photoManifest } from "./rewind/photos.js";
import { years as yearMeta } from "./rewind/years.js";
import { places, homes } from "./rewind/places.js";
import { illustrations } from "./illustrations.js";

// Photos come from the generated manifest; a gallery-only memory stays hidden until it has some.
const memories = authoredMemories
  .map((m) => ({ ...m, photos: photoManifest[m.id] || [] }))
  .filter((m) => !m.galleryOnly || m.photos.length > 0);

export {
  homes,
  photoManifest,
  profile,
  education,
  experience,
  featuredProjects,
  earlierProjects,
  skillGroups,
  topics,
  suggestions,
  stories,
  explore,
  fallbackOptions,
  memories,
  places,
  illustrations,
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SEASON_MONTH = { winter: 1, spring: 4, summer: 7, fall: 10 };

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
export const memoryById = Object.fromEntries(memories.map((m) => [m.id, m]));
export const placeById = Object.fromEntries(places.map((p) => [p.id, p]));

export function getTopic(id) {
  return topicById[id] || null;
}

/** "scout#role" → { topic, facet: "role" } */
export function parseRef(ref) {
  const [id, facet = null] = String(ref).split("#");
  return { id, facet };
}

export function refLabel(ref) {
  const { id, facet } = parseRef(ref);
  const t = topicById[id];
  if (!t) return ref;
  if (facet && t.facets?.[facet]) return t.facets[facet].question;
  return t.question;
}

function sortKey(m) {
  if (m.month) return m.month;
  if (m.season) return SEASON_MONTH[m.season] ?? 6;
  return m.order ?? 0;
}

export function memoryDateLabel(m, { long = false } = {}) {
  if (m.month) return `${(long ? MONTHS_LONG : MONTHS)[m.month - 1]} ${m.year}`;
  if (m.season) return `${m.season[0].toUpperCase()}${m.season.slice(1)} ${m.year}`;
  return String(m.year);
}

export function memoryHref(m) {
  return `/rewind/${m.year}/#${m.id}`;
}

export function memoryPlaceLabel(m) {
  return m.place || m.places.map((id) => placeById[id]?.name).filter(Boolean).join(" · ");
}

export function memoriesForYear(year) {
  return memories.filter((m) => m.year === Number(year)).sort((a, b) => sortKey(a) - sortKey(b));
}

/** "starting-uoft#2" → the 2nd photo of that memory (1-based; no number means the first). */
export function coverPhoto(ref) {
  if (!ref) return null;
  const [id, n = "1"] = String(ref).split("#");
  const photo = photoManifest[id]?.[Number(n) - 1];
  return photo ? { ...photo, memoryId: id } : null;
}

/** Every year with a memory or a year entry, newest first. */
export function getYears() {
  const ids = new Set([...memories.map((m) => m.year), ...Object.keys(yearMeta).map(Number)]);
  return [...ids]
    .sort((a, b) => b - a)
    .map((year) => {
      const meta = yearMeta[year] || {};
      const items = memoriesForYear(year);
      const placeIds = [...new Set(items.flatMap((m) => m.places))];
      return {
        year,
        title: meta.title || placeIds.map((id) => placeById[id]?.name).join(" and ") || String(year),
        intro: meta.intro || null,
        cover: meta.cover || { illustration: items[0]?.illustration || null, style: "sketch" },
        coverPhoto: coverPhoto(meta.cover?.photo),
        stats: meta.stats || [],
        songs: meta.songs || [],
        lessons: meta.lessons || [],
        reflection: meta.reflection || null,
        postcards: meta.postcards || [],
        places: placeIds,
        memories: items,
      };
    })
    .filter((y) => y.memories.length > 0 || y.intro);
}

export function getYear(year) {
  return getYears().find((y) => y.year === Number(year)) || null;
}

/** Cities with the memories that mention them, in route order (first appearance). */
export function getPlaceIndex() {
  const chronological = [...memories].sort((a, b) => a.year - b.year || sortKey(a) - sortKey(b));
  const order = [];
  for (const m of chronological) for (const p of m.places) if (!order.includes(p)) order.push(p);
  return order.map((id) => ({
    ...placeById[id],
    memories: chronological.filter((m) => m.places.includes(id)),
    years: [...new Set(chronological.filter((m) => m.places.includes(id)).map((m) => m.year))],
  }));
}

/** Countries in the order they first appear, for the route sketch. */
export function getCountryRoute() {
  const out = [];
  for (const p of getPlaceIndex()) {
    const c = out.find((x) => x.name === p.country);
    if (c) c.places.push(p);
    else out.push({ name: p.country, year: p.years[0], places: [p] });
  }
  return out;
}

/** Memories linked to a topic, either via topic.memory or memory.relatedStory. */
export function memoriesForTopic(topicId) {
  const t = topicById[topicId];
  const ids = new Set(memories.filter((m) => m.relatedStory === topicId).map((m) => m.id));
  if (t?.memory) ids.add(t.memory);
  return [...ids].map((id) => memoryById[id]).filter(Boolean);
}

export function primaryMemoryForTopic(topicId) {
  const t = topicById[topicId];
  if (t?.memory) return memoryById[t.memory] || null;
  return memoriesForTopic(topicId)[0] || null;
}

const PHONE = /(\+?\d[\d\s().-]{8,}\d)/;
const BANNED_LINKS = [/example\.com/i, /johndoe/i, /quantum-chat/i, /sharepoint\.com/i, /localhost/i];

/** Returns a list of human-readable problems. Empty means the content graph is consistent. */
export function validateContent() {
  const problems = [];
  const dupes = (list, label) => {
    const seen = new Set();
    for (const x of list) {
      if (seen.has(x.id)) problems.push(`Duplicate ${label} id: ${x.id}`);
      seen.add(x.id);
    }
  };
  dupes(topics, "topic");
  dupes(memories, "memory");
  dupes(places, "place");
  dupes([...featuredProjects, ...earlierProjects], "project");
  dupes(experience, "experience");

  const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const checkRef = (ref, where) => {
    const { id, facet } = parseRef(ref);
    if (!topicById[id]) problems.push(`${where}: unknown topic "${id}"`);
    else if (facet && !topicById[id].facets?.[facet]) problems.push(`${where}: topic "${id}" has no facet "${facet}"`);
  };

  for (const t of topics) {
    if (!slug.test(t.id)) problems.push(`Topic id is not a URL slug: ${t.id}`);
    if (!t.question || !t.summary?.length) problems.push(`Topic ${t.id} needs a question and summary`);
    const words = t.summary.join(" ").split(/\s+/).length;
    if (words > 95) problems.push(`Topic ${t.id} summary is ${words} words (aim for 40–90)`);
    (t.followUps || []).forEach((r) => checkRef(r, `Topic ${t.id} follow-up`));
    if (t.memory && !memoryById[t.memory]) problems.push(`Topic ${t.id}: unknown memory "${t.memory}"`);
    if (t.illustration && !illustrations[t.illustration]) problems.push(`Topic ${t.id}: unknown illustration "${t.illustration}"`);
    if (t.facets?.memory && !t.memory) problems.push(`Topic ${t.id}: memory facet without a memory`);
    if (!t.match?.phrases?.length) problems.push(`Topic ${t.id}: needs match phrases`);
  }
  for (const list of [suggestions, stories, fallbackOptions, explore.map((e) => e.id)]) list.forEach((r) => checkRef(r, "Curated list"));

  for (const p of places) if (!p.country) problems.push(`Place ${p.id}: needs a country`);
  for (const h of homes) if (!placeById[h.place] || placeById[h.place].country !== h.country) problems.push(`Home ${h.country}: place "${h.place}" missing or in another country`);
  for (const id of Object.keys(photoManifest)) if (!authoredMemories.some((m) => m.id === id)) problems.push(`photos.js: "${id}" is not a memory id`);
  for (const [id, list] of Object.entries(photoManifest)) for (const ph of list) if (!ph.alt?.trim()) problems.push(`Photo ${ph.src} (${id}) needs alt text`);
  for (const m of memories) {
    if (!slug.test(m.id)) problems.push(`Memory id is not an anchor-safe slug: ${m.id}`);
    if (!Number.isInteger(m.year)) problems.push(`Memory ${m.id}: year must be an integer`);
    if (m.month && (m.month < 1 || m.month > 12)) problems.push(`Memory ${m.id}: bad month`);
    if (m.season && !(m.season in SEASON_MONTH)) problems.push(`Memory ${m.id}: bad season`);
    if (!m.places?.length) problems.push(`Memory ${m.id}: needs at least one place`);
    for (const p of m.places || []) if (!placeById[p]) problems.push(`Memory ${m.id}: unknown place "${p}"`);
    if (m.relatedStory) {
      checkRef(m.relatedStory, `Memory ${m.id} relatedStory`);
    }
    if (m.illustration && !illustrations[m.illustration]) problems.push(`Memory ${m.id}: unknown illustration "${m.illustration}"`);
    if (m.highlight) {
      if (!m.highlight.title || !m.highlight.text) problems.push(`Memory ${m.id}: highlight needs a title and text`);
      if (m.highlight.illustration && !illustrations[m.highlight.illustration]) problems.push(`Memory ${m.id}: unknown highlight illustration "${m.highlight.illustration}"`);
    }
    for (const ph of m.photos || []) {
      if (!ph.src?.startsWith("/") || !ph.alt || !ph.width || !ph.height) problems.push(`Memory ${m.id}: photos need src, alt, width and height`);
    }
  }
  // Two-way links: a topic's memory must point back to that topic.
  for (const t of topics) {
    if (t.memory && memoryById[t.memory] && memoryById[t.memory].relatedStory !== t.id) {
      problems.push(`Topic ${t.id} links to memory ${t.memory}, but that memory points to "${memoryById[t.memory].relatedStory}"`);
    }
  }

  for (const [year, meta] of Object.entries(yearMeta)) {
    if (!/^\d{4}$/.test(year)) problems.push(`Year key must be four digits: ${year}`);
    if (meta.cover?.illustration && !illustrations[meta.cover.illustration]) problems.push(`Year ${year}: unknown cover illustration`);
    if (meta.cover?.photo) {
      const id = String(meta.cover.photo).split("#")[0];
      if (!authoredMemories.some((m) => m.id === id && m.year === Number(year))) problems.push(`Year ${year}: cover photo "${meta.cover.photo}" isn't a ${year} memory`);
      // A chosen photo that hasn't been imported yet just falls back to the drawing.
    }
    for (const pc of meta.postcards || []) if (!placeById[pc.place]) problems.push(`Year ${year}: postcard with unknown place`);
  }

  for (const x of [...featuredProjects, ...experience]) if (x.story) checkRef(x.story, `${x.id} story`);
  for (const x of experience) if (x.memory && !memoryById[x.memory]) problems.push(`Experience ${x.id}: unknown memory`);
  for (const g of skillGroups) g.evidence.forEach((r) => checkRef(r, `Skill group ${g.id}`));

  // Public-safety checks over everything that ships.
  const all = JSON.stringify({ profile, education, experience, featuredProjects, earlierProjects, topics, memories, yearMeta });
  const withoutNumbersWeAllow = all.replace(/\d{1,3}(,\d{3})+/g, "");
  if (PHONE.test(withoutNumbersWeAllow.replace(/"\d{4}"/g, ""))) problems.push("Content contains something that looks like a phone number");
  for (const re of BANNED_LINKS) if (re.test(all)) problems.push(`Content contains a banned link pattern ${re}`);
  return problems;
}
