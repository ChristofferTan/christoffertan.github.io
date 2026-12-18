import { illustrations } from "@/content/illustrations.js";

/*
 * Hand-drawn objects shared by Ask and Rewind. The same id is used for a story and its memory,
 * so a visitor sees the same desk, dishwasher or puck on both sides.
 * Strokes use currentColor (ink); accents use the cobalt/garnet CSS variables.
 */
const ink = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };
const accent = { fill: "none", stroke: "var(--accent, #2F55F4)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };
const wash = { fill: "var(--accent-wash, #E7ECFF)", stroke: "none" };

const drawings = {
  "standing-desk": (
    <>
      <path {...wash} d="M18 30 q42 -3 84 0 l-1 8 q-41 2 -82 0z" />
      <path {...ink} d="M17 30 q43 -2 86 0 M18 37 q41 2 84 0 M17 30 l1 7 M103 30 l-1 7" />
      <path {...ink} d="M36 38 l1 30 M84 38 l-1 30 M30 69 q7 -1 14 0 M77 69 q7 -1 13 0" />
      <path {...ink} d="M37 52 q23 -1 46 0" />
      <path {...accent} d="M48 29 l2 -14 q12 -2 22 0 l1 14 M58 15 l0 -3 M54 12 q4 -1 8 0" />
      <path {...ink} d="M90 29 q2 -6 6 -6 q4 0 5 6" />
      <text x="88" y="19" fontSize="9" fontFamily="var(--font-geist-mono), monospace" fill="var(--accent, #2F55F4)">$</text>
    </>
  ),
  dishwasher: (
    <>
      <path {...wash} d="M38 22 q22 -1 44 0 l0 52 q-22 1 -44 0z" />
      <path {...ink} d="M37 21 q23 -2 46 0 q1 27 0 54 q-23 1 -46 0 q-1 -27 0 -54z" />
      <path {...ink} d="M37 33 q23 1 46 0 M53 27 q7 -1 14 0" />
      <path {...accent} d="M44 45 q16 -1 32 0 M44 54 q16 1 32 0 M44 63 q16 -1 32 0" />
      <circle cx="76" cy="27" r="1.8" fill="currentColor" />
      <path {...ink} d="M14 75 q48 -2 94 0" />
      <path {...ink} d="M92 52 q4 -6 8 0 q-4 6 -8 0 M96 46 l0 -6" />
      <text x="88" y="36" fontSize="9" fontFamily="var(--font-geist-mono), monospace" fill="var(--accent, #2F55F4)">?</text>
    </>
  ),
  "hockey-puck": (
    <>
      <ellipse cx="50" cy="56" rx="22" ry="8" fill="currentColor" opacity="0.88" />
      <path {...ink} d="M28 50 q22 -10 44 0 M28 50 l0 6 M72 50 l0 6" />
      <ellipse cx="50" cy="50" rx="22" ry="8" fill="var(--paper, #F3EEE4)" stroke="currentColor" strokeWidth="2.2" />
      <path {...accent} d="M88 14 q-6 30 -4 50 q1 6 -6 8 l-18 3" />
      <path {...ink} d="M14 72 q8 -3 14 1 M100 76 q6 -2 10 1" opacity="0.6" />
      <path {...accent} d="M18 38 q4 -2 8 0 M14 44 q5 -1 9 1" opacity="0.7" />
    </>
  ),
  "boarding-pass": (
    <>
      <path {...wash} d="M14 26 q46 -3 92 0 l0 40 q-46 3 -92 0z" />
      <path {...ink} d="M13 25 q47 -3 94 0 q1 21 0 42 q-47 3 -94 0 q-1 -21 0 -42z" />
      <path {...ink} d="M80 26 l0 40" strokeDasharray="3 4" />
      <text x="19" y="38" fontSize="7" fontFamily="var(--font-geist-mono), monospace" fill="currentColor">PALEMBANG</text>
      <path {...accent} d="M20 44 q24 -4 50 0 m-4 -3 l4 3 l-4 3" />
      <text x="40" y="54" fontSize="7" fontFamily="var(--font-geist-mono), monospace" fill="currentColor">TORONTO</text>
      <path {...ink} d="M20 61 q8 0 16 0" opacity="0.7" />
      <path {...accent} d="M87 36 l0 22 M91 36 l0 22 M95 36 l0 22 M98 36 l0 22" strokeWidth="1.6" />
    </>
  ),
  notebook: (
    <>
      <path {...wash} d="M32 16 q30 -1 58 1 l-1 60 q-28 1 -57 0z" />
      <path {...ink} d="M31 15 q30 -2 60 1 q1 31 -1 61 q-29 2 -59 0 q-1 -31 0 -62z" />
      <path {...ink} d="M27 22 q4 -2 8 0 M27 32 q4 -2 8 0 M27 42 q4 -2 8 0 M27 52 q4 -2 8 0 M27 62 q4 -2 8 0" />
      <path {...accent} d="M44 30 q18 -1 36 0 M44 40 q14 1 28 0" />
      <path {...ink} d="M44 52 q4 -8 8 0 q4 8 8 0 q4 -8 8 0" opacity="0.8" />
      <text x="70" y="66" fontSize="8" fontFamily="var(--font-geist-mono), monospace" fill="currentColor">x̄, σ</text>
    </>
  ),
  "policy-document": (
    <>
      <path {...wash} d="M34 12 l40 0 l14 14 l0 52 l-54 0z" />
      <path {...ink} d="M33 11 q20 -1 41 1 l14 14 q1 26 0 53 q-27 1 -55 0 q-1 -34 0 -68z M74 12 l0 14 l14 0" />
      <path {...ink} d="M41 32 q12 -1 24 0 M41 40 q18 1 38 0 M41 47 q18 -1 38 0 M41 54 q12 0 24 0" opacity="0.75" />
      <path {...accent} d="M58 68 q6 -8 12 -2 q4 4 12 -4" />
      <circle cx="47" cy="68" r="5" {...accent} />
    </>
  ),
  chalkboard: (
    <>
      <path fill="#2F3A33" d="M14 16 q46 -3 92 0 l0 50 q-46 2 -92 0z" />
      <path {...ink} d="M13 15 q47 -3 94 0 q1 26 0 52 q-47 2 -94 0 q-1 -26 0 -52z" />
      <path fill="none" stroke="#F3EEE4" strokeWidth="1.8" strokeLinecap="round" d="M24 56 q14 0 22 -16 q8 -18 14 -18 q6 0 14 18 q8 16 22 16" />
      <path fill="none" stroke="#F3EEE4" strokeWidth="1.4" strokeLinecap="round" d="M22 58 q38 1 78 0 M60 24 l0 34" opacity="0.6" strokeDasharray="2 3" />
      <path {...accent} stroke="var(--accent-on-dark, #8EA6FF)" d="M28 28 l6 0 M31 25 l0 6" />
      <path {...ink} d="M30 67 l0 8 M90 67 l0 8 M70 70 q6 -1 12 0" />
    </>
  ),
  skyline: (
    <>
      <path {...ink} d="M8 72 q52 -2 104 0" />
      <path {...ink} d="M14 72 l0 -18 l8 0 l0 18 M24 72 l0 -26 l9 0 l0 26 M36 72 l0 -14 l7 0 l0 14" />
      <path {...accent} d="M54 72 l1 -40 M51 34 q4 -6 8 0 q-4 5 -8 0 M55 28 l0 -14" />
      <path {...ink} d="M64 72 l0 -30 l10 0 l0 30 M76 72 l0 -22 l8 0 l0 22 M86 72 l0 -34 l9 -4 l0 38 M98 72 l0 -16 l8 0 l0 16" />
      <path {...ink} d="M14 80 q6 -2 12 0 q6 2 12 0 M60 82 q6 -2 12 0 q6 2 12 0" opacity="0.5" />
    </>
  ),
  tassel: (
    <>
      <path {...wash} d="M20 34 l40 -16 l40 16 l-40 16z" />
      <path {...ink} d="M19 34 q20 -9 41 -17 q20 8 41 17 q-20 8 -41 17 q-21 -8 -41 -17z" />
      <path {...ink} d="M36 41 l0 16 q24 10 48 0 l0 -16" />
      <path {...accent} d="M60 34 q16 2 26 8 l0 18" />
      <path {...accent} d="M82 60 l-2 14 M84 60 l0 15 M86 60 l2 14 M80 60 q4 -2 8 0" strokeWidth="1.8" />
      <circle cx="60" cy="34" r="2.4" fill="currentColor" />
    </>
  ),
  route: (
    <>
      <path {...accent} d="M18 62 q16 -30 40 -18 q22 12 44 -22" strokeDasharray="0.1 5.5" strokeWidth="3" />
      <circle cx="18" cy="62" r="5" {...ink} />
      <circle cx="102" cy="22" r="5" fill="var(--accent, #2F55F4)" />
      <path {...ink} d="M102 22 l0 -12 q6 2 10 0 l0 6 q-4 2 -10 0" />
      <text x="8" y="80" fontSize="8" fontFamily="var(--font-geist-mono), monospace" fill="currentColor">TORONTO</text>
      <text x="74" y="40" fontSize="8" fontFamily="var(--font-geist-mono), monospace" fill="currentColor">CAMBRIDGE</text>
    </>
  ),
  "price-tag": (
    <>
      <path {...wash} d="M30 30 l34 -12 l36 36 l-30 30 l-36 -36z" />
      <path {...ink} d="M29 30 q17 -6 35 -13 q18 18 37 37 q-15 15 -31 31 q-18 -18 -37 -37 q-2 -9 -4 -18z" />
      <circle cx="44" cy="32" r="4" {...ink} />
      <path {...ink} d="M44 28 q-10 -14 -24 -10" />
      <text x="56" y="60" fontSize="16" fontFamily="var(--font-geist-mono), monospace" fill="var(--accent, #2F55F4)" transform="rotate(45 64 56)">%</text>
    </>
  ),
  "power-line": (
    <>
      <path {...ink} d="M46 80 l12 -62 l12 62 M50 60 l16 0 M53 44 l10 0 M48 70 l20 -26 M68 70 l-20 -26" />
      <path {...ink} d="M36 28 q22 -2 44 0 M40 36 q18 -1 36 0" />
      <path {...accent} d="M8 30 q14 8 28 -2 M80 28 q16 10 32 2" />
      <path {...accent} d="M94 50 l-8 12 l8 0 l-6 12" />
      <path {...ink} d="M8 80 q52 -2 104 0" opacity="0.6" />
    </>
  ),
};

/**
 * @param {{ id: string, className?: string, decorative?: boolean, tone?: "cobalt" | "garnet" }} props
 */
export default function Illustration({ id, className = "", decorative = false, tone = "cobalt" }) {
  const drawing = drawings[id];
  if (!drawing) return null;
  const style =
    tone === "garnet"
      ? { "--accent": "#A3123A", "--accent-wash": "#F6E2E8" }
      : { "--accent": "#2F55F4", "--accent-wash": "#E7ECFF" };
  return (
    <svg
      viewBox="0 0 120 90"
      className={className}
      style={style}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : illustrations[id]}
      focusable="false"
    >
      {drawing}
    </svg>
  );
}
