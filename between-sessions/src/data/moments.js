import { formatDate, parseDayKey } from "./dates.js";

/** Optional details for a moment. Nobody has to fill these in. */
export const MOMENT_DETAILS = [
  { key: "who", label: "Who was there" },
  { key: "where", label: "Where I was" },
  { key: "said", label: "Something someone said" },
  { key: "detail", label: "A small detail" },
  { key: "feeling", label: "How it left me feeling" },
];

const TITLE_LENGTH = 60;

/** A short name for a moment: its first line, or its first detail. */
function momentTitle({ text, details }) {
  const first = text.split("\n")[0].trim() || MOMENT_DETAILS.map(({ key }) => details[key]).find(Boolean) || "A moment";
  if (first.length <= TITLE_LENGTH) return first;
  const cut = first.slice(0, TITLE_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 20 ? cut.lastIndexOf(" ") : TITLE_LENGTH)}…`;
}

/** Turns a saved moment into what the box and the list show. */
export function describeMoment(moment) {
  const title = momentTitle(moment);
  return {
    title,
    note: moment.text.trim() === title ? "" : moment.text,
    details: MOMENT_DETAILS.filter(({ key }) => moment.details[key]).map(({ key, label }) => ({ label, value: moment.details[key] })),
    // A real date, the person's own words ("freshman year"), or nothing.
    dateLabel: moment.date ? formatDate(parseDayKey(moment.date)) : moment.looseDate,
    sortDate: moment.date ? parseDayKey(moment.date).toISOString() : moment.createdAt,
  };
}

/** A random moment, not the one brought last time if there's another. */
export function pickMoment(rocks, lastId, random = Math.random) {
  const moments = rocks.filter((r) => r.kind === "moment");
  const others = moments.filter((r) => r.id !== lastId);
  const pool = others.length ? others : moments;
  return pool[Math.floor(random() * pool.length)] ?? null;
}
