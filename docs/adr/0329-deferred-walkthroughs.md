# ADR-0329 · Load the hosted walkthrough archive on first use

## Context

The editor shipped 637 guided lessons in its entry script. The browser had to
parse every walkthrough before a student could draw a point. Some lessons
supply trusted placement conditions used when reopening an edited file.
Links to individual lessons also work before the chooser opens, including
links received during a presentation.

## Decision

- Keep valid walkthrough identifiers, base papers and the 15 walkthroughs
  with numerical placement instructions in the editor. Identify these from
  their source comments during the build. Derive link filters from the known
  identifier and the corresponding paper.
- For the hosted builds, emit the remaining sources in a single hashed JSON
  asset. Fetch it on first opening Examples. Verify the content against the
  integrity digest in the app and check the number and type of entries.
  Publish the complete collection together. Share an in-flight request and
  reuse the loaded archive until the page closes.
- Keep the modal and draft protection active during loading. Allow closing
  the chooser or retrying the same selection after a failure. A late response
  can populate the cache without changing the current document.
- The service worker precaches the asset alongside the app (ADR-0030).
  The single HTML file, development server and test tools keep their
  synchronous local sources.

## Consequences

In a hosted build the entry script no longer contains about 3.4 MB of lesson
text. A first visit may download that data in the background to make the
complete site available offline. On an uncached connection the first opening
of Examples can take longer.

## Alternatives

A static script split leaves parsing on the startup path. A separate request
for each lesson adds hundreds of requests to service worker installation.
A single data file makes it possible to retry in place without reloading the
editor or losing work.
