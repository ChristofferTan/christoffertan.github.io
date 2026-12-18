import Link from "next/link";
import Illustration from "@/components/illustrations/Illustration";
import { placeById } from "@/content/index.js";

/*
 * Album covers for /rewind/. Each style is a different paper object (ticket, notebook page,
 * stacked documents, sketchbook, contact sheet) so the years don't read as identical cards.
 */

/** A chosen photo as a taped-down print, with the year written on the border. Decorative: the link says where it goes. */
function PhotoPrint({ y }) {
  const p = y.coverPhoto;
  const ratio = Math.min(1.5, Math.max(0.8, p.width / p.height));
  return (
    <div className="relative mx-auto w-[260px] -rotate-[2deg] bg-white p-3 pb-10 shadow-[0_10px_30px_-14px_rgb(22_24_29/0.5)] transition-transform duration-300 group-hover:rotate-0 sm:w-[290px]">
      <span className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rotate-[2deg] bg-garnet/20" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.thumb || p.src} alt="" width={p.width} height={p.height} loading="lazy" style={{ aspectRatio: ratio }} className="w-full object-cover" />
      <p className="absolute bottom-2.5 right-4 font-mono text-[12px] tracking-[0.12em] text-garnet-dark">{y.year}</p>
    </div>
  );
}

export function Artifact({ y }) {
  if (y.coverPhoto) return <PhotoPrint y={y} />;
  const style = y.cover?.style || "sketch";
  const ill = y.cover?.illustration;
  if (style === "contact") {
    const frames = y.memories.filter((m) => m.illustration).slice(0, 4);
    return (
      <div className="rotate-[1.2deg] bg-[#232120] p-3 pb-2 shadow-[0_10px_30px_-14px_rgb(22_24_29/0.5)]">
        <div className="grid grid-cols-2 gap-2">
          {frames.map((m, i) => (
            <div key={m.id} className="bg-paper p-1">
              <Illustration id={m.illustration} decorative tone="garnet" className="h-[72px] w-full text-ink sm:h-[84px]" />
              <p className="mt-0.5 font-mono text-[9px] text-ink-muted">{String(i + 1).padStart(2, "0")}A</p>
            </div>
          ))}
        </div>
        <p className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-[#E8C07A]">{y.year} · CONTACT SHEET</p>
      </div>
    );
  }
  if (style === "ticket") {
    return (
      <div className="relative">
        <div className="absolute -right-3 top-4 h-full w-full rotate-[4deg] rounded-md border border-dashed border-garnet/60 bg-garnet-wash" aria-hidden="true" />
        <div className="relative -rotate-[2deg] rounded-md border border-line-strong bg-white p-4 shadow-[0_8px_24px_-14px_rgb(22_24_29/0.4)]">
          <Illustration id={ill} decorative tone="garnet" className="h-36 w-full text-ink" />
        </div>
      </div>
    );
  }
  if (style === "notebook") {
    return (
      <div className="ruled relative rotate-[1.5deg] rounded-sm border border-line-strong bg-[#FFFDF8] p-4 pl-10 shadow-[0_8px_24px_-16px_rgb(22_24_29/0.4)]">
        <span className="absolute inset-y-0 left-6 w-px bg-garnet/50" aria-hidden="true" />
        <Illustration id={ill} decorative className="h-36 w-full text-ink" />
      </div>
    );
  }
  if (style === "document") {
    return (
      <div className="relative">
        <div className="absolute inset-0 -rotate-[3deg] rounded-sm border border-line bg-white" aria-hidden="true" />
        <div className="absolute inset-0 rotate-[2deg] rounded-sm border border-line bg-[#FFFDF8]" aria-hidden="true" />
        <div className="relative rounded-sm border border-line-strong bg-white p-4 shadow-[0_8px_24px_-16px_rgb(22_24_29/0.4)]">
          <Illustration id={ill} decorative className="h-36 w-full text-ink" />
        </div>
      </div>
    );
  }
  // sketch
  return (
    <div className="relative -rotate-[1.5deg] bg-[#FFFDF8] p-4 shadow-[0_8px_24px_-16px_rgb(22_24_29/0.4)]">
      <span className="absolute -top-2 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-3deg] bg-garnet/25" aria-hidden="true" />
      <div className="flex items-end gap-2">
        <Illustration id={ill} decorative className="h-32 w-1/2 text-ink" />
        {y.memories.find((m) => m.illustration && m.illustration !== ill) && (
          <Illustration id={y.memories.find((m) => m.illustration && m.illustration !== ill).illustration} decorative tone="garnet" className="h-32 w-1/2 text-ink" />
        )}
      </div>
    </div>
  );
}

export default function YearCover({ y, index }) {
  const flip = index % 2 === 1;
  const places = y.places.map((id) => placeById[id]?.name).filter(Boolean);
  return (
    <li>
      <Link
        href={`/rewind/${y.year}/`}
        className={`group grid items-center gap-6 rounded-3xl px-1 py-8 sm:gap-10 sm:py-12 md:grid-cols-[1.15fr_1fr] ${flip ? "md:[&>*:first-child]:order-2" : ""}`}
      >
        <div>
          <p className="font-display text-[88px] leading-[0.85] tracking-[-0.04em] text-ink transition-colors duration-200 group-hover:text-garnet-dark sm:text-[132px]" aria-hidden="true">
            {y.year}
          </p>
          <h2 className="mt-4 text-[22px] font-medium tracking-tight text-ink">
            <span className="sr-only">{y.year}: </span>
            {y.title}
          </h2>
          {y.intro && <p className="mt-2 max-w-[30rem] text-[16px] leading-relaxed text-ink-soft">{y.intro}</p>}
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted">
            <span>{places.join(" · ")}</span>
            <span aria-hidden="true">·</span>
            <span>
              {y.memories.length} {y.memories.length === 1 ? "memory" : "memories"}
            </span>
            <span className="text-garnet-dark transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
              Open →
            </span>
          </p>
        </div>
        <div className="mx-auto w-full max-w-[340px]">
          <Artifact y={y} />
        </div>
      </Link>
    </li>
  );
}
