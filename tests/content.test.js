import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  validateContent, photoManifest, topics, memories, getYears, getTopic, memoryById, earlierProjects, featuredProjects, profile, illustrations,
} from "../src/content/index.js";

const root = fileURLToPath(new URL("..", import.meta.url));

test("content graph has no broken references", () => {
  assert.deepEqual(validateContent(), []);
});

test("Scout ↔ December 2026 memory round trip", () => {
  const scout = getTopic("scout");
  assert.equal(scout.memory, "scout-hackathon");
  const m = memoryById["scout-hackathon"];
  assert.equal(m.year, 2026);
  assert.equal(m.month, 12);
  assert.equal(m.relatedStory, "scout");
});

test("years 2022–2026 exist, newest first", () => {
  const ys = getYears().map((y) => y.year);
  assert.deepEqual(ys.slice(0, 5), [2026, 2025, 2024, 2023, 2022]);
  for (const y of getYears()) assert.ok(y.memories.length > 0);
});

test("local images referenced by content exist", () => {
  const srcs = [profile.portrait.src, ...earlierProjects.map((p) => p.image?.src), ...memories.flatMap((m) => (m.photos || []).map((p) => p.src))].filter(Boolean);
  for (const s of srcs) assert.ok(existsSync(join(root, "public", s)), `missing ${s}`);
  for (const p of earlierProjects) for (const l of p.links) if (l.href.startsWith("/")) assert.ok(existsSync(join(root, "public", l.href)), `missing ${l.href}`);
});

test("every illustration id has a drawing", () => {
  const src = readFileSync(join(root, "src/components/illustrations/Illustration.js"), "utf8");
  for (const id of Object.keys(illustrations)) assert.ok(src.includes(`"${id}": (`) || src.includes(`  ${id}: (`), `no drawing for ${id}`);
});

test("research claims stay accurate", () => {
  const text = JSON.stringify(getTopic("hockey-research"));
  assert.match(text, /under review/);
  assert.doesNotMatch(text, /\b(published|accepted)\b/i);
  assert.doesNotMatch(text, /predict(s|ive)? (NHL )?careers? with/i);
  const g = JSON.stringify(getTopic("gordian"));
  assert.match(g, /not money already saved/);
});

test("no phone numbers, old figures or placeholder links in public content", () => {
  // Photo `key`s are random content fingerprints, never shown on the page, so they're left out.
  const all = JSON.stringify({ topics, memories, earlierProjects, featuredProjects, profile }, (k, v) => (k === "key" ? undefined : v));
  assert.doesNotMatch(all, /437|259-5546/);
  assert.doesNotMatch(all, /johndoe|example\.com|sharepoint/i);
  assert.doesNotMatch(all, /tanchristoffer@gmail/);
});

test("published Rewind photos carry no EXIF (no GPS, camera or timestamp data)", () => {
  for (const [id, list] of Object.entries(photoManifest)) {
    for (const ph of list) {
      for (const src of [ph.src, ph.thumb].filter(Boolean)) {
        const file = join(root, "public", src);
        assert.ok(existsSync(file), `missing ${src}`);
        const bytes = readFileSync(file);
        assert.equal(bytes.indexOf(Buffer.from("Exif\0\0")), -1, `${src} (${id}) still has EXIF`);
      }
      assert.ok(ph.alt?.trim(), `${ph.src} needs alt text`);
    }
  }
});
