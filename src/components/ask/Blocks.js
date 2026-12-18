/*
 * Structured lists inside answers, built from the shared content modules.
 * Everything here is reachable without typing (via the rail, drawer and /ask/<slug>/ pages).
 */
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Mail, FileText } from "lucide-react";
import {
  featuredProjects,
  earlierProjects,
  experience,
  education,
  skillGroups,
  profile,
  getCountryRoute,
  getYears,
  getTopic,
} from "@/content/index.js";
import Illustration from "@/components/illustrations/Illustration";

function RowLink({ href, children }) {
  return (
    <Link href={href} className="group flex items-start gap-4 rounded-xl px-2 py-3 transition-colors duration-150 hover:bg-white/70 sm:px-3">
      {children}
      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cobalt" aria-hidden="true" />
    </Link>
  );
}

function Featured({ limit }) {
  const items = limit ? featuredProjects.slice(0, limit) : featuredProjects;
  return (
    <ul className="-mx-2 divide-y divide-line sm:-mx-3">
      {items.map((p) => (
        <li key={p.id}>
          <RowLink href={`/ask/${p.story}/`}>
            <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded-lg border border-line bg-ivory">
              {p.illustration ? (
                <Illustration id={p.illustration} decorative className="h-10 w-12 text-ink" />
              ) : (
                <span className="font-mono text-xs text-ink-muted" aria-hidden="true">
                  {p.title.slice(0, 2)}
                </span>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-medium text-ink">{p.title}</span>
              <span className="block text-[15px] text-ink-soft">{p.hook}</span>
              <span className="mt-1 block font-mono text-[12px] text-ink-muted">
                {p.context}
                {p.result ? ` · ${p.result}` : ""}
              </span>
            </span>
          </RowLink>
        </li>
      ))}
    </ul>
  );
}

function Earlier() {
  const groups = ["Software", "Data"];
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <section key={g} aria-label={`Earlier ${g.toLowerCase()} projects`}>
          <h3 className="kicker mb-2">{g}</h3>
          <ul className="divide-y divide-line border-y border-line">
            {earlierProjects
              .filter((p) => p.kind === g)
              .map((p) => (
                <li key={p.id} className="flex gap-4 py-3">
                  {p.image && (
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      width={p.image.width}
                      height={p.image.height}
                      loading="lazy"
                      className="h-14 w-20 shrink-0 rounded-md border border-line object-cover"
                      sizes="80px"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-medium text-ink">{p.title}</p>
                    <p className="text-[14px] leading-snug text-ink-soft">{p.summary}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 text-[13px] text-ink-muted">
                      <span>{p.tools.slice(0, 4).join(" · ")}</span>
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} className="link inline-flex min-h-[32px] items-center gap-0.5" target="_blank" rel="noopener noreferrer">
                          {l.label}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ))}
                    </p>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Experience({ compact = false, exclude = [] }) {
  return (
    <ol className="-mx-2 divide-y divide-line sm:-mx-3">
      {experience.filter((e) => !exclude.includes(e.id)).map((e) => (
        <li key={e.id}>
          <RowLink href={`/ask/${e.story}/`}>
            <span className="w-[92px] shrink-0 pt-0.5 font-mono text-[12px] leading-5 text-ink-muted sm:w-[110px]">{e.period}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-medium text-ink">{e.role}</span>
              <span className="block text-[15px] text-ink-soft">
                {e.org} · {e.place}
              </span>
              {!compact && e.hook && <span className="mt-1 block text-[14px] leading-snug text-ink-muted">{e.hook}</span>}
            </span>
          </RowLink>
        </li>
      ))}
    </ol>
  );
}

function Education() {
  return (
    <ul className="space-y-4">
      {education.map((ed) => (
        <li key={ed.id} className="rounded-[8px] border border-line bg-white/80 p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <p className="text-[17px] font-medium text-ink">{ed.school}</p>
            <p className="font-mono text-[12px] text-ink-muted">{ed.period}</p>
          </div>
          <p className="text-[15px] text-ink-soft">
            {ed.degree} · {ed.place}
          </p>
          {ed.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[14px] leading-snug text-ink-soft">
              {ed.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cobalt" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
          {ed.courses.length > 0 && <TagRow label="Courses" items={ed.courses} />}
          {ed.clubs.length > 0 && <TagRow label="Clubs" items={ed.clubs} />}
        </li>
      ))}
    </ul>
  );
}

function TagRow({ label, items }) {
  return (
    <div className="mt-3 grid gap-1.5 sm:grid-cols-[72px_1fr] sm:gap-3">
      <p className="kicker pt-1">{label}</p>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((x) => (
          <li key={x} className="rounded-full border border-line bg-ivory px-2.5 py-0.5 text-[13px] text-ink-soft">
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Skills() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {skillGroups.map((g) => (
        <section key={g.id} aria-labelledby={`skills-${g.id}`} className="rounded-[8px] border border-line bg-white/80 p-4">
          <h3 id={`skills-${g.id}`} className="text-[15px] font-medium text-ink">
            {g.label}
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {g.skills.map((x) => (
              <li key={x} className="rounded-full border border-line bg-ivory px-2.5 py-0.5 text-[13px] text-ink-soft">
                {x}
              </li>
            ))}
          </ul>
          {g.evidence.length > 0 && (
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
              See it in{" "}
              {g.evidence.map((id, k) => (
                <span key={id}>
                  {k > 0 && (k === g.evidence.length - 1 ? " and " : ", ")}
                  <Link href={`/ask/${id}/`} className="link">
                    {getTopic(id).title}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </section>
      ))}
    </div>
  );
}

function Contact() {
  return (
    <div className="flex flex-wrap gap-2">
      <a href={`mailto:${profile.email}`} className="btn-primary">
        <Mail className="h-4 w-4" aria-hidden="true" /> {profile.email}
      </a>
      <a href={profile.github} className="btn-quiet">
        GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <a href={profile.linkedin} className="btn-quiet">
        LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <Link href="/resume/" className="btn-quiet">
        <FileText className="h-4 w-4" aria-hidden="true" /> Résumé
      </Link>
    </div>
  );
}

function Resume() {
  return (
    <div className="flex flex-wrap gap-2">
      <Link href="/resume/" className="btn-primary">
        <FileText className="h-4 w-4" aria-hidden="true" /> Open résumé
      </Link>
      <a href={profile.resumePdf} download className="btn-quiet">
        Download PDF
      </a>
    </div>
  );
}

function Places() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {getCountryRoute().map((c) => (
        <li key={c.name} className="py-3">
          <p className="text-[16px] font-medium text-ink">{c.name}</p>
          <ul className="mt-1 flex flex-wrap gap-x-1 gap-y-0.5">
            {c.places.map((p) => (
              <li key={p.id}>
                <Link href={`/rewind/${p.years[0]}/#${p.memories[0].id}`} className="inline-flex min-h-[36px] items-baseline gap-1.5 rounded-full px-2 text-[15px] text-ink-soft hover:bg-garnet-wash hover:text-ink">
                  {p.name}
                  <span className="font-mono text-[12px] text-garnet-dark">{p.years.join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function Years() {
  return (
    <ul className="flex flex-wrap gap-2">
      {getYears().map((y) => (
        <li key={y.year}>
          <Link href={`/rewind/${y.year}/`} className="group inline-flex min-h-[44px] items-baseline gap-2 rounded-xl border border-line bg-paper/60 px-3 py-2 hover:border-garnet/60">
            <span className="font-display text-[20px] text-ink">{y.year}</span>
            <span className="text-[13px] text-ink-muted">{y.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Blocks({ kind }) {
  const body = {
    work: (
      <>
        <Featured limit={3} />
        <div className="mt-4">
          <Experience compact exclude={featuredProjects.slice(0, 3).map((p) => p.id)} />
        </div>
      </>
    ),
    projects: (
      <>
        <Featured />
        <h3 className="mb-3 mt-8 font-display text-[22px] text-ink" id="earlier-work">
          Earlier work
        </h3>
        <Earlier />
      </>
    ),
    earlier: <Earlier />,
    experience: <Experience />,
    education: <Education />,
    skills: <Skills />,
    contact: <Contact />,
    resume: <Resume />,
    places: <Places />,
    years: <Years />,
  }[kind];
  if (!body) return null;
  return <div className="mt-5">{body}</div>;
}
