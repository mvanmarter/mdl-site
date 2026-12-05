import { useId } from "react";

// Brand line motif from the LinkedIn banner: a thick orange slash with the V's
// arrow notch at the top, and a thin charcoal slash. useId keeps each
// instance's gradient IDs unique, since duplicate SVG IDs break the gradients.
export function LineMotif({ className = "" }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      className={`motif ${className}`}
      aria-hidden="true"
      focusable="false"
      viewBox="320 0 580 396"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`mg${id}`} x1="320" y1="396" x2="767" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FE5607" stopOpacity="0" />
          <stop offset=".55" stopColor="#FE5607" stopOpacity=".7" />
          <stop offset="1" stopColor="#FE5607" />
        </linearGradient>
        <linearGradient id={`mc${id}`} x1="430" y1="396" x2="839" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2A2826" stopOpacity="0" />
          <stop offset="1" stopColor="#2A2826" />
        </linearGradient>
      </defs>
      {/* orange slash with the V's arrow notch at the top */}
      <polygon fill={`url(#mg${id})`} points="320,396 380,396 767,0 661.2,0 634,46 662,46" />
      {/* thin charcoal slash */}
      <polygon fill={`url(#mc${id})`} opacity=".8" points="430,396 452,396 839,0 817,0" />
    </svg>
  );
}
