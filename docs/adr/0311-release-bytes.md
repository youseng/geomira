# ADR-0311 Compare offline release bytes directly

## Context

The [WebKit offline check](https://github.com/youseng/geomira/actions/runs/51991482747)
hit its 30-second limit after successfully opening the downloaded file and
reaching the Help panel. The Chromium and Firefox runs of the same test
took 24 and 26 seconds. Before opening the page, the test used a generic
deep equality matcher on two multi-megabyte Node buffers. The portable
lesson collection increases the number of bytes that matcher enumerates.

## Decision

In `apps/web/e2e/release-download.spec.ts`, use Node's `Buffer.equals`
on the two complete files, just as the PWA download tests do. Check the
boolean result with Playwright. This is exact equality of length and
every byte. A changed final byte fails just as a changed first byte does.

## Consequences

The test still opens the advertised download in all three file browsers,
runs the same commands, checks the saved claim text and public interface,
and waits for and checks the worker names. The timeout is unchanged.
A binary mismatch reports a boolean failure instead of attempting to
print millions of byte differences. Both original files are available
for a direct comparison when debugging a failed build.
