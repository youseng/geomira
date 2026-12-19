# ADR-0109. Standard triangle configurations

## Context

The previous Euler line and nine-point circle tags described selected search hits.
A solver should also see a configuration when ordinary tuple enumeration would miss it.
Adding its consequences to the knowledge makes a wrong or degenerate pattern particularly costly.

## Decision

Each triangle entry supplies a name, a reason, any required center roles and a generator
of claims over the figure's objects. The base triangle must have finite, distinct vertices
and area outside the ambiguity band. A role has only two sources. It may be given by
definition, or it may have an equality tested and displayed by the finder. The matcher
retains the keys of all such equalities in the conclusion, including those used to
identify arguments of a nested construction. It indexes one witness per triangle and
role, preferring definitions. Opposite vertices are object IDs. Triangle order and the
spelling of object names do not select the theorem.

The other premises are construction facts, such as a known side line through two
vertices. Coordinates only exclude degeneracy or select a separated subset of points
for an incidence. The ordinary claim screen enforces the claim's own non-degeneracy
conditions. Library results are proposals until the finder checks the current figure
and confirms each with the local job. Only those confirmed claims may enter the
closure and angle lattice.

Indexing scans the document and supplied roles once. A match budget counts base
triangles, entry attempts and individual search steps, including misses. The second
budget limits distinct screened proposals. Each cutoff is reported. Indexing and
search yield every 16 units. The matcher retains one representative of each repeated
claim key and states collinearity or concyclicity as one claim where possible.

### Euler line, medians and orthocenter

Write the circumcenter O as the origin. The vector H = A + B + C is the
orthocenter since H − A = B + C is perpendicular to C − B. Hence G = H/3 and
N = H/2. The four centers lie on the Euler line when distinct, GH = 2 OG,
OH = 3 OG, ON = NH, OG = 2 GN and GH = 4 GN. Only the available centers are
needed in each statement. With M the midpoint of BC, AG = 2 GM and AH = 2 OM,
cyclically. A collapsed segment supplies no ratio.

In a non-right triangle, ∡BAH = ∡OAC modulo 180° at each vertex, by the
tangent–chord theorem and AH perpendicular to BC. This gives the isogonal
conjugacy of H and O. A named isogonal construction may consequently be equated
to the other center. Omitted when H coincides with a vertex.

Reflect H in BC. Its reflection lies on the circumcircle since reflection reverses
the directed angle ∡BHC, which equals −∡BAC modulo 180° by perpendicularity.
Reflection in the foot of the altitude from A gives the same point. Reflection
in M gives 2 M − H = −A, the antipode of A. The antipode is also collinear
with A and O. These incidence statements persist in right triangles by continuity.
Repeated points are omitted from the circle claim.

The tests in `triangle-library-euler.test.ts` check all three vertices, both
orders of the triangle, alternate constructions and missing premises.

### Nine-point circle

For K the midpoint of AH, the identity H = A + B + C gives M = N − A/2
and K = N + A/2. Thus MK is a diameter of the circle centered at N with
radius R/2, where R is the circumradius. The foot of the altitude from A also
lies on the circle because the lines to M and K are perpendicular there, or
the foot coincides with an endpoint. Repeat at B and C.

State one concyclicity, each named diameter's collinearity with N, and its
length as a circumradius or as another diameter when O is missing. A known
N supplies equal radii to up to three distinct points. This identifies the
center of the whole group through the closure's equal-distance rule. With O,
one such radius gives the factor of two. A drawn nine-point circle is linked
by incidences at up to three points, even for a partial configuration.
`triangle-library-nine.test.ts` checks the complete and partial patterns and
the resulting equalities of all nine radii.

### Orthic triangle

Let D, E and F be the altitude feet from A, B and C. Require DEF to be a proper
triangle. Then ∡EDA = ∡EBA by the circle on AB. Since BE is perpendicular
to AC and CF is perpendicular to AB, ∡EBA = ∡ACF. The circle on AC gives
∡ACF = ∡ADF. State this directed equality and its cyclic permutations.
If H is available, add its collinearity with each vertex and corresponding foot.
`triangle-library-orthic.test.ts` includes an external bisector where ordinary
angle equality fails, as well as a right triangle where DEF collapses.

### Incenter, excenters and arc midpoints

Write I for the incenter and J, K, L for the excenters opposite A, B, C.
The internal bisector through A contains I and J. The external one contains
K and L. They are perpendicular. Hence A is the foot from J to KL and,
cyclically, B and C are the other two feet. I is the orthocenter of JKL.
The right angles at B and C also put B and C on both circles with diameters
IJ and KL. State the collinearities, the two cyclic sets, and the
perpendicularity of named lines or the ordinary right angle (ADR-0105).
A named foot or orthocenter of the excentral triangle gives an equality.

The circumcircle of ABC is the nine-point circle of JKL. The midpoints of
IJ and KL are opposite on that circle. They are equidistant from B and C
by the two diameter circles. The midpoint M of IJ is on the internal
bisector through A, on the arc of BC excluding A. Thus MB = MC = MI = MJ.
The other midpoint T lies on the complementary arc and TB = TC = TK = TL.
The matcher uses the arc identified by the actual role, including on
obtuse triangles. It also puts those midpoints on the respective bisectors
and on the circumcircle. A coincident vertex is never repeated in an incidence.

`triangle-library-excentral.test.ts` checks both choices, a second
intersection and the reverse midpoint construction. Incenter and excenter
constructions need side lengths. On a 3–4–5 triangle these are rational,
and the tests also exercise the exact rational rung.

### Equal tangent lengths

Pair contacts only at the same vertex and on the same incircle or excircle
of this triangle. A foot from the corresponding center to either adjacent
side line is a contact, as is the double intersection with the circle.
A chosen tangent point supplies only its source vertex. Contacts must be
distinct. The radii are equal and perpendicular to the two tangents, so
the lengths from the vertex agree by the Pythagorean theorem, including on
side extensions. `triangle-library-tangents.test.ts` checks all twelve
equalities and rejects mixed circles, repeated contacts and accidental
collinearity.

### Symmedians

Require BC not to be a diameter. Write a, b, c for the side lengths opposite
A, B, C. In barycentric coordinates the circumcircle is
a²yz + b²zx + c²xy = 0. Its tangents at B and C are a²z + c²x = 0 and
a²y + b²x = 0. Their intersection P has coordinates (−a², b², c²).
It is finite precisely when angle A is not right. Its last two coordinates
are in the same ratio as the symmedian point's, so AP is the A-symmedian.

Match a finite intersection, the pole of BC, or a point with B and C
constructed as its two contacts. Tangents may also be perpendiculars to
the corresponding radii through the points of contact. Require the actual
circumcircle, using three construction incidences or the known circumcenter
and a vertex. State membership in the drawn symmedian, collinearity with
the vertex and symmedian point, or the directed equality ∡BAP = ∡MAC
where M is the midpoint of BC or the centroid. For three named lines the
concurrency can be stated even without a named P.
`triangle-library-symmedians.test.ts` also checks a second circle through
B and C that happens to match in the current configuration.

## Consequences

The rules are incomplete. A missing object, a band-ambiguous base, a budget cutoff
or an unrecognized construction can leave a standard fact among unexplained facts.
For example, with no named symmedian, symmedian point or median witness,
the two tangents alone produce no inline symmedian claim.
Every generated claim uses existing object IDs and existing claim syntax. There is
no change to the document format, tool registry or mathematical tolerances.

## Alternatives

Matching by coordinates alone would use a current coincidence as a premise.
Adding facts about newly synthesized points would spend the local-test budget
on claims outside the user's figure. The library instead matches named objects
and keeps the identification trail on each result.
