# ADR-0328 · Reuse unchanged strokes during a drag

## Context

The drag benchmark redraws 300 objects in the editor and 150 in Present.
Moving one point can leave most strokes unchanged. On a software-rendered
canvas the circles and dashed lines cost time every frame. Automatic label
placement also clipped arcs against boxes far inside their circles.

## Decision

- During an active drag, compare consecutive display lists. Keep runs of
  at least twelve unfilled items whose IDs, drawing order, paths, colours,
  widths, dashes and opacities match. Draw those runs to transparent
  surfaces at the backing resolution and composite them in their original
  order. Limit retained surfaces to five and their total area to four
  mebipixels. Fall back to direct rendering when a surface is unavailable.
- Keep the original geometry, hit testing, label placement and halos.
  Cache measured text widths for one drag, clearing on font load. Repaint
  from vectors when the drag ends. Never use the surfaces for export or
  for a layered focus slide.
- Reject label boxes wholly inside or outside a circle with a pixel of
  clearance before clipping. Compare with the full clipper at boundaries.
  Reuse the immutable list of value kinds during evaluation.
- Report an absent raster timing event in the benchmark. Report the
  newer Chromium resource timing separately. Its duration can be much
  shorter than the main thread paint work. Keep the same 120 frames,
  accounting, undo and reset assertions and 8 ms budget.

## Consequences and alternatives

An editor with many moving objects or a very high pixel ratio may get
little reuse. Compositing a transparent surface can change antialiasing
by a shade during a drag. A single background containing every static item
would change the order at crossings. Freezing labels could hide collisions.
Neither is used.

`drag-layers.test.ts`, `label-arc-distance.test.ts` and
`drag-frame.spec.ts` cover reuse, clipping and the interactive workflows.
