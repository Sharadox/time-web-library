# Changelog

What changed in each version of `@sharadox/time-web-library`, newest first.

## 0.3.0

Actions named by their verb: the export path `format-time` is now `time-format` (`formatTime` unchanged); scripts and the prerelease cleanup job follow the new names.

## 0.2.5

Times are read with en-US (American English, 24-hour) instead of en-GB; the results are the same.

## 0.2.4

`CopyrightYears` reads the clock only in the browser: a page built ahead of time (Next.js Cache Components forbids reading it while prerendering) shows the first year, then the current one at once.

## 0.2.3

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only
