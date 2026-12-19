# ADR-0156 • Angles on diameters

## Context

A diameter circle can be the first object drawn, with only one more
point marked. There are then too few marks to apply the inscribed angle
relation to two vertices. Even the right angle at the third point could
reach the top of the results. Parallels to other normals could follow it.

## Decision

Insert a directed angle row for PX and PY at every other known point P
of a circle with diameter XY. With center O, the dot product of PX and PY
equals OP² minus OX², hence vanishes. Read XY from the diameter constructor
(including inline definitions) or require two distinct circle marks whose
join contains the known center. In the latter case a line through the
center meets a nonzero circle in two antipodes.

Use the existing limit on marks per circle and the usual nonzero arm and
direction checks. Attach the construction or center and chord incidences,
the membership of P and the identifications of equal carriers and points.
The integer combination retains those sources. Inspection reconstructs
the same row, including any earlier displayed premises.

## Consequences

The working list can omit a right angle and its immediate direction
consequences. [The tests](../../packages/discovery/test/thales-directions.test.ts)
check exact rational triangles at 80 seeded placements, inside and outside
a named definition. They also exercise a missing membership, a chord
missing the center, collapsed arms and inspection from the hidden list.
An accidental alignment of free points supplies no row.

## Alternatives

A screen for near-antipodal positions would treat a measurement as a
premise. Constructing an extra point on every candidate circle to use
the four-mark rule would spend search time and require a new choice of
point just to recover a relation between existing marks.
