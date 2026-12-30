// Starting content for a brand-new user. Everything here can be changed by
// the person later; it's written to show what each part of the app is for.

let idCounter = 0;
export const makeId = (prefix) => `${prefix}-${(++idCounter).toString(36)}`;

export const SCHEMA_VERSION = 1;

export function defaultCommitments(createdAt) {
  return [
    "Take my meds",
    "Drink some water",
    "Eat something with protein",
    "Get outside for five minutes",
    "Text one person",
  ].map((label) => ({ id: makeId("c"), label, createdAt }));
}

export function defaultCards() {
  return [
    {
      id: makeId("card"),
      kind: "evidence",
      order: 0,
      title: "Someone was glad to hear from me",
      body: "Replace this with something that actually happened — a text, a face, a thing someone said. Borrowed evidence doesn't work; only yours does. That's why this one is nearly empty.",
    },
    {
      id: makeId("card"),
      kind: "letter",
      order: 1,
      title: "For a bad night",
      body: "Write this on a good day, to yourself on a bad one. Your own handwriting from a clearer hour will land harder than anything anyone else could put here.",
    },
    {
      id: makeId("card"),
      kind: "reminder",
      order: 2,
      title: "What my therapist actually said",
      body: "The thing you keep losing hold of between sessions. Put it here so it survives the week.",
    },
  ];
}

export function defaultContacts() {
  return [
    {
      id: makeId("p"),
      name: "Someone safe",
      note: "Write down why this person is safe to text — from a moment when you believed it. On a bad night you won't be able to generate this, but you'll be able to read it.",
      opener:
        "hey, having a rough one. no need to fix it, just didn't want to be in my head alone",
    },
  ];
}

/** What helps at each level of the intensity check. */
export function defaultStrategies() {
  return [
    {
      tier: "regulate",
      label: "Ice dive",
      note: "Cold water on the face can slow your heart quickly. Check with a doctor first if you have a heart condition or an eating disorder.",
    },
    { tier: "regulate", label: "Go for a run", note: "" },
    { tier: "regulate", label: "Take a walk", note: "" },
    { tier: "regulate", label: "Drink a big glass of cold water", note: "" },
    { tier: "settle", label: "Journal a few lines", note: "" },
    { tier: "settle", label: "Meditate for a few minutes", note: "" },
  ].map((strategy) => ({ ...strategy, id: makeId("s") }));
}

/**
 * A gremlin line. `context` decides when it can be said; `warmth` (1–3)
 * marks welcome-back lines that only make sense after a longer absence.
 */
const line = (context, text, warmth) => ({
  id: makeId("l"),
  context,
  text,
  ...(warmth != null ? { warmth } : {}),
});

export function defaultGremlinLines() {
  return [
    line("greeting", "Oh THANK GOD. I was starting to think about things."),
    line("greeting", "Today is a great day to try your best!"),
    line(
      "greeting",
      "New day. I have been awake for some amount of hours. Time is fake.",
    ),
    line("greeting", "I kept your spot warm. I sat in it. I hope that is okay"),
    line("greeting", "Hi. Hi. Hi. Okay. I am calm. I am extremely calm. Hi."),
    line("welcome-back", "YOU'RE BACK."),
    line(
      "welcome-back",
      "I heard the door. I have been listening to the door.",
    ),
    line("welcome-back", "I have been watching your feelings rocks for you!"),
    line(
      "welcome-back",
      "YOU'RE BACK. I have been sitting in this box thinking exclusively about you. Unrelated: I bit something.",
      2,
    ),
    line(
      "welcome-back",
      "I didn't know if you were coming back, so I decided you were. I was RIGHT.",
      2,
    ),
    line(
      "welcome-back",
      "Okay so it's been a while. I did not wilt. I did not starve. I simply waited, like a gargoyle. And now you're here and I am being NORMAL ABOUT IT.",
      3,
    ),
    line(
      "welcome-back",
      "You went away and I stayed exactly as glad to see you. Possibly more. The math is unclear and I refuse to check it.",
      3,
    ),
    line("idle", "I'm not doing anything. I'm just here. That's allowed."),
    line("idle", "There's a sound in the wall. It's fine."),
    line(
      "idle",
      "I could be doing something. I am choosing this instead. Choosing YOU.",
    ),
    line("idle", "Don't mind me. Minding me is optional."),
    line("idle", "I have been thinking. It went poorly. Anyway."),
    line(
      "heavy-day",
      "Heavy one. Okay. I'm not going to fix it. I'm going to be extremely nearby.",
    ),
    line(
      "heavy-day",
      "You don't have to be interesting today. I'll be interesting. Watch — no. I can't. Still here though.",
    ),
    line(
      "heavy-day",
      "It's allowed to be this bad and also not permanent. Both. Rude, but both.",
    ),
    line(
      "heavy-day",
      "I'm putting my entire weight on you. That's a gremlin hug. It's mostly pressure.",
    ),
    line("light-day", "Look at you!"),
    line(
      "light-day",
      "Something is different. Did you get taller or did the world get smaller? Either way: YES.",
    ),
    line(
      "light-day",
      "Good day? I'm writing it down. In my mind. Which is a swamp. But it's in there.",
    ),
    line(
      "in-now",
      "Hey. I'm here. You don't have to do any of these. I just didn't want you in here alone.",
    ),
    line(
      "in-now",
      "Whatever it's telling you right now — it has been wrong before. I was there. I remember.",
    ),
    line(
      "in-now",
      "You are not too much. You are the correct amount. I have done the measurements. I am a professional.",
    ),
    line(
      "in-now",
      "I'm staying right here while you work out what you need. Take up as much room as you want.",
    ),
    line(
      "in-now",
      "It feels permanent. It has felt permanent before. It was not.",
    ),
    line(
      "in-now",
      "You don't have to talk. I'll just be loud enough for both of us, quietly.",
    ),
    line("after-reach-out", "YOU DID THE HARD THING. I am feral about it."),
    line(
      "after-reach-out",
      "You reached out. That was the boss fight. Everything after this is chill",
    ),
    line(
      "after-reach-out",
      "See? Received. Not too much. Write it down before you forget you learned it.",
    ),
    line("after-reach-out", "I am so proud I might bite something structural."),
    line("pet", "AGAIN."),
    line("pet", "*makes an unspeakable purring noise*"),
    line(
      "pet",
      "This is my favorite thing. You're my favorite thing. Do it again.",
    ),
    line("pet", "Careful, I'm load-bearing."),
    line("pet", "*melts slightly*"),
    line(
      "pet",
      "I will accept this indefinitely. Just so you know. Indefinitely.",
    ),
  ];
}

export function createDefaultData(now = new Date()) {
  const iso = now.toISOString();
  return {
    schemaVersion: SCHEMA_VERSION,
    days: {},
    commitments: defaultCommitments(iso),
    cards: defaultCards(),
    contacts: defaultContacts(),
    strategies: defaultStrategies(),
    gremlin: {
      name: "",
      createdAt: iso,
      lastSeen: iso,
      petCount: 0,
      appearance: { hue: 275, scale: 1 },
    },
    gremlinLines: defaultGremlinLines(),
    therapyNotes: [],
  };
}
