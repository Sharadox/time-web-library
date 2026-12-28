/** The locale whose time zone names a language uses: Portugal's for Portuguese. */
const NAMING_LOCALE: Record<string, string> = { pt: "pt-PT" };

/** What Intl calls the zone at that instant, in one of its name styles. */
const zoneName = (
  date: Date,
  timeZone: string,
  locale: string,
  style: "shortGeneric" | "longGeneric" | "shortOffset",
) =>
  new Intl.DateTimeFormat(locale, { timeZone, timeZoneName: style })
    .formatToParts(date)
    .find((part) => part.type === "timeZoneName")!.value;

/** An abbreviation ("ET", "WET") or an offset ("GMT+0"), which say little to a reader. */
const isTerse = (name: string) => /^(GMT|UTC)([+-]|$)/.test(name) || /^[A-Z]{1,5}$/.test(name);

/**
 * A time zone's name in a language's own words, to put after a time: the short generic name when it names a place
 * or region ("Portugal Time", "Hora de Nova Iorque"), else the long generic one ("Eastern Time"), and the short
 * offset ("GMT+0", "GMT+3") for a zone Intl names only by its offset. `language` is a BCP 47 tag (`en`, `pt`).
 *
 * @example
 * `${formatTime(date, "Europe/Lisbon")} (${nameTimeZone(date, "Europe/Lisbon", "en")})`; // "14:30 (Portugal Time)"
 */
export function nameTimeZone(date: Date, timeZone: string, language: string): string {
  const locale = NAMING_LOCALE[language] ?? language;
  for (const style of ["shortGeneric", "longGeneric"] as const) {
    const name = zoneName(date, timeZone, locale, style);
    if (!isTerse(name)) return name;
  }
  return zoneName(date, timeZone, locale, "shortOffset");
}
