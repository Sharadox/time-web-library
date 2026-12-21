const DAY = 86_400_000;

/**
 * The calendar date `days` after (or, negative, before) a calendar date, both `yyyy-mm-dd`. Calendar days have no
 * time zone, so the clocks changing never shifts the answer.
 *
 * @example
 * addDays("2026-12-31", 1); // "2027-01-01"
 * addDays("2027-01-01", -1); // "2026-12-31"
 */
export function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
}
