import { useId } from "react";

/**
 * A thin band of nested diamonds, an original pattern inspired by songket,
 * the gold-thread weaving from Palembang. Decorative only.
 */
export default function Songket({ className = "", height = 14 }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} height={height} width="100%" aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <defs>
        <pattern id={`sk-${id}`} width="28" height="14" patternUnits="userSpaceOnUse">
          <rect width="28" height="14" fill="#A3123A" />
          <path d="M14 1 L26 7 L14 13 L2 7 Z" fill="none" stroke="#C8962B" strokeWidth="1.3" />
          <path d="M14 4.5 L19 7 L14 9.5 L9 7 Z" fill="#C8962B" />
          <path d="M0 0 L2 0 L0 1 Z M28 0 L26 0 L28 1 Z M0 14 L2 14 L0 13 Z M28 14 L26 14 L28 13 Z" fill="#C8962B" />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#sk-${id})`} />
    </svg>
  );
}
