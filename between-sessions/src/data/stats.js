import { lastNDays, todayKey } from "./dates.js";

const hasCheckIn = (day) =>
  !!day &&
  (day.lightness != null ||
    day.energy != null ||
    !!day.note ||
    day.completed.length > 0);

/** How many of the last `span` days a commitment was ticked off. */
export const commitmentCount = (days, commitmentId, span, end = todayKey()) =>
  lastNDays(span, end).filter((key) =>
    days[key]?.completed?.includes(commitmentId),
  ).length;

export const checkInCount = (days, span, end = todayKey()) =>
  lastNDays(span, end).filter((key) => hasCheckIn(days[key])).length;

export const reachedOutCount = (days, span, end = todayKey()) =>
  lastNDays(span, end).filter((key) => days[key]?.reachedOut).length;

/** Average of a 1–10 scale ("lightness" or "energy"), or null if none. */
export function scaleAverage(days, field, span, end = todayKey()) {
  const values = lastNDays(span, end)
    .map((key) => days[key]?.[field])
    .filter((value) => value != null);
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
