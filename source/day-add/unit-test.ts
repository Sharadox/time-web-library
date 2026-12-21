import { expect, test } from "vitest";
import { addDays } from "@sharadox/time-web-library/day-add";

test("moves a calendar date forward across months, years and leap days", () => {
  expect(addDays("2026-12-21", 0)).toBe("2026-12-21");
  expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
  expect(addDays("2027-02-28", 1)).toBe("2027-03-01");
  expect(addDays("2026-01-01", 365)).toBe("2027-01-01");
});

test("moves a calendar date back, whatever time zone the clocks change in", () => {
  expect(addDays("2027-01-01", -1)).toBe("2026-12-31");
  expect(addDays("2027-03-29", -1)).toBe("2027-03-28");
  expect(addDays("2026-12-27", -6)).toBe("2026-12-21");
});
