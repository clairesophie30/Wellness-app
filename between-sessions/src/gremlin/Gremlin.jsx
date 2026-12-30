import { blobPath } from "./blobPath.js";

const roundStroke = { strokeLinecap: "round", strokeLinejoin: "round" };

function Mouth({ attention, held }) {
  const dark = "var(--g-dark)";

  // Asleep or held: a small closed line.
  if (held || attention === "asleep") {
    return <path d="M100,128 L100,133" stroke={dark} strokeWidth="2.8" fill="none" {...roundStroke} />;
  }

  // Hyper: wide open, tongue showing.
  if (attention === "hyper") {
    return (
      <>
        <path d="M88,132 Q100,152 112,132 Z" fill="var(--g-mouth)" stroke="var(--g-mouth)" strokeWidth="5.5" {...roundStroke} />
        <path d="M94,139 Q100,146 106,139 Z" fill="var(--g-tongue)" stroke="var(--g-tongue)" strokeWidth="3" {...roundStroke} />
      </>
    );
  }

  // Curious: a little "o".
  if (attention === "curious") {
    return (
      <>
        <path d="M100,128 L100,132" stroke={dark} strokeWidth="2.8" fill="none" {...roundStroke} />
        <ellipse cx="100" cy="137" rx="5" ry="6" fill="var(--g-mouth)" />
      </>
    );
  }

  // Calm / drowsy: a soft "w" mouth.
  return (
    <g stroke={dark} strokeWidth="2.8" fill="none" {...roundStroke}>
      <path d="M100,127 L100,133" />
      <path d="M100,133 Q95,139 90,135" />
      <path d="M100,133 Q105,139 110,135" />
    </g>
  );
}

const EYE_RX = 14.5;

function Eye({ cx, side, closed, half, gaze }) {
  if (closed) {
    return (
      <path
        d={`M${cx - 12},87 Q${cx},98 ${cx + 12},87`}
        stroke="var(--g-fur)"
        strokeWidth="3.6"
        fill="none"
        strokeLinecap="round"
      />
    );
  }

  return (
    <g transform={`rotate(${side * 7} ${cx} 88)`}>
      <ellipse cx={cx} cy={88} rx={EYE_RX} ry={13} fill="var(--g-sclera)" />
      <g transform={`translate(${gaze.x * 3} ${gaze.y * 2.4})`}>
        <circle cx={cx} cy={87} r="10" fill="var(--g-iris)" />
        <circle cx={cx} cy={87} r="6.4" fill="var(--g-dark)" />
        <ellipse cx={cx + 3.4} cy={88 - 4.6} rx="3.9" ry="3.3" fill="#fff" opacity="0.95" />
        <circle cx={cx - 4} cy={91} r="2.2" fill="#fff" opacity="0.5" />
      </g>
      {/* lower lid */}
      <path
        d={`M${cx - EYE_RX - 1},101 Q${cx},97 ${cx + EYE_RX + 1},101 L${cx + EYE_RX + 1},106 L${cx - EYE_RX - 1},106 Z`}
        fill="var(--g-patch)"
      />
      {/* heavy upper lid when drowsy */}
      {half && (
        <path
          d={`M${cx - EYE_RX - 1},90 Q${cx},96 ${cx + EYE_RX + 1},90 L${cx + EYE_RX + 1},72 L${cx - EYE_RX - 1},72 Z`}
          fill="var(--g-patch)"
        />
      )}
    </g>
  );
}

/**
 * The gremlin. `life` comes from useGremlin(); `hue` (0–360) sets its colour.
 * Tap to pet, press and hold to settle.
 */
export default function Gremlin({ life, hue, scale, name, className }) {
  const { attention, blinking, behaviour, squashing, held, gaze, containerRef, onPointerDown, onPointerUp } = life;

  const eyesClosed = blinking || attention === "asleep" || held;
  const drowsy = attention === "drowsy";
  const earLift = attention === "hyper" ? -5 : attention === "curious" ? -3 : attention === "asleep" ? 4 : 0;

  const palette = {
    "--g-fur": `hsl(${hue} 20% 78%)`,
    "--g-tuft": `hsl(${hue} 30% 90%)`,
    "--g-light": `hsl(${hue} 34% 92%)`,
    "--g-patch": `hsl(${hue} 20% 31%)`,
    "--g-dark": `hsl(${hue} 22% 24%)`,
    "--g-iris": "hsl(28 34% 34%)",
    "--g-blush": `hsl(${hue - 45} 58% 74%)`,
    "--g-mouth": `hsl(${hue} 24% 22%)`,
    "--g-tongue": `hsl(${hue - 40} 50% 66%)`,
    "--g-sclera": "#fdfbff",
  };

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
        <svg
          viewBox="0 0 200 200"
          role="img"
          aria-hidden="true"
          className="w-full overflow-visible"
          style={{ transform: `scale(${scale})`, ...palette }}
        >
          <g className={behaviour ? `beh-${behaviour}` : undefined}>
            <g className={held ? undefined : "gremlin-bob"}>
              <g className={squashing ? "gremlin-squash" : undefined} strokeLinejoin="round">
                {/* ears */}
                <g transform={`translate(0 ${earLift})`}>
                  <path d={blobPath(44, 84, 27, 26, 9)} fill="var(--g-fur)" />
                  <path d={blobPath(156, 84, 27, 26, 9)} fill="var(--g-fur)" />
                  <path d={blobPath(42, 84, 21, 20, 8)} fill="var(--g-patch)" />
                  <path d={blobPath(158, 84, 21, 20, 8)} fill="var(--g-patch)" />
                  <path d={blobPath(38, 86, 11, 10, 7)} fill="var(--g-tuft)" opacity="0.85" />
                  <path d={blobPath(162, 86, 11, 10, 7)} fill="var(--g-tuft)" opacity="0.85" />
                </g>

                {/* tail, arms, feet, body, head */}
                <g fill="var(--g-fur)">
                  <path d={blobPath(152, 160, 11, 10, 6)} />
                  <path d={blobPath(56, 152, 17, 15, 7)} />
                  <path d={blobPath(144, 152, 17, 15, 7)} />
                  <path d={blobPath(78, 180, 17, 13, 7)} />
                  <path d={blobPath(122, 180, 17, 13, 7)} />
                  <path d={blobPath(100, 150, 44, 40, 12)} />
                  <path d={blobPath(100, 96, 48, 45, 13)} />
                </g>

                {/* paw pads */}
                <g fill="var(--g-patch)">
                  <path d={blobPath(52, 153, 12, 11, 7)} />
                  <path d={blobPath(148, 153, 12, 11, 7)} />
                  <path d={blobPath(78, 181, 12, 9, 7)} />
                  <path d={blobPath(122, 181, 12, 9, 7)} />
                </g>

                {/* belly */}
                <path d={blobPath(100, 156, 26, 23, 10)} fill="var(--g-light)" opacity="0.65" />

                {/* eye patches and eyes */}
                <path d={blobPath(77, 87, 21, 20, 10)} fill="var(--g-patch)" />
                <path d={blobPath(123, 87, 21, 20, 10)} fill="var(--g-patch)" />
                <Eye cx={77} side={-1} closed={eyesClosed} half={drowsy} gaze={gaze} />
                <Eye cx={123} side={1} closed={eyesClosed} half={drowsy} gaze={gaze} />

                {/* brows */}
                {!eyesClosed && (
                  <g stroke="var(--g-fur)" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.9">
                    <path d="M67,76 Q77,70 87,73" />
                    <path d="M133,76 Q123,70 113,73" />
                  </g>
                )}

                {/* cheeks */}
                <ellipse cx="60" cy="118" rx="10" ry="6.5" fill="var(--g-blush)" opacity="0.45" />
                <ellipse cx="140" cy="118" rx="10" ry="6.5" fill="var(--g-blush)" opacity="0.45" />

                {/* muzzle and nose */}
                <path d={blobPath(100, 122, 23, 16, 10)} fill="var(--g-light)" opacity="0.9" />
                <ellipse cx="100" cy="116" rx="13" ry="10" fill="var(--g-dark)" />
                <ellipse cx="95.5" cy="113" rx="3.4" ry="2.2" fill="#fff" opacity="0.3" />

                <Mouth attention={attention} held={held} />
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
