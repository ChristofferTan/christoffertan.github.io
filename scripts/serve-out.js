// Serve the static export in ./out the way GitHub Pages does: /path/ → /path/index.html,
// unknown paths → 404.html with status 404. No dependencies.  Usage: node scripts/serve-out.js [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const port = Number(process.argv[2] || process.env.PORT || 3000);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".ico": "image/x-icon",
  ".woff": "font/woff", ".woff2": "font/woff2", ".pdf": "application/pdf", ".txt": "text/plain", ".xml": "application/xml",
};

async function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const candidates = clean.endsWith("/") ? [join(clean, "index.html")] : [clean, `${clean}.html`, join(clean, "index.html")];
  for (const c of candidates) {
    const full = join(root, c);
    if (!full.startsWith(root)) continue;
    try {
      if ((await stat(full)).isFile()) return full;
    } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  // GitHub Pages redirects /dir to /dir/ when dir/index.html exists.
  const path = req.url.split("?")[0];
  if (!path.endsWith("/") && !extname(path)) {
    try {
      if ((await stat(join(root, path, "index.html"))).isFile()) {
        res.writeHead(301, { Location: `${path}/` });
        return res.end();
      }
    } catch {}
  }
  const file = await resolveFile(req.url);
  const status = file ? 200 : 404;
  const target = file || join(root, "404.html");
  try {
    const body = await readFile(target);
    res.writeHead(status, { "Content-Type": types[extname(target)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(500).end("Run `npm run build` first.");
  }
}).listen(port, () => console.log(`Serving ./out at http://localhost:${port}`));
