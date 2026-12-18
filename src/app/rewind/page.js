import Link from "next/link";
import { getYears, getCountryRoute, memoryHref } from "@/content/index.js";
import YearCover from "@/components/rewind/YearCover";
import RouteSketch from "@/components/rewind/RouteSketch";
import ShufflePick from "@/components/rewind/ShufflePick";
import { og } from "@/components/site/seo";

export const metadata = {
  title: "Rewind",
  description: "Life, so far: places, people and moments Christoffer Tan wants to remember, one page per year.",
  alternates: { canonical: "/rewind/" },
  openGraph: og({ title: "Rewind · Christoffer Tan", description: "Places, people, and moments I want to remember.", url: "/rewind/" }),
};

export default function RewindPage() {
  const years = getYears();
  const countries = getCountryRoute();
  return (
    <main id="main" tabIndex={-1} className="paper flex-1 outline-none">
      <div className="mx-auto max-w-[1080px] px-5 pb-20 sm:px-8">
        <header className="grid items-end gap-6 pb-6 pt-12 sm:pt-16 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="kicker text-garnet-dark">Rewind · {years[years.length - 1]?.year}–{years[0]?.year}</p>
            <h1 className="mt-3 font-display text-[52px] leading-[1] tracking-[-0.02em] text-ink sm:text-[72px]">Life, so far.</h1>
            <p className="mt-4 max-w-[26rem] text-[18px] leading-relaxed text-ink-soft">Three countries, five years, and the people who came along. Written down so I don’t forget.</p>
            <ShufflePick className="mt-6" />
          </div>
          <RouteSketch className="w-full max-w-[520px] justify-self-end" />
        </header>

        <h2 className="sr-only">Years</h2>
        <ol className="divide-y divide-ink/10 border-t border-ink/10">
          {years.map((y, i) => (
            <YearCover key={y.year} y={y} index={i} />
          ))}
        </ol>

        <section aria-labelledby="places-h" className="mt-10 border-t border-ink/10 pt-10">
          <h2 id="places-h" className="font-display text-[30px] text-ink">
            By place
          </h2>
          <p className="mt-1 text-[15px] text-ink-muted">Every place with a memory, grouped by country in the order I first got there.</p>
          <div className="mt-8 space-y-10">
            {countries.map((c) => (
              <section key={c.name} aria-labelledby={`country-${c.places[0].id}`}>
                <h3 id={`country-${c.places[0].id}`} className="flex items-baseline gap-3 border-b border-ink/15 pb-2">
                  <span className="font-display text-[22px] text-ink">{c.name}</span>
                  <span className="font-mono text-[12px] text-garnet-dark">since {c.year}</span>
                </h3>
                <ul className="mt-4 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                  {c.places.map((p) => (
                    <li key={p.id} id={`place-${p.id}`}>
                      <p className="flex items-baseline gap-2">
                        <span className="text-[17px] font-medium text-ink">{p.name}</span>
                        {p.region !== c.name && p.name !== c.name && p.region !== "Europe" && <span className="text-[13px] text-ink-muted">{p.region.replace(/, (Canada|USA|UK|Indonesia)$/, "")}</span>}
                      </p>
                      <ul className="mt-1">
                        {p.memories.map((m) => (
                          <li key={m.id}>
                            <Link href={memoryHref(m)} className="group flex min-h-[36px] items-baseline gap-3 rounded-md text-[15px] text-ink-soft hover:text-ink">
                              <span className="w-11 shrink-0 font-mono text-[13px] text-garnet-dark">{m.year}</span>
                              <span className="underline decoration-ink/15 underline-offset-4 group-hover:decoration-garnet">{m.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
