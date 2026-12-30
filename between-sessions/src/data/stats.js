/** True if anything was written, rated, ticked or done on this day. */
export const hasEntry = (day) =>
  !!day &&
  (day.lightness != null ||
    day.energy != null ||
    !!day.note?.trim() ||
    !!day.reachedOut ||
    day.completed.length > 0);
