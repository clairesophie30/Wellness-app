/** Fur colours for a hue (0-360). Keeps the fur soft and a little grey. */
export const gremlinPalette = (hue) => ({
  "--g-fur": `hsl(${hue} 13% 68%)`,
  "--g-body": `hsl(${hue} 12% 64%)`,
  "--g-ear": `hsl(${hue} 11% 60%)`,
  "--g-light": `hsl(${hue} 14% 77%)`,
  "--g-line": `hsl(${hue} 11% 54%)`,
  "--g-belly": `hsl(${hue} 18% 89%)`,
  "--g-muzzle": `hsl(${hue} 20% 93%)`,
});

const DARK = "#3a2e40";
const EYE = "#211a26";
const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

function Eye({ cx, look, gaze }) {
  if (look === "squint") return <path d={`M${cx - 10},68 Q${cx},57 ${cx + 10},68`} stroke={EYE} strokeWidth="4.5" {...round} />;
  if (look === "closed") return <path d={`M${cx - 10},66 Q${cx},75 ${cx + 10},66`} stroke={EYE} strokeWidth="3.5" {...round} />;
  if (look === "down") {
    return (
      <g>
        <ellipse cx={cx} cy="68" rx="10" ry="10" fill={EYE} />
        <circle cx={cx + (cx < 100 ? 3 : -3)} cy="72" r="3.4" fill="#fff" />
        <path d={`M${cx - 13},65 Q${cx},58 ${cx + 13},65 V54 H${cx - 13} Z`} fill="var(--g-light)" />
      </g>
    );
  }
  const x = gaze.x * 2;
  const y = gaze.y * 1.6;
  return (
    <g>
      <ellipse cx={cx} cy="67" rx="10" ry="10.5" fill={EYE} />
      <circle cx={cx + 3 + x} cy={63 + y} r="3.6" fill="#fff" />
      <circle cx={cx - 3 + x} cy={72 + y} r="1.7" fill="#fff" opacity="0.6" />
      {look === "drowsy" && <path d={`M${cx - 12},67 Q${cx},63 ${cx + 12},67 V54 H${cx - 12} Z`} fill="var(--g-light)" />}
    </g>
  );
}

function Mouth({ attention }) {
  if (attention === "hyper") {
    return (
      <>
        <path d="M88,103 Q100,122 112,103 Z" fill={DARK} stroke={DARK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M94,110 Q100,116 106,110 Z" fill="#d98fa6" />
      </>
    );
  }
  if (attention === "curious") return <ellipse cx="100" cy="107" rx="4.5" ry="5" fill={DARK} />;
  return <path d="M100,96 V103 M100,103 Q93,111 86,104 M100,103 Q107,111 114,104" stroke={DARK} strokeWidth="2.5" {...round} />;
}

/** Just the head, drawn in a 200 x 130 space. `look`: open, drowsy,
 * closed, squint, peek (one eye open) or down (at something in its paws). */
export function GremlinHead({ look = "open", attention = "calm", gaze = { x: 0, y: 0 } }) {
  return (
    <g>
      <path d="M58,26 C44,14 22,22 22,42 C22,58 34,66 46,64 Z M142,26 C156,14 178,22 178,42 C178,58 166,66 154,64 Z" fill="var(--g-ear)" />
      <path d="M52,34 C42,27 31,32 31,43 C31,52 38,57 46,56 Z M148,34 C158,27 169,32 169,43 C169,52 162,57 154,56 Z" fill="#d3a3ae" />
      <path
        d="M100,16 C138,14 164,38 166,70 L176,80 L166,85 L172,97 L160,98 L162,109 L148,108 C138,122 120,128 100,128 C80,128 62,122 52,108 L38,109 L40,98 L28,97 L34,85 L24,80 L34,70 C36,38 62,14 100,16 Z M90,17 L86,7 L96,13 L101,3 L106,13 L116,8 L111,18 Z"
        fill="var(--g-fur)"
        stroke="var(--g-fur)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M64,44 C72,36 84,42 88,58 C92,74 84,86 70,86 C54,86 48,74 52,62 Z M136,44 C128,36 116,42 112,58 C108,74 116,86 130,86 C146,86 152,74 148,62 Z" fill="var(--g-light)" />
      <path
        d="M92,24 l1,8 M101,22 v9 M110,24 l-1,8 M44,66 l7,2 M42,78 l8,1 M44,90 l8,-1 M156,66 l-7,2 M158,78 l-8,1 M156,90 l-8,-1 M56,42 l5,5 M144,42 l-5,5 M62,112 l6,-4 M138,112 l-6,-4"
        stroke="var(--g-line)"
        strokeWidth="2"
        {...round}
      />
      <path d="M100,76 C122,76 134,88 132,102 C130,118 116,124 100,124 C84,124 70,118 68,102 C66,88 78,76 100,76 Z" fill="var(--g-muzzle)" />
      <path d="M88,84 C92,78 108,78 112,84 C112,92 106,96 100,96 C94,96 88,92 88,84 Z" fill={DARK} />
      <ellipse cx="96" cy="84" rx="4" ry="2" fill="#fff" opacity="0.45" />
      <Mouth attention={look === "open" ? attention : "calm"} />
      <ellipse cx="58" cy="90" rx="8" ry="4.5" fill="#d98fa6" opacity="0.45" />
      <ellipse cx="142" cy="90" rx="8" ry="4.5" fill="#d98fa6" opacity="0.45" />
      <Eye cx={70} look={look === "peek" ? "closed" : look} gaze={gaze} />
      <Eye cx={130} look={look === "peek" ? "drowsy" : look} gaze={gaze} />
    </g>
  );
}

/** How its eyes look for its current mood. */
export function lookFor({ attention, blinking, held }) {
  if (blinking || held || attention === "asleep") return "closed";
  return attention === "drowsy" ? "drowsy" : "open";
}

/**
 * The gremlin sitting up. `life` comes from useGremlin(); `hue` sets its colour.
 * Tap to pet, press and hold to settle.
 */
export default function Gremlin({ life, hue, scale, name, className }) {
  const { attention, behaviour, squashing, held, gaze, containerRef, onPointerDown, onPointerUp } = life;
  return (
    <div ref={containerRef} className={className}>
      <button
        type="button"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-label={`${name || "The gremlin"} - tap to pet, press and hold to settle`}
        className="block w-full touch-none select-none border-0 bg-transparent p-0"
      >
        <svg viewBox="10 0 200 200" aria-hidden="true" className="w-full overflow-visible" style={{ transform: `scale(${scale})`, ...gremlinPalette(hue) }}>
          <g className={behaviour ? `beh-${behaviour}` : undefined}>
            <g className={held ? undefined : "gremlin-bob"}>
              <g className={squashing ? "gremlin-squash" : undefined}>
                <path d="M64,104 C50,128 46,164 60,184 H160 C174,164 170,128 156,104 Z" fill="var(--g-body)" />
                <path d="M84,122 C76,144 78,172 90,184 H130 C142,172 144,144 136,122 Z" fill="var(--g-belly)" />
                <path d="M62,132 l7,3 M58,148 l8,1 M60,164 l8,-1 M158,132 l-7,3 M162,148 l-8,1 M160,164 l-8,-1" stroke="var(--g-line)" strokeWidth="2" {...round} />
                <path d="M48,182 C46,168 84,166 88,180 C88,194 50,194 48,182 Z M132,180 C136,166 174,168 172,182 C170,194 132,194 132,180 Z" fill="var(--g-fur)" stroke="var(--g-line)" strokeWidth="2" />
                <ellipse cx="68" cy="183" rx="9" ry="5" fill="#cfa6b0" />
                <ellipse cx="152" cy="183" rx="9" ry="5" fill="#cfa6b0" />
                <path
                  d="M64,120 C56,134 62,150 78,152 C90,152 92,142 86,134 C82,128 80,124 78,120 Z M156,120 C164,134 158,150 142,152 C130,152 128,142 134,134 C138,128 140,124 142,120 Z"
                  fill="var(--g-fur)"
                  stroke="var(--g-line)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M74,145 v5 M80,145 v5 M146,145 v5 M140,145 v5" stroke="var(--g-line)" strokeWidth="1.6" {...round} />
                <g transform="translate(25 6) scale(0.85)">
                  <GremlinHead look={lookFor(life)} attention={attention} gaze={gaze} />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
