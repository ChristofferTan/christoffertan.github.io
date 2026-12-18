/**
 * The site's one motif: a small hand-drawn cobalt line. Under the active tab it is a short
 * underline; in Rewind the same stroke becomes a route between cities.
 */
export default function Squiggle({ className = "", color = "#2F55F4", width = 2.4 }) {
  return (
    <svg viewBox="0 0 64 10" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <path
        d="M2 6.5 C 10 3, 16 8.5, 25 5.5 S 40 2.5, 47 5.8 S 58 6.5, 62 4"
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
