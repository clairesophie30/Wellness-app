import { createDefaultData, SCHEMA_VERSION } from "./defaults.js";

// These keys must stay the same so existing users keep their data.
const STORAGE_KEY = "between-sessions/data";
const QUARANTINE_PREFIX = "between-sessions/quarantine";

const isObject = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const arrayOr = (value, fallback) => (Array.isArray(value) ? value : fallback);

/**
 * Takes whatever was stored (possibly old, partial or hand-edited) and returns
 * a complete, valid data object. Anything missing or malformed is filled from
 * the defaults. Data from a newer version of the app is returned untouched.
 */
export function normalizeData(raw, now = new Date()) {
  const defaults = createDefaultData(now);
  if (!isObject(raw)) return defaults;

  const version = typeof raw.schemaVersion === "number" ? raw.schemaVersion : 0;
  if (version > SCHEMA_VERSION) return raw;

  const gremlin = isObject(raw.gremlin) ? raw.gremlin : {};
  const appearance = isObject(gremlin.appearance) ? gremlin.appearance : {};

  return {
    schemaVersion: SCHEMA_VERSION,
    days: isObject(raw.days) ? raw.days : defaults.days,
    commitments: arrayOr(raw.commitments, defaults.commitments),
    cards: arrayOr(raw.cards, defaults.cards),
    contacts: arrayOr(raw.contacts, defaults.contacts),
    strategies: arrayOr(raw.strategies, defaults.strategies),
    animals: arrayOr(raw.animals, defaults.animals),
    rocks: arrayOr(raw.rocks, defaults.rocks),
    nextSteps: arrayOr(raw.nextSteps, defaults.nextSteps),
    backup: isObject(raw.backup) ? { ...defaults.backup, ...raw.backup } : defaults.backup,
    gremlin: {
      name: typeof gremlin.name === "string" ? gremlin.name : defaults.gremlin.name,
      createdAt:
        typeof gremlin.createdAt === "string"
          ? gremlin.createdAt
          : defaults.gremlin.createdAt,
      lastSeen:
        typeof gremlin.lastSeen === "string"
          ? gremlin.lastSeen
          : defaults.gremlin.lastSeen,
      petCount: typeof gremlin.petCount === "number" ? gremlin.petCount : 0,
      appearance: {
        hue:
          typeof appearance.hue === "number"
            ? appearance.hue
            : defaults.gremlin.appearance.hue,
        scale:
          typeof appearance.scale === "number"
            ? appearance.scale
            : defaults.gremlin.appearance.scale,
      },
    },
    therapyNotes: arrayOr(raw.therapyNotes, defaults.therapyNotes),
  };
}

/** Keeps a copy of unreadable data instead of throwing it away. */
function quarantine(rawText) {
  try {
    localStorage.setItem(`${QUARANTINE_PREFIX}/${Date.now()}`, rawText);
  } catch {
    // Storage full or unavailable: nothing more we can do.
  }
}

export function loadData(now = new Date()) {
  let rawText = null;
  try {
    rawText = localStorage.getItem(STORAGE_KEY);
  } catch {
    return createDefaultData(now);
  }
  if (!rawText) return createDefaultData(now);

  try {
    return normalizeData(JSON.parse(rawText), now);
  } catch {
    quarantine(rawText);
    return createDefaultData(now);
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage full or unavailable.
  }
}

export const exportData = (data) => JSON.stringify(data, null, 2);

/** Throws if the text isn't valid JSON, so the caller can show an error. */
export const importData = (text, now = new Date()) =>
  normalizeData(JSON.parse(text), now);
