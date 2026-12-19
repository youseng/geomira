# ADR-0163 • Axes of isosceles triangles

## Context

After reporting two pairs of equal radii the finder could present
the midpoint of the common chord on the line of centers as a new idea.
A related problem occurs when the axis is given by an internal bisector.
Its directed-angle equation also holds on the external bisector, so using
that equation alone to deduce equal radii would discard real information.

## Decision

For distinct X and Y, expand the difference of the squared distances to
a variable point P. It is twice the dot product of Y − X with the vector
from the midpoint of XY to P. Its zero set is a full line.

- Two distinct points on this locus determine it. A single such point
  and a witnessed normal to XY also determine it. Conclude that the
  midpoint is on the line only for a full line. The normal uses a source
  combination from the direction lattice. The bounded point scan shares
  the limit of 30 marks used for circle chords.
- In a proper triangle XOY with OX = OY the sum of the two unit arms is
  a nonzero multiple of the vector from O to the midpoint. Hence the
  locus is the internal bisector line at O. Deduce either membership of P
  from PX = PY or PX = PY from membership in that internal bisector.
  The latter uses an actual bisector term with its two arms in either
  order and a known incidence, including any identifications of terms.

Use the distance derivations of the current closure snapshot with their
original parent keys. Retain the cheapest complete witness among the
routes considered. A stated equality or incidence used here remains
visible or is expanded into its own prerequisites.

## Consequences

Repeated forms can be recovered through inspection with their earlier
premises. The [checks](../../packages/discovery/test/axis-witness.test.ts)
include exact rational chords, joins and normals, moving equalities at
both ends of a join, withheld premises, coincident endpoints, ranges,
a different triangle and the wrong bisector. Circle and direction
information alone cannot establish order on a finite segment.

## Alternatives

Looking for a small midpoint residual on the line would accept coincidences.
Doubling a directed angle modulo 180° loses the internal/external choice.
Retaining the full line and its actual hypotheses supports both uses
without assuming a branch or an ordering along it.
