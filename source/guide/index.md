Time for local businesses' websites, always in the place's own time zone, whatever the visitor's:

- **`minutesInZone(date, zone)`:** minutes since midnight there.
- **`formatTime(date, zone)`:** "17:28" on a 24-hour clock.
- **`nameTimeZone(date, zone, language)`:** the zone's name to put after a time, in the language's own words ("Portugal Time", "Hora de Nova Iorque", "GMT+0").
- **`openState(now, from, to, zone)`:** "before", "open" or "after" today's hours.
- **`roundDown(date, step, before?)`:** suggested times, for example 45 minutes before sunset on the quarter hour.
- **`sunTimes(date, latitude, longitude)`:** sunrise and sunset (NOAA approximation, ±1–2 minutes).
- **`useSunToday(latitude, longitude)`:** today's sun, or tomorrow's once it has set, refreshed every minute.
- **`openingStatus(now, hours)`:** whether a place is open, from its weekly hours (with breaks) and closures (holidays), and when that next changes. `nextClosure` and `reopening` announce a closure ahead.
- **`addDays(date, days)`:** calendar arithmetic on `yyyy-mm-dd` dates, never shifted by the clocks changing.
- **`zonedTime(date, time, zone)` and `zonedParts(instant, zone)`:** a wall clock in a time zone to its instant and back, the days the clocks change included.
- **`<CopyrightYears since={1996} />`:** "1996–2026", or just "2026" in the first year; the current year moves on by itself.
