import { useId } from "react";

// Four-point star centred on (cx, cy); `k` sets how plump the arms are.
function sparkPath(cx, cy, r, k = 0.22) {
  const c = r * k;
  return `M${cx} ${cy - r}Q${cx + c} ${cy - c} ${cx + r} ${cy}Q${cx + c} ${cy + c} ${cx} ${cy + r}Q${cx - c} ${cy + c} ${cx - r} ${cy}Q${cx - c} ${cy - c} ${cx} ${cy - r}Z`;
}

const HEX = "12,2.6 20.14,7.3 20.14,16.7 12,21.4 3.86,16.7 3.86,7.3";

/* HexaBot mark: gradient hexagon + sparkles. Keeps its own colours in every theme.
   Pass `animated` for a gentle twinkle (use it on big spots, not in lists). */
export default function AssistantIcon({ size = 22, animated = false }) {
  const uid = useId().replace(/:/g, "");
  const body = `${uid}-body`;
  const gloss = `${uid}-gloss`;
  const mask = `${uid}-mask`;

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={body} x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2f7bff" />
          <stop offset="0.55" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#ff4fa3" />
        </linearGradient>
        <linearGradient id={gloss} x1="0" y1="2.6" x2="0" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={mask}>
          <polygon points={HEX} fill="#fff" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
        </mask>
      </defs>

      <polygon
        points={HEX}
        fill={`url(#${body})`}
        stroke={`url(#${body})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect width="24" height="24" fill={`url(#${gloss})`} mask={`url(#${mask})`} />

      <path d={sparkPath(10.9, 11.6, 4.8)} fill="#fff" />
      <path d={sparkPath(16.4, 15.9, 2.1)} fill="#fff" fillOpacity="0.95">
        {animated && (
          <animate attributeName="fill-opacity" values="0.95;0.3;0.95" dur="2.6s" repeatCount="indefinite" />
        )}
      </path>
      <path d={sparkPath(15.9, 7.3, 1.3)} fill="#fff" fillOpacity="0.9">
        {animated && (
          <animate attributeName="fill-opacity" values="0.9;0.25;0.9" dur="2.6s" begin="1.1s" repeatCount="indefinite" />
        )}
      </path>
    </svg>
  );
}