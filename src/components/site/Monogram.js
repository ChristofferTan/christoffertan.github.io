/** CT monogram: ink tile, geometric letters, a cobalt underline and a garnet dot. */
export default function Monogram({ className = "" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="7" fill="#16181D" />
      <path d="M19 13.5 h-5.5 q-3 0 -3 3 v6.5 q0 3 3 3 h5.5" fill="none" stroke="#F4F5F2" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21.5 13.5 h9 M26 13.5 v13" fill="none" stroke="#F4F5F2" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10.5 31.5 q5 -2.2 9.5 0 t9.5 0" fill="none" stroke="#6F8BFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="31.5" cy="8.5" r="2.2" fill="#C8962B" />
    </svg>
  );
}
