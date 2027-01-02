import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { useAppData } from "../data/AppDataProvider.jsx";
import { todayKey } from "../data/dates.js";
import { pickMoment } from "../data/moments.js";
import { animalLevel, collectRocks, withAnimalLevel } from "../data/rocks.js";
import { GremlinHead, gremlinPalette, lookFor } from "../gremlin/Gremlin.jsx";
import { pickNoise } from "../gremlin/lines.js";
import SpeechBubble from "../gremlin/SpeechBubble.jsx";
import { secondaryButtonClass } from "../components/styles.js";
import AddRock from "./AddRock.jsx";
import { Lamb, SquirrelRunning, SquirrelSitting } from "./Animal.jsx";
import AnimalDetails from "./AnimalDetails.jsx";
import RockDetails from "./RockDetails.jsx";
import { arrangePebbles, BOX_WIDTH, pebbleLook, pickPillow, rearrange } from "./pebbles.js";
import { useEditRock } from "./useEditRock.js";
import { useWaking } from "./useWaking.js";

const isNight = (hour = new Date().getHours()) => hour >= 20 || hour < 6;

/** At rest: settled by a long press, asleep, or quiet at night. */
const isNapping = ({ held, attention }, night) => held || attention === "asleep" || attention === "drowsy" || (night && attention === "calm");

/** Makes an SVG group work like a button, for taps and keyboards. */
const buttonProps = (label, onPress) => ({
  role: "button",
  tabIndex: 0,
  "aria-label": label,
  onClick: onPress,
  onKeyDown: (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPress();
    }
  },
  className: "box-item",
});

function Pebble({ pebble, selected, onSelect }) {
  const { x, y, r, ry, tilt, color, rock } = pebble;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt})`}>
      <g {...buttonProps(`${rock.kindLabel}: ${rock.title}`, onSelect)}>
        <ellipse rx={r} ry={ry} fill={color} stroke={selected ? "#fff" : "#000"} strokeOpacity={selected ? 1 : 0.25} strokeWidth={selected ? 3 : 1.5} />
        <ellipse cx={-r * 0.32} cy={-ry * 0.4} rx={r * 0.34} ry={ry * 0.2} fill="#fff" opacity="0.32" />
        {/* a corner of blanket, tucked over a heavy one */}
        {selected && rock.size === "large" && (
          <path
            d={`M${-r},${ry * 0.1} Q0,${-ry * 0.25} ${r},${ry * 0.1} Q${r * 0.95},${ry * 1.15} 0,${ry * 1.15} Q${-r * 0.95},${ry * 1.15} ${-r},${ry * 0.1} Z`}
            fill="#5b8f98"
            stroke="#83b3bb"
            strokeWidth="1.5"
          />
        )}
      </g>
    </g>
  );
}

/** The pebble under the gremlin's cheek while it naps. Can still be read. */
function Pillow({ pebble, selected, onSelect }) {
  const { rock, color } = pebble;
  return (
    <g transform="translate(82 104) rotate(-4)">
      <g {...buttonProps(`${rock.kindLabel}: ${rock.title} (the gremlin's pillow)`, onSelect)}>
        <ellipse rx="50" ry="29" fill={color} stroke={selected ? "#fff" : "#000"} strokeOpacity={selected ? 1 : 0.25} strokeWidth={selected ? 3 : 1.5} />
        <ellipse cx="-27" cy="-10" rx="12" ry="5" fill="#fff" opacity="0.32" transform="rotate(-16 -27 -10)" />
      </g>
    </g>
  );
}

/** One animal in its spot on the blanket. Stirred-up squirrels leave to run. */
function NestAnimal({ animal, level, x, y, onSelect }) {
  const label = `${animal.name}, ${animal.feeling}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g {...buttonProps(label, onSelect)}>
        <rect width="100" height="78" fill="transparent" />
        {animal.species === "lamb" ? (
          <g transform="translate(-14 -28) scale(0.56)">
            <Lamb level={level} />
          </g>
        ) : level === "quiet" ? (
          <>
            <g transform="translate(34 -6) scale(0.38)">
              <SquirrelSitting />
            </g>
            <g transform="translate(-6 2) scale(0.38)">
              <SquirrelSitting />
            </g>
          </>
        ) : (
          // the acorns they left behind
          <g transform="translate(50 52)">
            <ellipse cx="-9" cy="4" rx="6" ry="7.5" fill="#c08a45" />
            <path d="M-17,1 Q-9,-9 -1,1 Z" fill="#6b4726" />
            <ellipse cx="9" cy="7" rx="6" ry="7.5" fill="#c08a45" />
            <path d="M1,4 Q9,-6 17,4 Z" fill="#6b4726" />
          </g>
        )}
      </g>
    </g>
  );
}

/** Looking down into the box: the gremlin and animals in their nest, and every rock. */
export default function FeelingsBox({ life }) {
  const { data, update } = useAppData();
  const { gremlin, animals } = data;
  const [selected, setSelected] = useState(null); // { rockId } or { animalId }
  const [adding, setAdding] = useState(false);
  const [noise, setNoise] = useState(null);
  const [peeking, setPeeking] = useState(false); // one eye open, because someone touched the pillow
  const [holding, setHolding] = useState(null); // a new pebble's id, while it's being looked over
  const lastBrought = useRef(null);
  const editRock = useEditRock();
  const stage = useWaking();

  const nestRows = Math.max(1, Math.ceil(animals.length / 2));
  const nestBottom = 226 + (nestRows - 1) * 80;
  const { pebbles, height, favourite } = useMemo(() => {
    const nest = { right: 240, bottom: nestBottom };
    const { pebbles: placed, height: needed } = arrangePebbles(collectRocks(data), nest);
    return { pebbles: rearrange(placed, todayKey()), height: needed, favourite: pickPillow(placed, todayKey()) };
  }, [data, nestBottom]);

  const makeNoise = (kind) => setNoise({ text: pickNoise(kind), key: Date.now() });
  useEffect(() => {
    if (!noise) return;
    const id = window.setTimeout(() => setNoise(null), 1800);
    return () => window.clearTimeout(id);
  }, [noise]);
  useEffect(() => {
    if (stage === "under") makeNoise("waking");
    if (stage === "squinting") makeNoise("sun");
  }, [stage]);
  useEffect(() => {
    if (!holding) return;
    const id = window.setTimeout(() => setHolding(null), 2600);
    return () => window.clearTimeout(id);
  }, [holding]);

  useEffect(() => {
    if (!peeking) return;
    const id = window.setTimeout(() => setPeeking(false), 2600);
    return () => window.clearTimeout(id);
  }, [peeking]);

  const select = (next) => {
    setAdding(false);
    setSelected(next);
  };

  const selectRock = (rock) => {
    select({ rockId: rock.id });
    life.say(rock.size === "large" ? "heavy" : rock.kind === "evidence" || rock.kind === "reach" ? rock.kind : "pebble");
  };

  const selectPillow = () => {
    select({ rockId: pillow.rock.id });
    setPeeking(true);
    life.say("pillow");
  };

  const speakAbout = (species, level) => {
    const running = species === "squirrel" && level === "strong";
    if (running) makeNoise("squirrels");
    life.say(running ? "squirrel-strong" : species);
  };

  const addRock = (rock) => {
    const id = `rock-${Date.now().toString(36)}`;
    update((d) => {
      d.rocks = [...d.rocks, { ...rock, id, createdAt: new Date().toISOString() }];
    });
    setAdding(false);
    setHolding(id);
    makeNoise("pebble");
    life.say("added");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const moments = pebbles.filter((p) => p.rock.kind === "moment");
  const bringMoment = () => {
    const moment = pickMoment(moments.map((p) => p.rock), lastBrought.current);
    lastBrought.current = moment.id;
    select({ rockId: moment.id });
    setHolding(moment.id);
    life.say("bring");
  };

  const setLevel = (animal, level) => {
    update((d) => {
      d.animals = withAnimalLevel(d.animals, animal.id, level);
    });
    speakAbout(animal.species, level);
  };

  const rock = pebbles.find((p) => p.rock.id === selected?.rockId)?.rock;
  const animal = animals.find((a) => a.id === selected?.animalId);
  const night = isNight();
  const napping = stage === "awake" && !holding && isNapping(life, night);
  const pillow = napping ? favourite : null;
  const look =
    stage === "squinting" && !night ? "squint" : stage === "under" ? "closed" : napping ? (peeking ? "peek" : "closed") : lookFor(life);
  const headPosition = stage === "under" ? "translateY(92px)" : pillow ? "translate(6px, 2px) rotate(-13deg)" : "none";
  const spot = (i) => ({ x: i % 2 ? 26 : 128, y: 142 + Math.floor(i / 2) * 80 });
  const runners = animals.filter((a) => a.species === "squirrel" && animalLevel(a) !== "quiet");

  return (
    <main className="px-4 pb-24 pt-4">
      {/* quiet while it naps, unless something was tapped */}
      <SpeechBubble line={stage === "under" || stage === "squinting" || (napping && !selected) ? null : life.line} />

      <svg viewBox={`0 0 ${BOX_WIDTH} ${height}`} className="mt-2 block w-full select-none" role="group" aria-label="Your feelings box" style={gremlinPalette(gremlin.appearance.hue)}>
        <defs>
          <clipPath id="box-floor">
            <rect x="12" y="12" width={BOX_WIDTH - 24} height={height - 24} rx="6" />
          </clipPath>
        </defs>
        {/* the wooden box */}
        <rect x="1.5" y="1.5" width={BOX_WIDTH - 3} height={height - 3} rx="14" fill="#7a5030" stroke="#4d301a" strokeWidth="3" />
        <path d={`M12,12 L3,3 M${BOX_WIDTH - 12},12 l9,-9 M12,${height - 12} l-9,9 M${BOX_WIDTH - 12},${height - 12} l9,9`} stroke="#4d301a" strokeWidth="2" />
        <rect x="12" y="12" width={BOX_WIDTH - 24} height={height - 24} rx="6" fill="#2b1c15" />

        <g clipPath="url(#box-floor)">
          {Array.from({ length: Math.floor(height / 70) }, (_, i) => (
            <path key={i} d={`M12,${(i + 1) * 70} H${BOX_WIDTH - 12}`} stroke="#000" strokeOpacity="0.25" strokeWidth="2" />
          ))}

          {/* blanket, behind the gremlin */}
          <path d={`M22,30 Q120,16 226,28 Q240,120 228,${nestBottom - 10} Q120,${nestBottom + 6} 26,${nestBottom - 8} Q12,120 22,30 Z`} fill="#3f6a72" />

          {pillow && <Pillow pebble={pillow} selected={pillow.rock.id === rock?.id} onSelect={selectPillow} />}

          {/* the gremlin */}
          <g
            ref={life.containerRef}
            role="button"
            tabIndex={0}
            aria-label={`${gremlin.name}. Tap to pet, press and hold to settle`}
            className="box-item touch-none"
            onPointerDown={() => {
              life.onPointerDown();
              makeNoise("cosy");
            }}
            onPointerUp={life.onPointerUp}
            onPointerLeave={life.onPointerUp}
            onPointerCancel={life.onPointerUp}
            onKeyDown={(e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              life.say("pet");
              makeNoise("cosy");
            }}
          >
            <g className="gremlin-head" style={{ transform: headPosition }}>
              <g className={life.squashing ? "gremlin-squash" : undefined}>
                <g transform="translate(37 16) scale(0.88)">
                  <GremlinHead look={look} attention={life.attention} gaze={life.gaze} />
                </g>
              </g>
            </g>
          </g>

          {/* blanket, in front */}
          <g className={stage === "under" ? "blanket-wriggle" : undefined}>
            <path
              d={`M20,128 Q125,${stage === "under" ? 92 : 112} 230,128 Q242,170 230,${nestBottom - 6} Q120,${nestBottom + 10} 24,${nestBottom - 4} Q10,170 20,128 Z`}
              fill="#5b8f98"
            />
            <path d={`M20,128 Q125,${stage === "under" ? 92 : 112} 230,128`} fill="none" stroke="#83b3bb" strokeWidth="4" strokeLinecap="round" />
          </g>
          {stage !== "under" && !pillow && (
            <g fill="var(--g-fur)" stroke="var(--g-line)" strokeWidth="1.8">
              <path d="M84,125 C84,116 108,116 109,127 C109,138 85,138 84,125 Z M141,127 C142,116 166,116 166,125 C165,138 141,138 141,127 Z" />
              <path d="M91,130 v4 M97,131 v4 M103,130 v4 M147,130 v4 M153,131 v4 M159,130 v4" strokeLinecap="round" />
            </g>
          )}
          {holding && (
            <g className="pebble-held" pointerEvents="none">
              <ellipse cx="125" cy="127" rx="21" ry="14" fill={pebbleLook(holding).color} stroke="#000" strokeOpacity="0.25" />
              <ellipse cx="118" cy="122" rx="7" ry="3" fill="#fff" opacity="0.32" />
            </g>
          )}

          {animals.map((a, i) => (
            <NestAnimal
              key={a.id}
              animal={a}
              level={animalLevel(a)}
              {...spot(i)}
              onSelect={() => {
                select({ animalId: a.id });
                speakAbout(a.species, animalLevel(a));
              }}
            />
          ))}

          {pebbles.map((p) =>
            p.rock.id === holding || p.rock.id === pillow?.rock.id ? null : <Pebble key={p.rock.id} pebble={p} selected={p.rock.id === rock?.id} onSelect={() => selectRock(p.rock)} />,
          )}

          {runners.flatMap((a, i) =>
            [0, 1].map((n) => (
              <g key={`${a.id}-${n}`} transform={`translate(0 ${(n ? height - 78 : 232) + i * 26})`} pointerEvents="none">
                <g className={`squirrel-run squirrel-run-${animalLevel(a)}`} style={{ animationDelay: `${n * -1.9 - i}s` }}>
                  <g transform="scale(0.6)">
                    <SquirrelRunning />
                  </g>
                </g>
              </g>
            )),
          )}

          {/* light from the open lid */}
          <g pointerEvents="none">
            <path d={`M12,12 H210 L300,${height} H120 Z`} fill={night ? "#a9c0f5" : "#ffd58f"} opacity={night ? 0.1 : 0.14} />
            <rect width={BOX_WIDTH} height={height} fill="#0d0806" className="box-dark" style={{ opacity: stage === "under" ? 0.62 : 0 }} />
          </g>
        </g>

        {noise && !napping && (
          <text key={noise.key} x="214" y="52" fontSize="15" fontStyle="italic" fill="#f3e3c8" stroke="#2b1c15" strokeWidth="4" paintOrder="stroke" className="gremlin-noise" aria-hidden="true">
            {noise.text}
          </text>
        )}
      </svg>

      <p className="mt-2 text-center text-sm font-semibold text-muted">{gremlin.name}’s box</p>

      {!adding && (
        <div className="mt-3 text-center">
          <button type="button" onClick={() => { setSelected(null); setAdding(true); }} className={secondaryButtonClass}>
            Add a pebble
          </button>
          {pebbles.length > 0 && (
            <div className="mt-3 flex justify-center gap-6 text-sm text-muted">
              {moments.length > 0 && (
                <button type="button" onClick={bringMoment} className="py-2 underline decoration-border">
                  bring me a moment
                </button>
              )}
              <Link to="/gremlin/find" className="py-2 underline decoration-border">
                find a pebble
              </Link>
            </div>
          )}
        </div>
      )}
      {adding && <AddRock onAdd={addRock} onCancel={() => setAdding(false)} />}
      {rock && <RockDetails key={rock.id} rock={rock} onSave={editRock} onClose={() => setSelected(null)} />}
      {animal && (
        <AnimalDetails
          key={animal.id}
          animal={animal}
          level={animalLevel(animal)}
          rocks={pebbles.map((p) => p.rock).filter((r) => r.animalId === animal.id)}
          onLevel={(level) => setLevel(animal, level)}
          onSelectRock={selectRock}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  );
}
