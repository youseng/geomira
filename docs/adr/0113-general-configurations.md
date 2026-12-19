# ADR-0113. Standard configurations from construction incidences

## Context

The finder can label a familiar result after finding it ([ADR-0035](0035-finder-and-special-positions.md)). A label can omit premises. For example, three projections from one point onto three sides give a Simson line only under an extra condition on the point. Using a label as a rule would risk hiding unrelated facts. The [discovery task](../prompts/discovery-for-olympiad-solvers.md) calls for standard facts that can themselves explain other relations.

## Decision

Each entry has a name, its explanation and a matcher over the construction closure. Read only definitions, registry map facts and closure classes. The input knowledge contains no displayed facts, so these entries have no identification parents. Point names and claims play no part. Use coordinates to reject coincidences, ambiguous or degenerate triangles and other failed nondegeneracy conditions. For every required triangle check both its smallest altitude against the length band and its smallest angle sine against the dimensionless band. An absolute area check alone can discard well-separated small triangles. Return claims on existing object IDs. The screen can reject a proposal. The finder must check the current figure and run the local test before displaying a proposal or adding it to the closure and angle lattice.

### Simson line

For a noncollinear base triangle ABC, require a fourth point P on the circumcircle and distinct perpendicular feet X, Y, Z onto BC, CA, AB. Report X, Y, Z collinear. Membership of A, B, C and P in one circle class is necessary. For each foot the closure must establish both side incidence and perpendicularity of the line to P. This covers an intersection with a perpendicular as well as the foot tool.

In the generic case the two right-angle circles give ∡XYP = ∡BCP and ∡ZYP = ∡BAP. These angles agree modulo 180° because A, B, C and P are concyclic. A foot at a vertex is allowed by continuity provided all three feet remain distinct. A source at a vertex is excluded.

### Miquel point

For a noncollinear base triangle ABC and D, E, F on the lines BC, CA, AB, require M to belong to both (AEF) and (BFD). Require all seven points finite and pairwise distinct and all three corner triples noncollinear. Report C, D, E, M concyclic and, when (CDE) is named, M on it. Cycle the vertices to cover each possible pair of given circles. Side extensions are allowed.

Indeed ∡DME = ∡DMF + ∡FME = ∡DBF + ∡FAE = ∡DCE modulo 180°. A double intersection at F fails distinctness.

### Radical axis

Given two defined circles with distinct centers, every common point has zero power to both. Report it on their named radical axis. Two distinct common points determine that axis. Report them collinear with each further named point of the axis, and report their line perpendicular to the line of centers when both lines are named. Subtracting the two powers cancels the quadratic term and gives a linear equation with normal parallel to the line of centers.

A single point at tangency supports incidence. A chord needs two distinct points. A nested circle definition or radical axis is allowed in a premise. Check the values of nested circles with the kernel on the screen's existing value map. Only full lines and circles can be named in an incidence conclusion, since being on a carrier says nothing about the range of a segment or arc.

### Radical center

For three circles with noncollinear centers, report their three radical axes concurrent. If a named point lies on two axes, report it on the third. If the third is given by two distinct common points, also report collinearity with those points when all three points are distinct. Subtracting powers gives two independent linear equations. Their solution has equal power to all three circles, so it satisfies the third equation.

Index each known axis by its pair of circles, including common chords. Match triples only when all three pairs are represented. The center triangle must have its minimum altitude and minimum angle sine outside the corresponding decision bands. Disjoint circles are allowed.

### Spiral similarity

For a direct similarity fixing S with A ↦ C and B ↦ D, let X be a point on both AC and BD. Require six pairwise distinct finite points and noncollinear XAB and XCD. Then X, A, B, S are concyclic, as are X, C, D, S. Also report incidence of S with either circle when named.

In complex coordinates based at S, C = qA and D = qB for q different from 0 and 1. AC and BD have directions (q − 1)A and (q − 1)B. Thus ∡AXB = ∡ASB = ∡CSD = ∡CXD modulo 180°. Since CB = DA as complex products, exchanging B and C gives the companion pairing when AB and CD have a named intersection. Each pairing has its own distinctness and noncollinearity checks.

Use the named `spiral_center(A,B,C,D)` definition or two point images under the same direct map with a declared fixed point. Translations have no finite center. When X = S, or X is an endpoint or ideal point, decline that pairing. The tests include a case where X = D and nearby samples are valid.

### Work and verification

Build lookup tables in chunks of 32 objects, terms or memberships, with an additional yield before evaluating an inline circle. Index radical axis terms and spiral center definitions during this pass so a late definition has the same chance as an early one. Interleave the entries. Every yielded match attempt, including a failed step, counts against the shared configuration pattern limit. Yield control after 16 attempts. Deduplicate by the claim kind's canonical key. A second limit bounds retained proposals. Report truncation in either case.

Each entry has a separate test file under `packages/discovery/test/configuration-library-*.test.ts`. Check the generated statements on random triangles and their reflections. For rational constructions, evaluate over Q and exercise the exact prime-field rung with cryptographic entropy and a small rational budget. Respect selector and radical exclusions. Feed the facts into the closure and angle lattice and check that false substitutions do not follow.

## Consequences and alternatives

A missing object, an incidence outside the closure, an ambiguous separation or an exhausted budget can prevent a match. The regular finder remains available in those cases. Exhaustive tuples would multiply the work on a dense figure. Numeric coincidence alone would allow a free point placed on a line to act as its constructed intersection.
