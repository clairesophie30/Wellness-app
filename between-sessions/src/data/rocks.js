import { STARTER_EVIDENCE_BODY } from "./defaults.js";
import { formatDate, parseDayKey, toDayKey } from "./dates.js";
import { describeMoment } from "./moments.js";

const sizeForRating = (rating) => (rating >= 7 ? "large" : rating >= 4 ? "medium" : "small");

/**
 * Every rock in the box, oldest first. Rocks aren't stored as their own list
 * (except ones added by hand): they're read from named feelings, evidence
 * cards and days the person reached out, so nothing is saved twice. Rocks are
 * never taken out of the box.
 */
export function collectRocks(data) {
  const rocks = [];

  for (const [key, day] of Object.entries(data.days)) {
    for (const feeling of day.feelings ?? []) {
      rocks.push({
        id: feeling.id,
        kind: "feeling",
        kindLabel: "Feeling",
        title: feeling.name,
        note: feeling.note,
        when: feeling.createdAt,
        dayKey: key,
        size: sizeForRating(Math.max(...(feeling.ratings?.length ? feeling.ratings : [1]))),
        animalId: feeling.animalId,
      });
    }
    if (day.reachedOut) {
      rocks.push({
        id: `reach-${key}`,
        kind: "reach",
        kindLabel: "Reached out",
        title: "I reached out to someone",
        when: parseDayKey(key).toISOString(),
        size: "medium",
      });
    }
  }

  for (const card of data.cards) {
    // The starter card is instructions, not something that happened.
    if (card.kind !== "evidence" || card.body === STARTER_EVIDENCE_BODY) continue;
    rocks.push({
      id: card.id,
      kind: "evidence",
      kindLabel: "Evidence",
      title: card.title,
      note: card.body,
      when: card.createdAt,
      size: "medium",
    });
  }

  for (const rock of data.rocks) {
    if (rock.kind === "moment") {
      rocks.push({ id: rock.id, kind: "moment", kindLabel: "Moment", when: rock.createdAt, size: "medium", moment: rock, ...describeMoment(rock) });
      continue;
    }
    rocks.push({
      id: rock.id,
      kind: "experience",
      kindLabel: "Experience",
      title: rock.title,
      note: rock.note,
      when: rock.createdAt,
      size: rock.size,
    });
  }

  for (const rock of rocks) {
    rock.dateLabel ??= rock.when ? formatDate(new Date(rock.when)) : "";
    rock.sortDate ??= rock.when ?? "";
  }
  // By when each was added, so a new pebble never moves the others.
  return rocks.sort((a, b) => ((a.when ?? "") < (b.when ?? "") ? -1 : 1));
}

/** "quiet", "medium" or "strong", matching the intensity check's ranges. */
export const levelForRating = (rating) => (rating >= 7 ? "strong" : rating >= 4 ? "medium" : "quiet");

/** How strong an animal's feeling is. Only counts for today, then it's quiet again. */
export const animalLevel = (animal, now = new Date()) =>
  animal.levelAt && toDayKey(new Date(animal.levelAt)) === toDayKey(now) ? animal.level : "quiet";

/** The animals list with one animal's level changed. Only the latest is kept. */
export const withAnimalLevel = (animals, animalId, level) =>
  animals.map((a) => (a.id === animalId ? { ...a, level, levelAt: new Date().toISOString() } : a));
