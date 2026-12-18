/*
 * Renders one authored answer. No hooks, so it works both inside the client conversation
 * (mode="button": follow-ups append to the conversation) and on static /ask/<slug>/ pages
 * (mode="link": follow-ups are ordinary links).
 */
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight, Link2 } from "lucide-react";
import { getTopic, primaryMemoryForTopic, memoryDateLabel, memoryHref, memoryPlaceLabel, refLabel, parseRef } from "@/content/index.js";
import Illustration from "@/components/illustrations/Illustration";
import Blocks from "./Blocks";
import NegotiationDemo from "@/components/demos/NegotiationDemo";
import KitchenDemo from "@/components/demos/KitchenDemo";
import ScoutingDemo from "@/components/demos/ScoutingDemo";

const DEMOS = { negotiation: NegotiationDemo, kitchen: KitchenDemo, scouting: ScoutingDemo };

function Heading({ level = 2, className, children, id }) {
  const Tag = `h${level}`;
  return (
    <Tag id={id} tabIndex={-1} className={className}>
      {children}
    </Tag>
  );
}

function Paragraphs({ items, className = "" }) {
  return (
    <div className={`prose-answer text-[17px] leading-[1.65] text-ink ${className}`}>
      {items.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function MemoryLink({ topic, prominent = false }) {
  const m = primaryMemoryForTopic(topic.id);
  if (!m) return null;
  const label = topic.demo || topic.kicker ? "Behind the project" : "In Rewind";
  return (
    <Link
      href={memoryHref(m)}
      className={`group flex items-center gap-4 rounded-[10px] border-[1.5px] border-ink bg-paper/70 p-3 pr-4 transition-colors duration-200 hover:border-garnet/60 hover:bg-paper ${prominent ? "sm:p-4" : ""}`}
    >
      {m.illustration && (
        <span className="flex h-14 w-[72px] shrink-0 items-center justify-center rounded-xl bg-ivory">
          <Illustration id={m.illustration} tone="garnet" decorative className="h-12 w-16" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium text-ink">
          {label} <span aria-hidden="true">→</span> <span className="font-mono text-[14px] text-garnet-dark">{memoryDateLabel(m, { long: true })}</span>
        </span>
        <span className="mt-0.5 block truncate text-sm text-ink-muted">
          {m.title} · {memoryPlaceLabel(m)}
        </span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

// Used to top up the chips when the authored follow-ups have all been answered already.
const BACKUP = ["work", "journey", "outside-work", "contact"];

/**
 * Up to three questions to ask next. `exclude` holds refs already answered in this conversation
 * (and the answer itself), so a chip never offers something the visitor has just read.
 */
export function pickFollowUps(refs, exclude = new Set()) {
  const out = [];
  for (const r of [...refs, ...BACKUP]) {
    if (out.length === 3) break;
    if (!exclude.has(r) && !out.includes(r)) out.push(r);
  }
  return out;
}

export function FollowUps({ refs, mode, onAsk, label = "You could also ask" }) {
  if (!refs?.length) return null;
  return (
    <div className="mt-6">
      <p className="kicker mb-2">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {refs.map((ref) => {
          const { id, facet } = parseRef(ref);
          const text = refLabel(ref);
          return (
            <li key={ref}>
              {mode === "button" ? (
                <button type="button" className="chip" onClick={() => onAsk?.(ref)}>
                  {text}
                </button>
              ) : (
                <Link className="chip" href={facet ? `/ask/${id}/#${facet}` : `/ask/${id}/`}>
                  {text}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Details({ topic, anchors }) {
  const items = [...(topic.details || [])];
  if (!items.length && !topic.tools?.length && !topic.links?.length) return null;
  return (
    <div className="mt-6 divide-y divide-line border-y border-line">
      {items.map((d) => {
        const anchor = anchors ? d.facet : undefined;
        return (
          <details key={d.title} className="details-row group scroll-mt-[calc(var(--header-h)+16px)]" id={anchor}>
            <summary>
              {d.title}
              <ChevronRight className="chev h-4 w-4 text-ink-muted" aria-hidden="true" />
            </summary>
            <div className="pb-4 text-[16px] leading-relaxed text-ink-soft">
              {d.body.map((p, i) => (
                <p key={i} className={i ? "mt-2" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </details>
        );
      })}
      {(topic.tools?.length > 0 || topic.links?.length > 0) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-sm text-ink-muted">
          {topic.tools?.length > 0 && (
            <p>
              Built with {topic.tools.join(", ")}
            </p>
          )}
          {topic.links?.map((l) => (
            <a key={l.href} href={l.href} className="link inline-flex min-h-[44px] items-center gap-1" rel="noopener noreferrer" target="_blank">
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * @param {{ topicId: string, facet?: string|null, mode?: "button"|"link", onAsk?: Function, headingLevel?: number, headingId?: string, showPermalink?: boolean, seen?: Set<string> }} props
 * `seen`: refs already answered in the conversation, left out of the follow-up chips.
 */
export default function AnswerView({ topicId, facet = null, mode = "link", onAsk, headingLevel = 2, headingId, showPermalink = mode === "button", seen }) {
  const topic = getTopic(topicId);
  if (!topic) return null;

  if (facet && topic.facets?.[facet]) {
    const f = topic.facets[facet];
    // After a short answer, the obvious next step is the whole story, then the topic's usual follow-ups.
    const followUps = pickFollowUps([topic.id, ...topic.followUps], new Set([...(seen || []), `${topic.id}#${facet}`]));
    return (
      <div>
        <p className="kicker">{topic.title}</p>
        <Heading level={headingLevel} id={headingId} className="sr-only">
          {f.question}
        </Heading>
        <Paragraphs items={f.text} className="mt-2" />
        {facet === "memory" ? (
          <div className="mt-4">
            <MemoryLink topic={topic} prominent />
          </div>
        ) : null}
        {mode === "link" && (
          <p className="mt-4">
            <Link href={`/ask/${topic.id}/`} className="link inline-flex min-h-[44px] items-center gap-1 text-[15px]">
              Read the whole story <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        )}
        <FollowUps refs={mode === "link" ? followUps.filter((r) => r !== topic.id) : followUps} mode={mode} onAsk={onAsk} />
      </div>
    );
  }

  const Demo = topic.demo ? DEMOS[topic.demo] : null;
  return (
    <div>
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          {topic.kicker && <p className="kicker mb-1.5">{topic.kicker}</p>}
          <Heading level={headingLevel} id={headingId} className="font-display text-[24px] leading-[1.2] text-ink outline-none sm:text-[28px]">
            {topic.title}
          </Heading>
        </div>
        {topic.illustration && (
          <Illustration id={topic.illustration} decorative className="hidden h-16 w-20 shrink-0 text-ink sm:block" />
        )}
      </div>

      {topic.opening && <p className="mt-4 text-[19px] leading-[1.55] text-ink">{topic.opening}</p>}
      {Demo && (
        <div className="mt-5">
          <Demo />
        </div>
      )}

      <Paragraphs items={topic.summary} className={topic.opening ? "mt-6" : "mt-3"} />
      {topic.block && <Blocks kind={topic.block} mode={mode} />}
      <Details topic={topic} anchors={mode === "link"} />

      {topic.memory && (
        <div className="mt-6 scroll-mt-[calc(var(--header-h)+16px)]" id={mode === "link" ? "memory" : undefined}>
          <MemoryLink topic={topic} />
        </div>
      )}

      <FollowUps refs={pickFollowUps(topic.followUps, new Set([...(seen || []), topic.id]))} mode={mode} onAsk={onAsk} />

      {showPermalink && (
        <p className="mt-4">
          <Link href={`/ask/${topic.id}/`} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-ink-muted hover:text-ink">
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" /> Link to this answer
          </Link>
        </p>
      )}
    </div>
  );
}
