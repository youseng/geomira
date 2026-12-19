# ADR-0182 • Transfer a radius through a perpendicular bisector

## Context

A circle can be drawn with its center at the intersection of two lines, one the perpendicular bisector of AB. Giving the tool A as the point on the circle leaves B implicit. A resulting list of concyclic points looked unexplained even when every point was given by the construction.

## Decision

[Collect](../../packages/discovery/src/bisector-radii.ts) the circles with a known center, including a center written inside the circle definition. On an explicit perpendicular bisector of two different finite points, look for a witnessed center distinct from both. If one endpoint belongs to that circle, the other has the same distance to the center. Add its incidence to the full circle on the next closure pass. Carry the bisector, substitutions, original radius and center incidence into the reason. Yield while scanning terms, centers and circles.

## Consequences

Radii, chords and membership can use this incidence. Segment and arc bounds remain separate. [Controls](../../packages/discovery/test/bisector-radii.test.ts) check both endpoint orders, exact rational and modular decisions on reflected drawings, a required shown premise, shifted centers, an unrelated radius, collapsed endpoints and incorrect substitutions.

The [symmedian test](../../packages/discovery/test/triangle-library-symmedians.test.ts) now checks both paths. The intersection of two explicit perpendicular bisectors gives all three circle incidences. With each axis built through a midpoint, the matcher still needs the tested circumcenter. The two radius perpendiculars require the center identification in both versions.

## Alternatives

Matching the two distances in the current drawing cannot justify the explanation. Using the name of the circle would miss anonymous constructions.
