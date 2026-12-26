# ADR-0283 • Present one figure without exposing the editor

## Context

An author may already be mirroring a laptop. A browser can refuse full screen or take
Escape itself. A valid draft normally applies on blur (ADR-0075), which could publish
a later construction as soon as Present takes focus. The editor also accepts links,
asynchronous document switches and shortcuts independently of its canvas.

## Decision

- Put **Present** beside View (ADR-0278), inside View on phones. Hold the text draft
  before taking focus. Offer to show the last valid figure when a draft is pending.
  Returning leaves it pending until another deliberate text action. During presentation,
  reject stale editor callbacks and keep the mounted editor outside the page DOM.
  Defer incoming links, dropped files and notices until the author returns.
- Request full screen on entry. The window-filling board works independently of the
  browser's full-screen state. Exit always shows a blank surface with two choices.
  Only **Return to editor** exposes the workspace. Keyboard and pointer input belong
  to the board while it is open. The bindings also supply the shortcut help.
- Paint only the projected display (ADR-0282), its text boxes and the question. Never
  pass authoring data to the renderer. Use the canvas label face, shared controls and
  icons, and an independent Light or Dark preference under `geomira.present.scheme`.
  A missing preference starts in the current page colours. A denied write leaves the
  choice usable for this presentation. No document or history change is involved.
- Divide the available CSS size by the board scale, lay out at that logical size and
  paint to the actual raster. Map every pointer and wheel position back through the
  same transform. The scale is the smaller of width/800 and height/450, clamped to
  [1, 3], times the selected text factor. This enlarges marks, points and lines too.
- Preserve the world rectangle of a saved frame. Keep a centred saved zoom when no
  frame is known. Fit the union of unframed views once on the starting geometry.
  On entering a view only, zoom out for displaced visible points, stopping at one
  third and offering Fit if necessary. Never chase the pointer during a drag.
  Keep room for the fixed controls on short screens. Fit takes a snapshot of the
  visible world bounds. Pan and zoom retain the world centre and relative zoom
  so each screen can use its own size and aspect ratio (ADR-0287).
- Choose automatic label places against the projected union, then use the current
  view's actual objects, drawing order and opacity. Choose the drawing layer
  before omitting zero-opacity objects. For a masked object with several layers,
  reserve its place only if an eligible view actually shows it. Animate only the display list.
  New objects fade in over 250 ms and leaving ones out over 150 ms. Match geometry
  by identity, interpolating only compatible paths. Reduced motion, a key or a press
  ends motion immediately.

## Consequences

The board can change dimensions and theme independently of the text and canvas the
author returns to. The three desktop header references change with the new action beside
View. At 1280 px retain the 60 px header in both builds. The first layout put the claim
field in a second row. This shortened every internal canvas and PNG by 29 px. Retain
the same workspace by adjusting the gaps and secondary icons, wrapping the internal
field only below 1241 px. Keep the Test button legible on both themes. Extend
`flows-design.spec.ts` with the width and contrast checks. At the boundaries for the
compact header, require the same full document title as the classroom laptop test.
Allow the internal claim field to grow with the viewport. This keeps the document
title readable without moving the claim field onto the canvas. Keep the phone, canvas
and exported image references and every existing pixel threshold. Add four public board references and the coach screen
with only its running clock masked. Use the native CI attachments for all eight.

The scene API,
document representation and editor's own layer, label and fit behaviour stay intact.

## Alternatives

Reusing the editor canvas with its controls hidden would still expose editor effects,
shortcuts and accessible content. Enlarging only the font would leave construction
marks too small. Fitting each reveal separately would cause unnecessary camera motion.
Animating the actual document would create intermediate mathematical configurations
that the author never chose.
