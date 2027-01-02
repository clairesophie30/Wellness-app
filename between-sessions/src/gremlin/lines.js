/**
 * Everything the gremlin says, grouped by moment.
 *
 * Its character: odd, loving, kind, thoughtful, sometimes dramatic. It's an
 * introvert and the box is its cosy cave, so it is never lonely, never waiting
 * and never hurt that someone was away. In hard moments it is loving and
 * steady, and keeps the drama to itself.
 */
export const GREMLIN_LINES = {
  greeting: [
    "mrrrgh. Oh. It's you. Ooh, sun.",
    "I had a wonderful day. I spoke to no one.",
    "We don't have to talk. We can just both be in here.",
    "Hello. I've been under the blanket. It was excellent.",
  ],
  idle: [
    "They were like that when I got here.",
    "I named one Gerald. He's very private.",
    "I'm not being dramatic. I'm being accurate.",
    "It's so nice and dark in here. Ten out of ten.",
    "I'm having a thought. It's private. It's about the blanket.",
  ],
  pet: ["prrbbbl. I mean. Hello.", "You may continue.", "mmf. Yes. There.", "My ears are very soft. I've been told."],
  "heavy-day": [
    "Okay. Heavy one. There's room under the blanket.",
    "We can do today slowly.",
    "You don't have to make it lighter for me.",
  ],
  "light-day": ["Ooh. A light one. Let's sit in the sun.", "mrrp! I like this one."],
  "in-now": [
    "I'm right here. So is the blanket.",
    "You don't have to explain it to me.",
    "We can just breathe in here for a bit.",
    "Nothing to figure out. Just sit with me.",
  ],

  // In the box
  added: [
    "hm. hm hm hm. Yes. I know where this goes.",
    "Welcome to the box. It's quiet here. Mostly.",
    "I'll hold it first. Okay. There.",
  ],
  bring: ["hm. This one. I kept it warm.", "Here. I like this one."],
  pillow: ["mmf. Careful. That's my good one.", "You can read it. Just don't wiggle it."],
  heavy: ["We can just sit here with this one.", "I put some blanket on it. It looked cold."],
  pebble: [
    "hm. Yes. I know this one.",
    "This one lives here too.",
    "I checked on it earlier. It's all right.",
  ],
  evidence: ["Ah. This one really happened.", "I keep this one where I can see it."],
  reach: ["You reached out. I saved the pebble.", "This is one of my favorites. Don't tell Gerald."],
  squirrel: ["They're having acorns. It's very peaceful. For now.", "The squirrels are resting. So am I. We're very busy."],
  "squirrel-strong": [
    "They're doing laps again. I've got a good spot. Sit with me.",
    "They'll get tired. They always do.",
  ],
  lamb: ["SHHH. Baby.", "It doesn't have to cheer up. It's just resting here."],
};

/** The little noises that float near its head. */
export const NOISES = {
  waking: ["mrrrgh.", "hhhnnf."],
  sun: ["mrrp?", "ooh."],
  cosy: ["prrbbbl.", "mmf."],
  squirrels: ["GRBL.", "hmph."],
  pebble: ["hm. hm hm hm."],
};

export const pickNoise = (kind, random = Math.random) => NOISES[kind][Math.floor(random() * NOISES[kind].length)];

/** A random line for a moment, avoiding ones said recently when it can. */
export function pickLine(context, recentIds = [], random = Math.random) {
  const all = (GREMLIN_LINES[context] ?? []).map((text) => ({ id: `${context}:${text}`, text }));
  if (all.length === 0) return null;
  const fresh = all.filter((line) => !recentIds.includes(line.id));
  const pool = fresh.length > 0 ? fresh : all;
  return pool[Math.floor(random() * pool.length)];
}
