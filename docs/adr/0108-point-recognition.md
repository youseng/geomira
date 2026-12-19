# ADR-0108. Recognizing triangle points by position

## Context

Two altitudes can locate the orthocenter without an `orthocenter` call. A point where
two reflected lines meet can have a useful Kimberling index. The finder should propose
both identifications. A free point dragged onto a center can have exactly the same
coordinates today and separate from it on the next drag.

## Decision

1. Search the construction in document order. A `triangle` statement expands to a
   three-vertex polygon. Give polygons with three direct point references first priority.
   Then alternate between triples of free points, definitions referring to exactly three
   distinct points, and triples in definitions referring to more points. Include references
   inside calls and selectors. Use the screen's free inputs at the root of each definition
   to identify free points. Names, styles, claims and assumptions supply no candidates.
   Finally, if there is room, take each finite intersection in reverse construction
   order as a possible third vertex on a side of a three-vertex polygon. This finds
   triangles introduced by the last steps even when the sides have separate definitions.
   The same attempt and triangle budgets apply. Retain each triple once, with object
   IDs in document order. `recognition-side.test.ts` exercises these completions.
2. Use only finite point values in the kernel's input range. Require every side length
   to reach the length decision band and the smallest absolute sine of the three angles
   to reach the dimensionless decision band. This guard also applies to midpoints and
   centroids, which the kernel can construct for a flat triangle. A triangle vertex
   itself is excluded as a match for that triangle. A separately defined point at the
   vertex still has its own identity.
3. Use the registry's expression evaluator on the screen's current float values.
   [ADR-0088](0088-kimberling-centers.md) gives X(1) through X(6) the computations of
   the incenter, centroid, circumcenter, orthocenter, nine-point center and symmedian
   point respectively. Use the common role for each, retaining the indexed expression
   for an indexed definition. Compute the excenter opposite each vertex, the midpoint
   of its opposite side, the altitude foot and both arc midpoints. The perpendicular
   bisector of BC cuts the circumcircle at the two points equidistant from B and C.
   `on_arc(B, C, not A)` selects the midpoint on the arc excluding A and
   `on_arc(B, C, A)` selects the other one. This choice commutes with reflection.
   After the 21 common positions of each triangle, search X(7) through X(200). An
   undefined, ambiguous or ideal result supplies no finite point.
4. Index the figure's points on a square grid with cell width
   `zeroThreshold('length', ctx)`. Inspect the target cell and its eight neighbors,
   visiting each once even when a large translation makes adjacent floating-point
   indices coincide. Keep points within one cell width in Euclidean distance.
   The same midpoint can serve triangles on either side of a shared segment.
5. A match carries the expression for the equality the finder will check. Only a
   matching construction key ([ADR-0029](0029-style-card-and-repeated-constructions.md))
   supplies a fact by definition. A positional match is a proposal. Before becoming a
   premise it must pass the current-figure and local checks and be displayed as an
   identification. Facts depending on it must identify that parent.
6. Bound the number of usable triangles, attempted center calculations (215 per
   complete triangle, including failed evaluations) and retained matches with the
   finder budget. Also bound candidate triples, counting duplicates and degeneracies,
   by `128 × max(1, triangleLimit)`, and nearby point visits, counting misses, by
   `max(128, 8 × centerLimit + matchLimit)`. These guard against a fully collinear
   drawing and dense cells. Report each limit that cuts the search. Yield at most
   eight evaluations apart and in batches of at most 128 objects, expression nodes,
   candidate triples or nearby points.

## Consequences

A positional match can fail the exact check or separate in local samples. It cannot
justify hiding another fact on its own. A nearly flat or tiny triangle, an ideal
center, or a search cut short by a budget can leave an identification undiscovered.
A repeated equality on a shared side requires only one test and one displayed result,
while each triangle keeps its own opposite vertex for the theorem library.

[Construction and equality tests](../../packages/discovery/test/recognition.test.ts)
cover every indexed definition and independent constructions, including the two
arc choices, X(20) and X(110). [Search tests](../../packages/discovery/test/recognition-budget.test.ts)
cover triangle selection, degeneracies, near misses, large translations, crowded cells
and the limits above.

## Alternatives

Looking up names or tool choices misses alternative constructions. Enumerating every
point triple spends most of a large figure's budget on unrelated triples. Treating
float coincidence as a known equality would let a single accidental position hide
real findings.
