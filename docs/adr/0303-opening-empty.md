# ADR-0303 Open a validated file directly on a blank page

## Context

An untouched page prompted for permission to discard an empty figure.
Checking the number of objects alone would lose a write-up, private view
notes, a partial recovery or an uncommitted draft.

## Decision

For the normal Open action, validate the entire file first. Check the
operation ID and the original document snapshot when reading finishes.
Compare the portable document with a fresh one, allowing the default
Untitled title. Require a settled page with no pending recovery, drag,
presentation, partial source, undo or redo state, write-up changes, input
composition or unapplied text. Open directly in that case. There is no
prior work to save as a replacement revision.

The exact size threshold of 2 MiB still follows the ordinary path.
Larger files still require **Open anyway** before reading. Any parse error
leaves the current document untouched. A file switch during delayed startup
keeps the original recovery transaction and confirmation.

## Alternatives

Always skipping the prompt for a page without drawn objects would also
replace source that a user was still typing. Waiting for a save on an
empty page can block opening altogether when local storage is unavailable.

## Consequences

The browser tests for a new page, a received file and a first lesson use
the loaded title, data or drawing to check that the file arrived directly.
They wait for startup recovery to settle and verify the starting title.
A second hosted tab restores the sender's saved document and must ask
before replacing it. A hosted page receiving an offline file starts empty.
The delayed startup tests continue to hold storage open to check both
outcomes when recovery is still pending.
The threshold test adds an identifying title while constructing exactly the
same byte count. The lecture-ink round trip still confirms **New document**
before the first drawing is cleared. It waits for the text on the new blank
page and checks both strokes, their colors and the downloaded data.
The checks on later replacements, private data, downloads and the large-file
warning remain. A separate test exercises **Cancel** and
**Continue** on the same page after an immediate first open.
