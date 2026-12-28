import { expect, test } from "vitest";
import { nameTimeZone } from "@sharadox/time-web-library/time-zone-name";

const WINTER = new Date("2027-01-04T14:30:00Z");
const SUMMER = new Date("2027-07-04T13:00:00Z");

test("names a zone in the locale's own words: a place or region, never an abbreviation", () => {
  expect(nameTimeZone(WINTER, "Europe/Lisbon", "en")).toBe("Portugal Time");
  expect(nameTimeZone(SUMMER, "Europe/Lisbon", "en")).toBe("Portugal Time");
  expect(nameTimeZone(WINTER, "America/New_York", "en")).toBe("Eastern Time");
  expect(nameTimeZone(WINTER, "Europe/Lisbon", "pt")).toBe("Hora da Europa Ocidental");
  expect(nameTimeZone(WINTER, "America/New_York", "pt")).toBe("Hora de Nova Iorque");
});

test("a zone Intl names only by its offset gets the short offset", () => {
  expect(nameTimeZone(WINTER, "UTC", "en")).toBe("GMT+0");
  expect(nameTimeZone(WINTER, "UTC", "pt")).toBe("GMT+0");
  expect(nameTimeZone(WINTER, "Etc/GMT-3", "en")).toBe("GMT+3");
});
