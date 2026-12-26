# ADR-0297. Public Geomira documentation

## Context

The [walkthroughs](0294-olympiad-guide.md) take a contestant through nine tasks.
The maintainer also wants a place to look up any feature, from the first picks in
a tool through preparing a lesson and printing a complete solution. A reader
switching from GeoGebra needs the controls and the dependencies behind them.

## Decision

Publish the manual under `docs/` with the site. Keep `guide.html` and its existing
chapter addresses. Link from Help, More actions, the walkthroughs and About. From
the editor open a separate tab so an unfinished command or unsaved draft stays
where it is. Keep the language reference beside the editor as a readable web page.

Generate one static HTML page per chapter and a local index with the existing
Vite build. The build uses the public tool groups, aliases, recipes, board and
editor keymaps, generated function manual, language reference and contest files.
Reuse the registered signatures and the existing public-build filter. This avoids
a hand-maintained set of duplicate signatures and keeps the internal claim-testing
control out of the public documentation. The shipped editor does not load the
manual renderer or the search index on startup.

Expose the editor’s existing read-only `KIMBERLING_NAMES`, `RECIPES` and
`TOOL_ALIASES` on `@geomira/editor/tool-search`. A bounded list of search results
cannot enumerate these catalogues. This lets the generator consume the same
metadata as the picker via a declared package entry point. Add these three names
to the exact export list in `packages/editor/test/exports.test.ts`. Preserve all
existing names and the equality check on the entire public surface.

Use checked Markdown, local captures of the actual editor and ordinary links.
Keep Markdown HTML disabled. Escape catalogue strings before inserting them
in markup. Generate only local article and fragment destinations for search,
validate the fetched rows and use text nodes for results. Pressing `/` opens
search on a documentation page. The editor keeps its own keys. Script enhances
the directory, search, copying, image inspection and current section indicator.
Article text, the entire directory, images, example links and reference tables
remain available with JavaScript off.

For worked examples, load the source through the public parser and checked share
encoder at build time. Every Kimberling row opens a draggable example. Most use
the same scalene triangle. Move the apex for outlying centers to keep the point
legible. X(30) is ideal, so draw the line through A with its direction and compare
it to the Euler line. Contest entries use the normal preview routes and supply
only the title and short topic to the documentation index. The archive keeps one
copy of the statement in the example itself.

Write these pages before the service worker enumerates files. Handle the
`docs/` navigation alias explicitly so a cached directory URL cannot fall back
to the editor. A local HTML editor on disk links to the hosted manual just as
it links to About. Opening a worked example never publishes a figure or sends a
draft to a documentation service.

## Consequences

The installed site gains the pages, search index, screenshots and sample PDF.
The downloadable editor keeps its single-file size independent of these assets.
An external documentation service would require another deployment and
independent versioning. The in-tree manual ships with the editor and uses its
own catalogue.

Check the whole public catalogue, fragments, example decoding, numbers, goals
and image paths in the manual tests. Check both screen sizes, search, direct
links, script-free navigation, opening figures and the offline app in browser
tests. If a tool or route changes, update its matching workflow and refresh
the affected screenshots.
