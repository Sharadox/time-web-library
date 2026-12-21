import { expect, test } from "vitest";
import { addDays } from "@sharadox/time-web-library/day-add";

test("adds days to a calendar date, across months, years and the clock changes", () => {
  expect(addDays("2026-03-28", 1)).toBe("2026-03-29");
  expect(addDays("2026-03-29", 1)).toBe("2026-03-30");
  expect(addDays("2026-10-31", 1)).toBe("2026-11-01");
  expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  expect(addDays("2028-03-01", -1)).toBe("2028-02-29");
  expect(addDays("2027-01-04", 0)).toBe("2027-01-04");
});

test("refuses a date that isn't one", () => {
  expect(() => addDays("2027-02-30", 1)).toThrow(RangeError);
  expect(() => addDays("2027-1-4", 1)).toThrow(RangeError);
});
