// Where each pebble sits, and what it looks like. Everything is worked out from
// the rock's id, so a pebble keeps its look and its spot between visits.

export const BOX_WIDTH = 360;
const WALL = 14;
const MIN_HEIGHT = 420;

const RADIUS = { small: 13, medium: 19, large: 29 };
const FLATNESS = 0.68;

// Just colours. They don't stand for anything.
const COLORS = ["#d4537e", "#6f9cc9", "#e0b04c", "#7f77dd", "#5b9c8a", "#d98a5b", "#e59ab5", "#a9c46c", "#b59be0", "#c05a4a", "#9fd3c0", "#5a86b8"];

/** Repeatable random numbers from a string. */
function seededRandom(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

export function pebbleLook(id) {
  const random = seededRandom(id);
  return { color: COLORS[Math.floor(random() * COLORS.length)], tilt: Math.round(random() * 44 - 22) };
}

/** Do two pebbles touch? Squashing y turns the ovals into circles. */
const touching = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) / FLATNESS) < (a.r + b.r) * 1.02;

const onNest = (p, nest) => p.x - p.r < nest.right && p.y - p.r * FLATNESS < nest.bottom;

/**
 * Finds a spot for every rock, oldest first, so new pebbles never push old
 * ones around. The box gets longer when it needs the room.
 */
export function arrangePebbles(rocks, nest) {
  const placed = [];
  for (const rock of rocks) {
    const random = seededRandom(`${rock.id}-spot`);
    const r = RADIUS[rock.size] ?? RADIUS.medium;
    const left = WALL + r + 2;
    const room = BOX_WIDTH - WALL * 2 - r * 2 - 4;
    let spot = null;
    for (let y = WALL + r * FLATNESS + 3; !spot; y += 5) {
      const start = random() * room;
      for (let step = 0; step < room && !spot; step += 6) {
        const candidate = { x: left + ((start + step) % room), y, r };
        if (!onNest(candidate, nest) && !placed.some((other) => touching(candidate, other))) spot = candidate;
      }
    }
    placed.push({ ...spot, ry: r * FLATNESS, rock, ...pebbleLook(rock.id) });
  }
  const lowest = placed.reduce((max, p) => Math.max(max, p.y + p.ry), nest.bottom);
  return { pebbles: placed, height: Math.max(MIN_HEIGHT, Math.ceil(lowest + WALL + 8)) };
}

/**
 * The gremlin's pillow for the day: one of the older pebbles, never a heavy
 * one. It keeps the same favourite until tomorrow.
 */
export function pickPillow(pebbles, dayKey) {
  const light = pebbles.filter((p) => p.rock.size !== "large"); // oldest first
  const older = light.slice(0, Math.ceil(light.length / 2));
  return older[Math.floor(seededRandom(`pillow-${dayKey}`)() * older.length)] ?? null;
}

/**
 * The gremlin moves things around while the lid is closed: each day, two
 * pebbles of the same size have swapped spots.
 */
export function rearrange(pebbles, dayKey) {
  const random = seededRandom(`moved-${dayKey}`);
  const first = pebbles[Math.floor(random() * pebbles.length)];
  const matches = pebbles.filter((p) => p !== first && p.r === first?.r);
  if (!matches.length) return pebbles;
  const second = matches[Math.floor(random() * matches.length)];
  const at = (p, spot) => ({ ...p, x: spot.x, y: spot.y });
  return pebbles.map((p) => (p === first ? at(p, second) : p === second ? at(p, first) : p));
}
