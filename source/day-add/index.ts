const DAY = 86_400_000;

/**
 * The calendar date `days` after `date` (`yyyy-mm-dd`; negative goes back). Calendar days, whatever the clocks do.
 * Throws `RangeError` for a date that isn't one.
 *
 * @example
 * addDays("2026-12-31", 1); // "2027-01-01"
 */
export function addDays(date: string, days: number): string {
  const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const start = day ? Date.UTC(+day[1]!, +day[2]! - 1, +day[3]!) : Number.NaN;
  if (Number.isNaN(start) || new Date(start).toISOString().slice(0, 10) !== date) {
    throw new RangeError(`"${date}" is not a date`);
  }
  return new Date(start + days * DAY).toISOString().slice(0, 10);
}
