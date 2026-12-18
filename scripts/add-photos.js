#!/usr/bin/env node
/**
 * Imports Rewind photos.
 *
 *   photos-inbox/<year>-<memory id>/*.jpg|jpeg|png|webp|heic   (originals; git-ignored, never published)
 *   (the year prefix is optional; it just keeps the folders in order)
 *     → public/images/rewind/<memory id>/01.jpg …        (max 1600px, metadata stripped)
 *     → public/images/rewind/<memory id>/01-thumb.jpg …  (max 600px, for the thumbnails)
 *     → src/content/rewind/photos.js                     (sizes + alt text)
 *
 * Every output is re-encoded without EXIF, so no GPS location, camera serial or timestamp
 * is published. Orientation is applied first, so portraits stay upright.
 * Photos are ordered by file name, so rename files like 01-…, 02-… to control the order.
 * Alt text you've written in photos.js is kept on re-runs. It's matched to the photo by a
 * fingerprint of the original file (`key`), so renaming or reordering never mixes descriptions up.
 *
 * Usage: npm run photos            (all folders in photos-inbox)
 *        npm run photos -- 2022-bali-with-family   (just one folder)
 */
import { readdir, mkdir, rm, writeFile, stat, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { memories } from "../src/content/rewind/memories.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const inbox = path.join(root, "photos-inbox");
const outRoot = path.join(root, "public", "images", "rewind");
const manifestPath = path.join(root, "src", "content", "rewind", "photos.js");
const EXT = /\.(jpe?g|png|webp|heic|heif)$/i;

const { photos: existing } = await import(pathToFileURL(manifestPath).href + `?t=${Date.now()}`);
const manifest = { ...existing };
const ids = new Set(memories.map((m) => m.id));

if (!existsSync(inbox)) {
  console.error(`No photos-inbox/ folder. Create photos-inbox/<memory id>/ and put photos in it.`);
  process.exit(1);
}

const only = process.argv[2];
const folders = (await readdir(inbox, { withFileTypes: true })).filter((d) => d.isDirectory() && (!only || d.name === only)).map((d) => d.name);
const memoryId = (folder) => folder.replace(/^\d{4}-/, "");

/** sharp can't always read HEIC (iPhone photos); macOS `sips` converts it to JPEG first. */
function readable(file) {
  if (!/\.(heic|heif)$/i.test(file)) return file;
  const tmp = path.join(tmpdir(), `rewind-${process.pid}-${path.basename(file)}.jpg`);
  execFileSync("sips", ["-s", "format", "jpeg", file, "--out", tmp], { stdio: "ignore" });
  return tmp;
}

async function hasMetadata(file) {
  const m = await sharp(file).metadata();
  return Boolean(m.exif || m.xmp || m.iptc);
}

let total = 0;
for (const folder of folders) {
  const id = memoryId(folder);
  if (!ids.has(id)) {
    console.warn(`! Skipping photos-inbox/${folder}/: no memory with that id in src/content/rewind/memories.js`);
    continue;
  }
  const dir = path.join(inbox, folder);
  const files = (await readdir(dir)).filter((f) => EXT.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const outDir = path.join(outRoot, id);
  await rm(outDir, { recursive: true, force: true });
  if (!files.length) {
    delete manifest[id];
    continue;
  }
  await mkdir(outDir, { recursive: true });

  const before = existing[id] || [];
  const list = [];
  for (const [i, f] of files.entries()) {
    const n = String(i + 1).padStart(2, "0");
    const src = readable(path.join(dir, f));
    const full = path.join(outDir, `${n}.jpg`);
    const thumb = path.join(outDir, `${n}-thumb.jpg`);
    // .rotate() applies the EXIF orientation; sharp drops all metadata unless asked to keep it.
    const info = await sharp(src).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(full);
    await sharp(src).rotate().resize({ width: 600, height: 600, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 75, mozjpeg: true }).toFile(thumb);
    for (const out of [full, thumb]) if (await hasMetadata(out)) throw new Error(`Metadata survived in ${out}`);
    // Match earlier alt text by the original's fingerprint; fall back to position for old entries without one.
    const key = createHash("sha256").update(await readFile(path.join(dir, f))).digest("hex").slice(0, 12);
    const prev = before.find((p) => p.key === key) || (before[i] && !before[i].key ? before[i] : {});
    list.push({
      src: `/images/rewind/${id}/${n}.jpg`,
      thumb: `/images/rewind/${id}/${n}-thumb.jpg`,
      width: info.width,
      height: info.height,
      alt: prev.alt || "",
      key,
      ...(prev.caption ? { caption: prev.caption } : {}),
    });
    total++;
  }
  manifest[id] = list;
  const kb = Math.round((await Promise.all(list.map((p) => stat(path.join(root, "public", p.src))))).reduce((s, x) => s + x.size, 0) / 1024);
  console.log(`✓ ${id}: ${list.length} photo${list.length === 1 ? "" : "s"} (${kb} KB)`);
}

const order = memories.map((m) => m.id).filter((id) => manifest[id]);
const body = order.map((id) => `  ${JSON.stringify(id)}: ${JSON.stringify(manifest[id], null, 2).replace(/\n/g, "\n  ")},`).join("\n");
await writeFile(
  manifestPath,
  `// Generated by \`npm run photos\` from photos-inbox/<memory id>/. Edit only the \`alt\` text (and an\n// optional \`caption\`); the importer keeps both when it runs again.\nexport const photos = {${body ? `\n${body}\n` : ""}};\n`,
);

const missingAlt = order.flatMap((id) => manifest[id].filter((p) => !p.alt).map((p) => p.src));
console.log(`\n${total} photo${total === 1 ? "" : "s"} imported, metadata stripped.`);
if (missingAlt.length) console.log(`${missingAlt.length} still need alt text in src/content/rewind/photos.js (npm test will flag them).`);
