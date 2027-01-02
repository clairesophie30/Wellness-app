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

/** Placeholder text on the first evidence card, until the person replaces it. */
export const STARTER_EVIDENCE_BODY =
  "Replace this with something that actually happened — a text, a face, a thing someone said. Borrowed evidence doesn't work; only yours does. That's why this one is nearly empty.";

export function defaultCards() {
  return [
    {
      id: makeId("card"),
      kind: "evidence",
      order: 0,
      title: "Someone was glad to hear from me",
      body: STARTER_EVIDENCE_BODY,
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

/** Feelings that come back often enough to have an animal. */
export function defaultAnimals() {
  return [
    { id: "animal-squirrel", species: "squirrel", name: "The squirrels", feeling: "Anxiety" },
    { id: "animal-lamb", species: "lamb", name: "The lamb", feeling: "Sadness" },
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

export function createDefaultData(now = new Date()) {
  const iso = now.toISOString();
  return {
    schemaVersion: SCHEMA_VERSION,
    days: {},
    commitments: defaultCommitments(iso),
    cards: defaultCards(),
    contacts: defaultContacts(),
    strategies: defaultStrategies(),
    animals: defaultAnimals(),
    rocks: [],
    nextSteps: [],
    backup: { savedAt: null, notBefore: null },
    gremlin: {
      name: "",
      createdAt: iso,
      lastSeen: iso,
      petCount: 0,
      appearance: { hue: 275, scale: 1 },
    },
    therapyNotes: [],
  };
}
