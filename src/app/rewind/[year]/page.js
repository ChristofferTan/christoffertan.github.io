import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getYears, getYear, getTopic, placeById, memoryDateLabel, memoryPlaceLabel } from "@/content/index.js";
import Illustration from "@/components/illustrations/Illustration";
import PhotoGallery from "@/components/rewind/PhotoGallery";
import CoverPhoto from "@/components/rewind/CoverPhoto";
import HighlightBox from "@/components/rewind/HighlightBox";
import YearKeys from "@/components/rewind/YearKeys";
import { Artifact } from "@/components/rewind/YearCover";
import Squiggle from "@/components/site/Squiggle";
import { og } from "@/components/site/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getYears().map((y) => ({ year: String(y.year) }));
}

export async function generateMetadata({ params }) {
  const { year } = await params;
  const y = getYear(year);
  if (!y) return {};
  const description = y.intro || `${y.year}: ${y.title}.`;
  return {
    title: `${y.year} · Rewind`,
    description,
    alternates: { canonical: `/rewind/${y.year}/` },
    openGraph: og({ title: `${y.year}: ${y.title} · Christoffer Tan`, description, url: `/rewind/${y.year}/` }),
  };
}

function YearNav({ older, newer, position }) {
  return (
    <nav aria-label={`Years (${position})`} className="flex items-center justify-between gap-3 text-[15px]">
      {older ? (
        <Link href={`/rewind/${older.year}/`} rel="prev" className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 text-ink-soft hover:bg-white/60 hover:text-ink">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono">{older.year}</span>
          <span className="sr-only">: {older.title}</span>
        </Link>
      ) : (
        <span />
      )}
      <Link href="/rewind/" className="inline-flex min-h-[44px] items-center rounded-full px-3 text-ink-muted hover:text-ink">
        All years
      </Link>
      {newer ? (
        <Link href={`/rewind/${newer.year}/`} rel="next" className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 text-ink-soft hover:bg-white/60 hover:text-ink">
          <span className="font-mono">{newer.year}</span>
          <span className="sr-only">: {newer.title}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

/*
 * The picture beside a memory: the first photo as a print, else its drawing, else a postcard
 * with the place name. The cover opens the same viewer as the thumbnails.
 */
function MemoryVisual({ m, i }) {
  const tilt = i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]";
  const cover = m.photos?.[0];
  if (cover) {
    return <CoverPhoto memoryId={m.id} photo={cover} count={m.photos.length} tilt={tilt} />;
  }
  if (m.illustration) {
    return (
      <div className={`mx-auto w-[200px] bg-[#FFFDF8] p-3 shadow-[0_6px_20px_-12px_rgb(22_24_29/0.45)] md:mx-0 ${tilt}`}>
        <Illustration id={m.illustration} tone="garnet" className="h-[130px] w-full text-ink" />
      </div>
    );
  }
  const label = m.card || placeById[m.places[0]]?.name || "";
  return (
    <div aria-hidden="true" className={`mx-auto flex h-[150px] w-[200px] flex-col justify-between border border-ink/10 bg-[#FFFDF8] p-4 outline outline-1 outline-offset-[-7px] outline-garnet/25 shadow-[0_6px_20px_-12px_rgb(22_24_29/0.45)] md:mx-0 ${tilt}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-garnet-dark">{memoryDateLabel(m)}</span>
      <span className={`font-display leading-[0.95] text-ink ${label.length > 12 ? "text-[24px]" : "text-[30px]"}`}>{label}</span>
      <Squiggle className="h-2.5 w-20" color="#2F55F4" width={2} />
    </div>
  );
}

function Memory({ m, i }) {
  const story = m.relatedStory ? getTopic(m.relatedStory) : null;
  const paragraphs = Array.isArray(m.story) ? m.story : m.story ? [m.story] : [];
  const flip = i % 2 === 1;
  return (
    <li id={m.id} className="scroll-mt-[calc(var(--header-h)+24px)] py-10 sm:py-14">
      <article aria-labelledby={`${m.id}-h`} className={`grid items-start gap-6 sm:gap-10 ${flip ? "md:grid-cols-[1fr_220px] md:[&>*:first-child]:order-2" : "md:grid-cols-[220px_1fr]"}`}>
        <MemoryVisual m={m} i={i} />
        <div>
          <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-garnet-dark">
            <time>{memoryDateLabel(m, { long: true })}</time>
            <span className="mx-2 text-ink-muted" aria-hidden="true">·</span>
            <span className="text-ink-muted">{memoryPlaceLabel(m)}</span>
          </p>
          <h2 id={`${m.id}-h`} className="mt-2 font-display text-[32px] leading-tight tracking-[-0.01em] text-ink sm:text-[38px]">
            <a href={`#${m.id}`} className="hover:underline hover:decoration-garnet/50 hover:underline-offset-8">
              {m.title}
            </a>
          </h2>
          <p className="mt-3 max-w-[36rem] text-[17px] leading-relaxed text-ink-soft">{m.caption}</p>
          {paragraphs.map((p, k) => (
            <p key={k} className="mt-3 max-w-[36rem] text-[17px] leading-relaxed text-ink">
              {p}
            </p>
          ))}
          <PhotoGallery photos={m.photos} title={m.title} memoryId={m.id} />
          {m.highlight && <HighlightBox highlight={m.highlight} />}
          {m.song && (
            <p className="mt-4 text-[15px] text-ink-soft">
              <span className="kicker mr-2">On repeat</span>
              <a href={m.song.href} className="link" target="_blank" rel="noopener noreferrer">
                {m.song.title} — {m.song.artist}
              </a>
            </p>
          )}
          {story && (
            <Link href={`/ask/${story.id}/`} className="group mt-5 inline-flex min-h-[44px] items-center gap-3 rounded-[6px] border-[1.5px] border-ink bg-white py-1.5 pl-2 pr-4 text-[15px] text-ink transition-colors duration-200 hover:border-cobalt hover:text-cobalt-dark">
              {story.illustration && (
                <span className="flex h-8 w-10 items-center justify-center rounded-full bg-cobalt-wash">
                  <Illustration id={story.illustration} decorative className="h-6 w-8 text-ink" />
                </span>
              )}
              <span>
                {story.demo ? "Play the story on Ask" : "The story on Ask"}
                <span className="text-ink-muted">: {story.title}</span>
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    </li>
  );
}

function Extras({ y }) {
  const has = y.stats.length || y.songs.length || y.lessons.length || y.reflection || y.postcards.length;
  if (!has) return null;
  return (
    <section aria-label={`More from ${y.year}`} className="mt-6 grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-2">
      {y.stats.length > 0 && (
        <div>
          <h2 className="kicker mb-3">The year in numbers</h2>
          <dl className="grid grid-cols-2 gap-4">
            {y.stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-[34px] text-ink">{s.value}</dd>
                <dt className="text-[14px] text-ink-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      )}
      {y.songs.length > 0 && (
        <div>
          <h2 className="kicker mb-3">Songs from that year</h2>
          <ul className="space-y-1">
            {y.songs.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="link inline-flex min-h-[40px] items-center gap-1 text-[15px]" target="_blank" rel="noopener noreferrer">
                  {s.title} — {s.artist} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {y.lessons.length > 0 && (
        <div>
          <h2 className="kicker mb-3">Lessons</h2>
          <ul className="list-disc space-y-1 pl-5 text-[16px] text-ink-soft">
            {y.lessons.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      )}
      {y.postcards.length > 0 && (
        <div>
          <h2 className="kicker mb-3">Postcards</h2>
          <ul className="space-y-3">
            {y.postcards.map((p, k) => (
              <li key={k} className="border border-dashed border-garnet/50 bg-[#FFFDF8] p-4 text-[15px] text-ink-soft">
                <p className="font-mono text-[12px] uppercase text-garnet-dark">{placeById[p.place]?.name}</p>
                <p className="mt-1">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {y.reflection && (
        <blockquote className="md:col-span-2">
          <h2 className="kicker mb-3">Looking back</h2>
          <p className="max-w-[40rem] font-display text-[22px] leading-relaxed text-ink">{y.reflection}</p>
        </blockquote>
      )}
    </section>
  );
}

export default async function YearPage({ params }) {
  const { year } = await params;
  const y = getYear(year);
  if (!y) notFound();
  const all = getYears(); // newest first
  const idx = all.findIndex((x) => x.year === y.year);
  const newer = all[idx - 1] || null;
  const older = all[idx + 1] || null;
  const places = y.places.map((id) => placeById[id]?.name).filter(Boolean);

  return (
    <main id="main" tabIndex={-1} className="paper flex-1 outline-none">
      <YearKeys prev={older?.year} next={newer?.year} />
      <div className="mx-auto max-w-[1000px] px-5 pb-16 sm:px-8">
        <div className="pt-4">
          <YearNav older={older} newer={newer} position="top" />
        </div>

        <header className="grid items-center gap-8 pb-6 pt-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="font-display text-[104px] leading-[0.82] tracking-[-0.045em] text-ink sm:text-[168px]">
              {y.year}
              <span className="sr-only">: {y.title}</span>
            </h1>
            <Squiggle className="mt-3 h-3 w-40" color="#A3123A" width={2.6} />
            <p className="mt-4 text-[24px] font-medium tracking-tight text-ink" aria-hidden="true">
              {y.title}
            </p>
            <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.1em] text-ink-muted">{places.join(" · ")}</p>
          </div>
          {/* A year with one memory stays typographic, so the same drawing isn't shown twice. */}
          {y.cover?.illustration && y.memories.length > 1 && (
            <div className="mx-auto w-full max-w-[320px]">
              <Artifact y={y} />
            </div>
          )}
        </header>

        {y.intro && <p className="max-w-[40rem] border-l-2 border-garnet/50 pl-4 text-[19px] leading-relaxed text-ink">{y.intro}</p>}

        <ol className="mt-4 divide-y divide-ink/10">
          {y.memories.map((m, i) => (
            <Memory key={m.id} m={m} i={i} />
          ))}
        </ol>

        <Extras y={y} />

        <div className="mt-10 border-t border-ink/10 pt-4">
          <YearNav older={older} newer={newer} position="bottom" />
          <p className="mt-1 hidden text-center text-[13px] text-ink-muted sm:block">Tip: use the ← and → keys to move between years.</p>
        </div>
      </div>
    </main>
  );
}
