import { homes } from "@/content/index.js";
import Flag from "@/components/site/Flag";

const SHORT = { "United States": "USA" };
const span = (h) => (h.from && h.until ? `${h.from}–${h.until}` : h.until ? `until ${h.until}` : `since ${h.from}`);

/**
 * The header squiggle, grown into a route through the countries I've lived in.
 * Schematic (left to right in time), not a map. Trips live in the year pages, not here.
 */
export default function RouteSketch({ className = "" }) {
  const pts = homes;
  if (pts.length < 2) return null;
  const W = 520;
  const H = 180;
  const pad = 70;
  const step = (W - pad * 2) / (pts.length - 1);
  const coords = pts.map((p, i) => [pad + i * step, i % 2 ? 70 : 104]);
  let d = `M ${coords[0][0]} ${coords[0][1]}`;
  for (let i = 1; i < coords.length; i++) {
    const [px, py] = coords[i - 1];
    const [x, y] = coords[i];
    const c1 = [px + step * 0.35, py + (i % 2 ? 40 : -36)];
    const c2 = [x - step * 0.4, y + (i % 2 ? -42 : 36)];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${x} ${y}`;
  }
  const label = pts.map((h) => `${h.country} (${span(h)})`).join(", then ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={`Where I’ve lived: ${label}.`}>
      <path d={d} fill="none" stroke="#2F55F4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="route-draw" style={{ "--len": 700 }} />
      {pts.map((h, i) => {
        const [x, y] = coords[i];
        const last = i === pts.length - 1;
        const below = i % 2 === 0;
        // flag + country + years, stacked above or below the dot
        const top = below ? y + 16 : y - 62;
        return (
          <g key={h.country}>
            <circle cx={x} cy={y} r={last ? 6 : 4.5} fill={last ? "#2F55F4" : "#F4F5F2"} stroke="#16181D" strokeWidth="1.8" />
            <Flag country={h.flag} x={x - 12} y={top} width="24" height="16" className="" />
            <text x={x} y={top + 32} textAnchor="middle" fontSize="13" fontFamily="var(--font-geist-mono), monospace" fill="#3F434B" letterSpacing="0.06em">
              {(SHORT[h.country] || h.country).toUpperCase()}
            </text>
            <text x={x} y={top + 47} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-geist-mono), monospace" fill="#8A0F31">
              {span(h)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
