// The gremlin's inner life: how alert it is, the little things it does on its
// own, and which line it picks to say.

/** Attention levels, from least to most awake. */
export const ATTENTION_LEVELS = ["asleep", "drowsy", "calm", "curious", "hyper"];

const isNight = (hour) => hour >= 23 || hour < 6;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Picks the next attention level after an event:
 * pet, rapidPet, hold, visit (opening the app), or tick (time passing).
 */
export function nextAttention(current, event, hour = new Date().getHours(), random = Math.random) {
  switch (event) {
    case "pet":
      return current === "curious" || current === "hyper" ? "hyper" : "curious";
    case "rapidPet":
      return "hyper";
    case "hold":
      return "drowsy";
    case "visit":
      return isNight(hour) ? "drowsy" : "curious";
    case "tick": {
      // Drift toward a resting level: asleep at night, calm in the day.
      const index = ATTENTION_LEVELS.indexOf(current);
      if (index === -1) return "calm";
      const rest = isNight(hour) ? 0 : 2;
      if (index > rest) return random() < 0.5 ? current : ATTENTION_LEVELS[index - 1];
      if (index < rest) return random() < 0.35 ? current : ATTENTION_LEVELS[index + 1];
      return random() < 0.85
        ? current
        : ATTENTION_LEVELS[clamp(index + 1, 0, ATTENTION_LEVELS.length - 1)];
    }
    default:
      return current;
  }
}

/** Little idle animations. Higher weight = more common. */
export const IDLE_BEHAVIOURS = [
  { id: "scratch", weight: 10, durationMs: 1400 },
  { id: "yawn", weight: 8, durationMs: 1600 },
  { id: "look-around", weight: 10, durationMs: 2000 },
  { id: "wobble", weight: 6, durationMs: 1200 },
  { id: "tip-over", weight: 3, durationMs: 2200 },
  { id: "stare-at-corner", weight: 2, durationMs: 3000 },
  { id: "chase-tail", weight: 1, durationMs: 2600 },
];

export function pickBehaviour(behaviours = IDLE_BEHAVIOURS, random = Math.random) {
  if (behaviours.length === 0) return null;
  const total = behaviours.reduce((sum, b) => sum + Math.max(0, b.weight), 0);
  if (total <= 0) return behaviours[0];
  let roll = random() * total;
  for (const behaviour of behaviours) {
    roll -= Math.max(0, behaviour.weight);
    if (roll < 0) return behaviour;
  }
  return behaviours[behaviours.length - 1];
}

/** Time until the next blink, in ms. */
export const nextBlinkDelay = (random = Math.random) => 2000 + random() * 4000;

/** Time until the next idle behaviour, in ms. Busier when hyper, rarer asleep. */
export const nextBehaviourDelay = (attention, random = Math.random) =>
  (attention === "hyper" ? 8000 : attention === "asleep" ? 45000 : 20000) +
  random() * 40000;

/**
 * How long it's been since the last visit, as a warmth level:
 * 0 = under 12 hours, 1 = under 3 days, 2 = under 2 weeks, 3 = longer.
 * Bigger gaps unlock the warmer welcome-back lines.
 */
export function warmthSince(lastSeenIso, now = new Date()) {
  const lastSeen = new Date(lastSeenIso).getTime();
  if (!Number.isFinite(lastSeen)) return 0;
  const hours = Math.max(0, (now.getTime() - lastSeen) / 3_600_000);
  if (hours < 12) return 0;
  if (hours < 72) return 1;
  if (hours < 336) return 2;
  return 3;
}

/** Lines allowed at this warmth level. */
export const linesForWarmth = (lines, warmth) =>
  lines.filter((line) => line.warmth == null || line.warmth <= warmth);

/**
 * Picks a random line for a context, avoiding recently said ones when it can.
 */
export function pickLine(lines, context, recentIds = [], random = Math.random) {
  const matching = lines.filter((line) => line.context === context && !line.hidden);
  if (matching.length === 0) return null;
  const fresh = matching.filter((line) => !recentIds.includes(line.id));
  const pool = fresh.length > 0 ? fresh : matching;
  return pool[Math.floor(random() * pool.length) % pool.length];
}
