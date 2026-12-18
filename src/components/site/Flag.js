/*
 * Small inline flags. Drawn as SVG rather than emoji, because Windows shows flag emoji
 * as two letters ("ID", "CA", "US"). Simplified for a 12px-tall size; decorative only,
 * so the country name next to each flag carries the meaning.
 */
const EDGE = "rgba(22,24,29,0.45)";

function Indonesia() {
  return (
    <>
      <rect width="18" height="6" fill="#E70011" />
      <rect y="6" width="18" height="6" fill="#FFFFFF" />
    </>
  );
}

function Canada() {
  return (
    <>
      <rect width="18" height="12" fill="#FFFFFF" />
      <rect width="4.5" height="12" fill="#D52B1E" />
      <rect x="13.5" width="4.5" height="12" fill="#D52B1E" />
      <polygon
        fill="#D52B1E"
        points="9,2 9.8,3.6 10.6,3.3 10.4,5.2 11.7,4.4 11.4,5.6 12,6 10.6,7.2 10.9,7.9 9.3,7.7 9.3,10 8.7,10 8.7,7.7 7.1,7.9 7.4,7.2 6,6 6.6,5.6 6.3,4.4 7.6,5.2 7.4,3.3 8.2,3.6"
      />
    </>
  );
}

function UnitedStates() {
  const stripes = [];
  for (let i = 0; i < 7; i++) stripes.push(<rect key={i} y={(i * 12) / 6.5} width="18" height={12 / 13} fill="#B22234" />);
  return (
    <>
      <rect width="18" height="12" fill="#FFFFFF" />
      {stripes}
      <rect width="7.6" height={(12 / 13) * 7} fill="#3C3B6E" />
    </>
  );
}

const FLAGS = { id: Indonesia, ca: Canada, us: UnitedStates };

/** Extra props (x, y, width, height) let it sit inside another SVG. */
export default function Flag({ country, className = "h-3 w-[18px]", ...svgProps }) {
  const Shape = FLAGS[country];
  if (!Shape) return null;
  return (
    <svg viewBox="0 0 18 12" className={`shrink-0 rounded-[2px] ${className}`} aria-hidden="true" focusable="false" {...svgProps}>
      <Shape />
      <rect x="0.25" y="0.25" width="17.5" height="11.5" rx="1.5" fill="none" stroke={EDGE} strokeWidth="0.7" />
    </svg>
  );
}
