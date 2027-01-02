// Days are stored as local "YYYY-MM-DD" keys so a check-in belongs to the
// calendar day the person experienced, whatever their time zone.

const pad = (n) => String(n).padStart(2, "0");

export const toDayKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const todayKey = (now = new Date()) => toDayKey(now);

export function parseDayKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(key, amount) {
  const date = parseDayKey(key);
  date.setDate(date.getDate() + amount);
  return toDayKey(date);
}

/** The last `count` day keys, oldest first, ending with `endKey`. */
export function lastNDays(count, endKey = todayKey()) {
  const keys = [];
  for (let offset = count - 1; offset >= 0; offset--) {
    keys.push(addDays(endKey, -offset));
  }
  return keys;
}

/** e.g. "Tuesday, 29 December" (order depends on the device's locale). */
export const formatLongDay = (key, locale) =>
  parseDayKey(key).toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

/** e.g. "Tue, Dec 29" from a day key. */
export const formatShortDay = (key) =>
  parseDayKey(key).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

/** e.g. "Tue, Dec 29" from an ISO timestamp. */
export const formatShortTimestamp = (iso) =>
  new Date(iso).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

/** e.g. "Dec 29", with the year added when it isn't this year. */
export const formatDate = (date, now = new Date()) =>
  date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }),
  });
