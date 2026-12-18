# christoffertan.github.io

Personal site of Christoffer Tan, with two tabs:

- **Ask** (`/`) is a calm, conversational way into my work. Visitors pick a question or type one. Answers are authored ahead of time and matched **locally** in the browser. There is no model or server, and nothing a visitor types leaves the page. Every answer also has its own page at `/ask/<slug>/`.
- **Rewind** (`/rewind/`) is a personal album, one page per year, at `/rewind/<year>/`.

Next.js (App Router, JavaScript), React, Tailwind CSS and lucide-react. The site builds to a fully static export in `out/` for GitHub Pages.

## Commands

```bash
npm ci            # clean install from package-lock.json
npm run dev       # local dev server at http://localhost:3000
npm test          # unit tests: matcher, demos, content references (node --test, no extra deps)
npm run lint      # next lint
npm run build     # static export to ./out
npm start         # serve ./out like GitHub Pages does (http://localhost:3000)
npm run preview   # build + serve
```

Node 20 is required (the deploy workflow uses Node 20).

## Where things live

```
src/content/              ← all public content (edit here, not in components)
  profile.js              name, links, portrait, optional résumé PDF path
  experience.js           roles (shared by Ask, the résumé page and Rewind)
  education.js
  projects.js             featured projects + the "Earlier work" index
  skills.js
  topics.js               Ask answers, follow-ups, facets and matching phrases
  illustrations.js        ids of the hand-drawn objects shared by Ask and Rewind
  rewind/memories.js      every Rewind memory
  rewind/years.js         optional per-year cover, intro and extras
  rewind/places.js        verified places
  index.js                lookups + validateContent()
src/lib/match.js          deterministic question matcher
src/lib/negotiation.js    rule-based buyer for the Scout demo ($250 target, $325 ceiling)
src/lib/kitchen.js        kitchen-estimate math for the Gordian demo
src/components/           UI (ask/, demos/, rewind/, site/, illustrations/)
src/app/                  routes: /, /ask/, /ask/[slug]/, /rewind/, /rewind/[year]/, /resume/, /travel/ (redirects)
tests/                    node:test suites
public/                   images and public reports
```

Run `npm test` after any content change. `tests/content.test.js` fails on broken ids, missing images, a memory that doesn't link back to its story, placeholder links, or anything that looks like a phone number.

## Add a 2027 memory and link it to a project

1. Add the memory to `src/content/rewind/memories.js`. The 2027 page, the year list, the place index and the shuffle pick it up automatically:

   ```js
   {
     id: "capstone-presentation",          // becomes /rewind/2027/#capstone-presentation
     year: 2027,
     month: 5,                              // or season: "spring", or omit for a year-level date
     places: ["cambridge"],                 // ids from rewind/places.js (add a place there first if new)
     title: "Presenting the capstone",
     caption: "One factual sentence about what happened.",
     illustration: "standing-desk",         // optional, an id from src/content/illustrations.js
     story: null,                           // optional longer paragraph(s), only shown when filled in
     relatedStory: "capstone",              // the Ask topic id it links to
   },
   ```

2. Add the matching Ask topic in `src/content/topics.js` with `memory: "capstone-presentation"`. Give it a `question`, a 40–90 word first-person `summary`, `followUps`, and `match.phrases` (specific names first). The memory now shows "The story on Ask →" and the answer shows "Behind the project → May 2027".
3. If it's a project, also add it to `featuredProjects` in `src/content/projects.js` with `story: "capstone"`.
4. Optionally add a `2027` entry to `src/content/rewind/years.js` (title, intro, `cover: { illustration, style }`, plus optional `stats`, `songs`, `lessons`, `reflection`, `postcards`). Empty extras are hidden.
5. For photos, create `photos-inbox/2027-capstone-presentation/` (see "Photos" below).
6. `npm test && npm run build`.

## Photos

Photos are imported, never hand-copied, so their location data can't leak.

1. Drop photos into `photos-inbox/<year>-<memory id>/`, for example `photos-inbox/2022-bali-with-family/`. There's already an empty folder for every memory. JPEG, PNG, WebP and iPhone HEIC all work. They show in file-name order, so name them `01-…`, `02-…` to choose the order. The first one becomes the memory's cover.
2. Run `npm run photos`. For each photo it applies the rotation, resizes to at most 1600px (plus a 600px thumbnail), and re-encodes it **with all metadata removed: GPS location, camera, timestamps**. It then checks the output and stops if any metadata survived. Results go to `public/images/rewind/<memory id>/`, and sizes go to `src/content/rewind/photos.js`.
3. Write an `alt` for each photo in `src/content/rewind/photos.js`: what's in it, for someone who can't see it (for example, "My sisters and me on a bridge in Edinburgh"). You can also add a `caption`. Re-running the importer keeps them.
4. `npm test` fails if a photo is missing its alt text or still has EXIF data.

`photos-inbox/` is git-ignored, so the originals never get committed. A memory with `galleryOnly: true` (like "Around MIT") stays hidden until it has photos. Only publish photos the people in them are fine with. Everything in this repo is public.

## Résumé

The résumé is your own PDF, published as-is at `public/Christoffer_Tan_Resume.pdf` (served at `/Christoffer_Tan_Resume.pdf`). `/resume/` shows it inline on larger screens, with "Download PDF" and "Open in new tab" buttons; phones get just the buttons. The Ask résumé answer links to both.

To update it, replace that file, keeping the same name. Before you do:

- No phone number (the site never publishes one).
- Check dates and figures against `src/content/`, so the PDF and the site agree.
- In Word, clear the document properties (File → Info → Inspect Document, or Properties → Title/Author) so the PDF doesn't carry a template's author name or a title like "output".

## Deployment (GitHub Pages)

`.github/workflows/nextjs.yml` runs on every push to `main`. It installs dependencies with `npm ci`, runs lint and tests, runs `next build` (which writes `./out` because `next.config.mjs` sets `output: "export"`), and uploads `./out` to Pages. The site is served at the domain root, so there's no `basePath`. The workflow no longer asks `configure-pages` to inject Next config. `next.config.mjs` is the single source of truth (static export, trailing slashes, unoptimized images).

Old URLs: `/travel/` redirects to Rewind's place index. Unknown paths get `404.html`.
