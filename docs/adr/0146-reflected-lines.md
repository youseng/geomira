# ADR-0146 • A reflected line and its axis

## Context

[ADR-0122](0122-similarity-carriers.md) carries incidences under similarities using the represented pairs of points. The intersection of a mirror with a line on the drawing need have neither its own name nor a separate reflection. This omitted the common endpoint needed to read some reflected angles.

## Decision

Use the reflection map declared by the registry, with a line as its pointwise fixed curve. For each known line or circle and its image, consider the first 40 marks on the mirror, the existing map point bound. If a finite mark on the mirror also belongs to the source, record it on the image carrier. Include both incidences, their actual aliases and the map in the derivation. The inverse uses the same reflection. Range questions stay separate. The [angle equations](../../packages/discovery/src/angle-maps.ts) already send the source direction to twice the axis direction minus the source direction modulo 180°.

For a line and its reflected line, check that all three pairs of directions including the axis are nonparallel under the ordinary claim guard. The unique crossing of the original line with the axis is fixed and therefore on the image line too. Record the concurrence as a construction instance with its reason. No measurement can supply the reflection itself.

## Consequences

The result applies to saved transformations and inline reflections. A coincident or perpendicular pair of source and mirror lines, or parallel lines, do not supply the three-line claim. The [tests](../../packages/discovery/test/reflected-lines.test.ts) also exercise a missing mirror premise, a segment outside its range and termination when the first mark on a carrier comes from reflection.

## Alternatives

Equating ordinary angles directly would require a separate check of ray orientation. Adding a point to the saved drawing just to express a concurrence would change the construction.
