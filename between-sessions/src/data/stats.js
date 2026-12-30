/** True if anything was written, rated, named, ticked or done on this day. */
export const hasEntry = (day) =>
  !!day &&
  (day.lightness != null ||
    day.energy != null ||
    !!day.note?.trim() ||
    !!day.reachedOut ||
    day.feelings?.length > 0 ||
    day.completed.length > 0);
