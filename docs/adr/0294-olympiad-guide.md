# ADR-0294 Olympiad guide

## Context

A contestant switching from GeoGebra knows the geometry. The hard parts are finding
the matching operations, preserving dependencies while moving points and knowing
which changes travel with a file. For example, inversion creates a map. It takes a
second action to see the entire figure under that map. The maintainer requested a
public guide that shows the interface and teaches these operations.

## Decision

Publish `guide.html` next to About. Link it from About, More actions and Help. Open
it in a separate tab from the editor to preserve any unfinished input. The downloaded
editor links to the hosted guide. The installed web app caches the guide and its
screenshots with the rest of the site.

Build one static document from the chapters in `apps/web/src/guide`. Stable anchors
let a teacher link directly to a procedure. The search narrows the table of contents
while the whole document stays available to Find. Keep all screenshots, captions,
commands and example links readable with scripting disabled. Enhance them with the
source and image switch, full-size views and copying. Join separate commands with
semicolons only when copying into the one-line command bar. Preserve newlines for
Text, especially in tool definitions.

Use the existing checked sharing format for the six documents in `examples/guide`.
Compile links during the web build as for About. Avoid loading a second editor in
the guide. Use contest links for IMO 2018 P1, IMO 2023 P6 and IGO 2025 Elementary P1
so their statements and constructions come from the same source as the archive. There is no automatic GeoGebra import.

Capture the public interface at normal scale. The screenshots are local PNG files,
with browser chrome and unrelated workspace panels cropped where helpful. The lesson
screenshot uses a fictional reminder in the coach's editor. The linked lesson omits
the reminder. Recapture affected examples after changes to the controls. Check the
images, links and keyboard navigation on both narrow and wide screens.

## Consequences and alternatives

The extra images increase the installed cache size. The single HTML editor keeps
its existing offline scope. A separate documentation service would require a network
and could drift from the editor. A second copy of the tool list would repeat the
generated reference without explaining how to combine the tools. Link to the
reference for the full signatures.
