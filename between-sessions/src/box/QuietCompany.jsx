import { GremlinHead, gremlinPalette } from "../gremlin/Gremlin.jsx";
import { pebbleLook } from "./pebbles.js";

const PEBBLE_RADIUS = { small: 27, medium: 38, large: 50 };

/**
 * The gremlin holding a pebble, looking down at it. On purpose there are no
 * words, no timer and almost no movement: it's just company.
 */
export default function QuietCompany({ rockId, size, hue }) {
  const r = PEBBLE_RADIUS[size] ?? PEBBLE_RADIUS.medium;
  return (
    <svg viewBox="0 0 300 400" role="img" aria-label="The gremlin is holding your pebble and sitting with you." className="h-full w-full" style={gremlinPalette(hue)}>
      <defs>
        <radialGradient id="quiet-glow">
          <stop offset="0" stopColor="#ffd58f" stopOpacity="1" />
          <stop offset="1" stopColor="#ffd58f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="quiet-light" cx="150" cy="190" rx="210" ry="215" fill="url(#quiet-glow)" />
      <path d="M26,150 Q150,130 274,150 Q284,270 272,364 Q150,380 28,364 Q16,270 26,150 Z" fill="#3a616a" />
      <g className="quiet-rest">
        <g transform="translate(36 126) scale(1.14)">
          <GremlinHead look="down" />
        </g>
        <path d="M20,272 Q150,246 280,272 Q288,320 276,366 Q150,382 24,366 Q12,320 20,272 Z" fill="#547f88" />
        <path d="M20,272 Q150,246 280,272" fill="none" stroke="#7aa6ae" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="150" cy="284" rx={r} ry={r * 0.66} fill={pebbleLook(rockId).color} />
        <ellipse cx={150 - r * 0.32} cy={284 - r * 0.24} rx={r * 0.32} ry={r * 0.13} fill="#fff" opacity="0.28" />
        <g fill="var(--g-fur)" stroke="var(--g-line)" strokeWidth="2">
          <path transform={`translate(${38 - r} 0)`} d="M100,278 C100,264 126,264 128,280 C128,298 102,298 100,278 Z" />
          <path transform={`translate(${r - 38} 0)`} d="M172,280 C174,264 200,264 200,278 C198,298 172,298 172,280 Z" />
        </g>
      </g>
    </svg>
  );
}
