# ADR-0118 • Isolated solutions, midpoints and projective joins

## Context

An isolated solution may have two records in the document, the condition track and the named point selected from it. Enumerating both as independent marks creates duplicate statements. The midpoint and projective tools also imply short incidences absent from the original closure. These can occupy the first tier in a drawing that is entirely explained by the construction.

## Decision

Use the following rules for defined objects. [ADR-0107](0107-discovery-derivations.md) still requires the actual claim's non-degeneracy conditions and a complete witness.

### Isolated points

The two-argument `condition_member(track, "choose")` returns the track itself only when that track is a point. Retain their equality for inspection. In the scan and triangle matching, use the chosen member once. Never merge points just because their coordinates agree. For an isolated solution of a hosted condition with mode `all`, `near`, `along+`, `along-`, `orient+` or `orient-`, record membership on its actual host. Exclude a free placement, an unconstrained locus, a region, the plane and an undefined member. Treat a path as branch sensitive in the additional challenges of [ADR-0110](0110-confirming-and-ranking-discovery.md).

### The same midpoint in two descriptions

For finite points and distinct endpoints X and Y, `2M = X + Y`. Two midpoint facts with the same endpoints imply equal midpoints. Given equal midpoints and a shared endpoint the opposite endpoints are equal. Both recorded facts are required. For the segment or ray defined by those endpoints, the midpoint has parameter 1/2 and belongs to the range. An arbitrary segment with the same supporting line supplies no such conclusion.

### Projective maps

Only consider actual finite, distinct, nonparallel joins with a well-defined concurrence predicate.

- In a nontrivial projective involution of the real plane a representative matrix has square a positive scalar times the identity. Positivity follows by determinants in dimension three. After scaling, its eigenspaces have dimensions one and two with opposite signs. The joining line of each nonfixed point and its image contains the one-dimensional eigenspace, since adding or subtracting the two representatives isolates that component. Three distinct such joins are concurrent.
- For `circle_to_centre`, the translation preserves the defining circle and fixes each end of its axis, the diameter through the selected point and the center. Use a coordinate t on the conic taking those ends to zero and infinity. The induced projectivity is `t ↦ kt`. In coordinates `(1:t:t²)` the chord of p and q is `pq X − (p + q)Y + Z = 0`. Thus the crossed chords of r and ks, and s and kr, have equal coefficients of X and Z and meet on `Y = 0`, the axis. The same incidence holds at a fixed endpoint by continuity when the lines are defined and distinct. Require two distinct source points on the invariant circle, identified images under this map and the actual nontrivial axis. No inference from a visually close circle.

## Consequences

A valid witness lists each source, identification or incidence it uses. If a shortcut is unavailable, the ordinary confirmation and ranking still apply. [Hosted conditions and bounded ranges](../../packages/discovery/test/hosted-conditions.test.ts) and [the two projective configurations](../../packages/discovery/test/inline-projective.test.ts) include seeded examples, wrong carriers and degenerate cases.

## Alternatives

A distance threshold would confuse nearby points. Merging all equal carriers loses range information. A general homography need not fix a point on all its image joins. Restricting the projective rules to maps whose definitions give the stated hypotheses avoids those inferences.
