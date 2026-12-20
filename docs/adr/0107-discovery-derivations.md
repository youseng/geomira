# ADR-0107. Explanations and costs for discovery

Amends [ADR-0039](0039-no-trivial-facts-in-what-is-special.md), decisions 2–4 and 7–8.
The search still uses the local test. A derivation measures what a solver could infer from
a figure and earlier displayed facts. It does not certify that a sampled statement is true.

## Context

The previous closure discarded a merge's cause as soon as it united the two classes.
The angle lattice decided membership without retaining the integer combination. A direct
midpoint guarantee and a cyclicity found by chasing several angles looked equally routine.
Listing every earlier display key as a premise also obscured which statements actually mattered.

## Decision

1. Keep the membership query `Knowledge.derives` for candidate screening. Use
   `Knowledge.explain` to request a derivation for a particular statement. It has a rule family,
   a cost, the actual displayed parent keys and a topologically ordered list of steps ending in
   the requested claim key. Each step names its rule, output and inputs. The only inputs that
   need no earlier step are the displayed parents. All terms use construction keys or document
   ids, so renaming an object does not change the reasoning.
2. Save the evidence for class merges separately from the compressed union–find tree. A merge
   of lines records the two distinct shared points and their incidences. A circle merge uses
   three pairwise distinct points. A change of representative needs a path of equalities.
   Keep the reasons for perpendiculars, midpoint and diameter rules, radii, ratios, map
   incidences, the pencil and section rule, and the sources of every angle equation. The
   synchronous editor dependency check builds the same closure without this evidence store.
3. A direct registry guarantee, definition, displayed premise or relabelling of a known
   statement has cost zero. Applying a geometric rule or a transitivity step costs one in
   addition to the costs of its immediate premises. Count a repeated input to one rule once.
   This is a derivation tree cost. When two branches reuse a subderivation both branches
   contribute to cost, though the output only lists that dependency once. A supplied library
   derivation contributes its own cost and the keys of the identifications it actually uses.
4. Each angle pivot carries signed integer coefficients of the original rows. Replaying them
   must give the exact variable coefficients of the target and the same constant modulo 180°.
   No row is divided to remove a common factor. In a combination each nonzero coefficient
   contributes its absolute value, plus the cost of establishing that source row's premises.
   The initial modulus row is free. A zero vector obtained by identifying directions costs
   one application. For multiple target congruences every row has to follow. Compare a direct
   row in either sign, a signed pair of rows and the combination from the echelon basis.
   For a pair, one summand must involve a chosen variable of the target. Pick the shortest
   index for such a variable and try its first 32 rows with each sign, looking up the
   remainder directly. This avoids turning a two-midline observation into a long chase
   through unrelated circles. The constant is always
   reduced modulo 180 before using any smaller constant pivot, so a refinement of the
   modulus also needs evidence. Cache at most 64 successful equations with at most eight
   original coefficients after completing a lattice. Opposite signs reuse negated weights.
   Orientation and the equalities identifying a particular claim's arguments remain specific
   to each query.
5. Use the least costly sound witness found among the routes examined, including earlier
   displayed prefixes. This is a bounded search, with no assertion of global optimality.
   On ties use stable iteration order. The finder supplies the preceding snapshot when
   extending a prefix. Rebuilding from the same ordered premises also supports the comparison.
   Preserve earlier witnesses even when a later merge picks another representative or a new
   congruence changes a pivot. One displayed class supplies its links together under the class
   key. Insert the library as a batch. A claim without a complete explanation cannot be hidden
   on the strength of a screening result.
   Standalone callers without a preceding snapshot may synchronously reconstruct at most
   64 displayed groups. For longer lists they use the first 64 groups for explanations to
   preserve earlier costs. Screening always sees every premise. For bulk inspection
   `Knowledge.explainCurrent` considers all current premises without visiting earlier snapshots.
   Its cost can differ from the best across prefixes. The finder supplies its own
   sequence of snapshots in the job, bounded by the result budget (50 by default).
6. Refuse unsafe integer inputs, products, differences, accumulated weights or costs. A failed
   insertion must leave the entire basis intact. In particular the later subtraction can
   otherwise mask rounding of the product. For m = 2⁵² the rows (1, m − 1) and (0, 2) cannot give
   (3, m) because the required difference is odd. The rounded product alone would make the
   difference even. Bound the support of an expanded integer combination at 256 original
   rows and each published derivation at 1,024 steps. An imported derivation may end at
   a displayed group key. Require its inputs to be declared parents or earlier steps, with
   distinct step outputs, safe nonzero coefficients and a safe nonnegative cost. Exceeding
   a limit discards that route.

### Unavailable and degenerate premises

Only use guarantees of available definitions. Check named objects in the current evaluation,
and evaluate anonymous subexpressions as they are registered, including those in guarantees.
A circle through three collinear points has no circumcentre. Assuming that it had one would
identify parallel perpendicular bisectors. A spiral with one source point cannot identify
two different images of it. Even a valid orthocentre H may coincide with the vertex A, in
which case the line AH gives no perpendicular. Skip a length ratio with a zero denominator.

A foot at an endpoint still supplies incidence. A parallel through a point of its reference
line still supplies a direction. An actual claim of three collinear points or two parallel
lines requires distinct ones, so check the claim kind's non-degeneracy conditions before
returning a public derivation. Evaluation can veto a premise or a result. Every positive
inference still comes from the declared rules.

Two parallel lines sharing a **finite** point are the same line. Every parallel in a
direction contains its point at infinity, which cannot justify such a merge. Track the
ideal points among anonymous terms as well as named objects, including after substitution.

### Incidence on bounded curves

A segment or ray has a supporting line. An arc has a supporting circle. Two equal carriers
can have different ranges. The `on` claim requires membership in the range as well. Keep
carrier incidences for collinearity, tangency and angle rules. Require a direct incidence on
the actual bounded curve or transport from that exact curve's preimage for `on`. Treat
anonymous curves whose ranges are unknown conservatively. A projection onto a segment or
ray, including the midpoint of a reflection, is guaranteed on its supporting line alone.
Likewise an inversion can take the carrier of a segment to a circle through its centre
without the image arc containing that centre.

### Ordinary angles in this drawing

An ordinary sum of 90° and one of 270° have equal residues modulo 180°. To infer a sum or a
difference of two proper ordinary angles α and β, record both orientations and distinguish
the two halves of the range. Cosine decreases strictly between 0° and 180°, so α + β > 180°
exactly when cos α + cos β < 0. Similarly α > β exactly when cos α − cos β < 0. Require the
deciding sign outside the existing dimensionless band. A sum congruent to 0° can only be
180° for proper angles, and a difference congruent to 0° can only be 0°. Straight, zero
or ambiguous orientations give no such inference. This permits a local derivation only
while the configuration retains these orders. Reporting still requires confirmation.

### A chord and its perpendicular diameter

Require four pairwise distinct points D, E, M and K of a known circle with a proper
noncollinear base and the length equalities MD = ME and KD = KE. Both M and K lie on the
perpendicular bisector of DE, so MK is a diameter. Normalize the circle to the unit
circle with M = 1 and K = −1. Then D and E are conjugate and (D − 1)/(D + 1) is purely
imaginary. Dividing it by its conjugate gives −1, hence harmonic(D, E, M, K). This also
holds with the two pairs exchanged. All three premises must be recorded. The rule is
checked over the rationals in `harmonic-diameter.test.ts`.

### Consecutive images under a direct similarity

Let X, Y = S(X), Z = S(Y) be three pairwise distinct points for the direct similarity
S(z) = kz + b. Then Z − Y = k(Y − X) and Z − X = (1 + k)(Y − X). Thus both directed turns
from XY and from XZ to YZ depend only on S. Share those turns between triples belonging to
the same map, recording the image declarations and any equalities joining their endpoints.
A vanishing side, in particular for k = 0 or k = −1, supplies no row. A reflection does not
satisfy these identities. See the exact and collapsed cases in `angle-iterates.test.ts`.

## Consequences

A short derivation can be inspected all the way back to definitions and actual displayed
premises. The finder may miss a shortcut, particularly in a large lattice with many equivalent
integer combinations. A membership query can succeed without a publishable witness if expanding
the source coefficients would overflow. Only the full witness is a reason to hide the result.

## Alternatives

Counting the pivots touched during reduction would change with the column order and would
understate how many original equations were needed. Searching all integer combinations for
a minimum would make interactive work unbounded. Re-running the whole closure once for
every subset of displayed premises would also grow exponentially.
