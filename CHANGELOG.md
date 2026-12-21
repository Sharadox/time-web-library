# Changelog

What changed in each version of `@sharadox/time-web-library`, newest first.

## 0.4.0

`zonedTime` and `zonedParts` (from reminder-web-library): a wall clock in a time zone to its instant and back, the days the clocks change included; `addDays` for calendar dates.

## 0.3.0

Actions named by their verb: the export path `format-time` is now `time-format` (`formatTime` unchanged); scripts and the prerelease cleanup job follow the new names.

## 0.2.5

Times are read with en-US (American English, 24-hour) instead of en-GB; the results are the same.

## 0.2.4

`CopyrightYears` reads the clock only in the browser: a page built ahead of time (Next.js Cache Components forbids reading it while prerendering) shows the first year, then the current one at once.

## 0.2.3

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only

## 0.2.2

- No side effects declared (#16)

## 0.2.1

- Workflows from the shared source (#10)
- Workflows from the shared source (#11)
- Latest Sharadox libraries: web-library ^0.8.0 (#14)

## 0.2.0

- Run CI again after the GitHub Actions outage (#2)
- Security policy; shared actions 0.1.6 (third-party actions pinned) (#4)
- Opening hours with closures, and copyright years (0.2.0) (#6)

## 0.1.1

- American English; engines follows the Node.js LTS (#1)

## 0.1.0

- Start time-web-library (0.1.0)
