# ADR-0305 Share a label across visible layers at one point

## Context

The map `sqrt_bc(A,B,C)` interchanges B and C. With both layers visible,
the old layout printed two labels at each location. A fixed point on an
inversion circle had only its source name because the image dot was
already suppressed. A third layer can put another name at the same place.

## Decision

In the scene, use the existing point coincidence test in world coordinates.
Index the positions in cells one length band wide, checking neighboring
cells too. A group must fit inside the band in both dimensions. This keeps
a chain of individually close points from connecting distant ends.

Join the visible captions in drawing order with a slash when at least two
drawing layers contribute. Use the first drawn label's color, opacity and offset.
Keep every individual label for editing. An object in multiple layers
contributes once. Hidden, transparent, unlabelled and undefined points
contribute nothing. A fixed managed image can supply a name without a
second dot. Suppressed duplicate roots still supply no extra name.

In a group, use primes for generated image suffixes. B and C* read
**B/C′**. If another visible label already uses C′, retain C* to
distinguish it. Respect explicit label text, parse each piece independently
and show identical runs once. Single layers keep their usual names.
The symbols in Objects, Text, claims and saved files do not change.

Layout measures and places one full label. For automatic placement, first
try directions that fit it on the sheet. User offsets take precedence.
The same runs are used for picking, Present, handouts and exports. TeX
accepts a slash between names in math mode. A presentation may reserve
the final position before the reveal, but only the current view contributes
text.

## Alternatives

Screen-distance grouping could give unrelated points a single name when
zooming out. Combining the actual objects would change their dependents,
drag behavior and undo history. Remembering a grouping from the previous
view could disclose a later name or leave a stale label after a drag.

## Consequences

`layer-labels.test.ts`, `present-layer-labels.test.ts`,
`shared-labels.test.ts` and `layer-labels.spec.ts` cover the interchange,
fixed points, visible names, conflicts, live separation and return, narrow
screens, saving and reopening, label picking and export. The
[worked figure](../../examples/manual/swapped.geo) has three saved views.

The ten text reference files under
`packages/export/test/__snapshots__/{reflection-layer,fixture-display}`
record the new fixed and paired labels for SVG, both TikZ outputs and both
Asymptote outputs. In the display fixture, H′ is already a name, so its
coincident image partner retains the star. The geometry and the original
assertions remain intact. The label change follows [ADR-0010](0010-scene.md)
for visibility, individual styles and offsets.

In `packages/scene/test/opacity.test.ts`, the mirror fixes B. The original
lookup by the single name B no longer found the label with both layers
visible. Check the shared caption B/B′ by the source id and the single
caption B after hiding the reflected layer. Both must have the same exact
opacity of 0.25 required by [ADR-0029](0029-style-card-and-repeated-constructions.md).
