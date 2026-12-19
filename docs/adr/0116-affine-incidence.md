# ADR-0116 • Short incidence consequences of affine definitions

## Context

The supplementary search can join two points or take a midpoint without adding an object to the drawing. This exposes many consequences of the definitions. For example, let P and Q be the midpoints of AC and AB, and G the centroid of ABC. The midpoint of PQ is A + 3/4 (G − A). Reporting that point on AG as unexplained obscures other findings. [ADR-0039](0039-no-trivial-facts-in-what-is-special.md) requires a sound reason for every hidden statement.

## Decision

Use a bounded construction rule in [affine.ts](../../packages/discovery/src/affine.ts). Traverse the drawing once in construction order, including temporary objects for inline arguments. A finite named point can stand for an independent vector variable indexed by its object id. We assume no relations between these variables, even when two positions in the drawing coincide. An identity in the variables holds on substituting the actual points, however they were constructed.

Expand the following point-valued calls on references to earlier finite points. The ordered coefficients sum to one. Store only nonzero coefficients, using exact rational arithmetic throughout.

| Definition         | Result          | Ordered coefficients |
| ------------------ | --------------- | -------------------- |
| `midpoint(A,B)`    | (A + B) / 2     | 1/2, 1/2             |
| `centroid(A,B,C)`  | (A + B + C) / 3 | 1/3, 1/3, 1/3        |
| `translate(X,A,B)` | X − A + B       | 1, −1, 1             |
| `reflect(X,P)`     | 2P − X          | −1, 2                |

A full `line(A,B)` has anchor A and direction B − A. Only this two-point overload supplies a line. In particular a segment, ray, outside range or ideal endpoint cannot supply one. Unsupported point constructors contribute at most an independent symbol. The four expanded tools and the line require their exact arities and direct references, with no selectors. A line mirror cannot act as a point mirror.

### Incidence checks

Write a point and its vector of coefficients with the same letter. A vector equality compares every coefficient. A proportionality test takes a factor from one nonzero coefficient and verifies the equality on the entire support. A missing coefficient, unequal supports or zero direction fails the test.

| Statement            | Exact check                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `equal(P,Q)`         | The two ids differ and P = Q.                                                                                                   |
| `on(P,line(A,B))`    | P − A = t (B − A).                                                                                                              |
| `collinear(A,B,P,…)` | Each additional point satisfies that same test, with its own t.                                                                 |
| `parallel(l,m)`      | The second direction equals a nonzero multiple of the first, and the anchors differ by a nonzero vector outside that direction. |
| `concurrent(l,m,n)`  | All three lines have the same point at three constant rational parameters.                                                      |

For concurrency write the first two lines as A + s u and B + t v. Choose two symbol rows with a nonzero determinant of u and v. Taking determinants with v on those rows gives a candidate s = det(B − A, v) / det(u, v). Set X = A + s u. Check that X minus the anchor of **each** remaining line is proportional to its direction on **all** rows. This also covers the three medians of a triangle whose centroid has no object. No intersection coordinate from the drawing supplies a parameter.

### Non-degeneracy and replay

- Use the drawing only to reject a route. Require finite points within the kernel's argument limit, with floating-point resolution finer than the length band. Check that each expanded point matches its affine combination within that band and each full join has its defining anchor and direction.
- Require the inputs of each expanded call to be pairwise separated, both formally and beyond the drawing's length band. A centroid also requires all three altitudes above that band. Test every pair in a collinearity. Skip an incidence at a defining endpoint. Check the final point gaps against the same band.
- Require a parallel pair to have anchors separated from the opposite line by more than the length band and an absolute sine below the direction band. Require concurrent lines to have pairwise independent directions, each with absolute sine above the direction band. Skip a common point at any defining endpoint.
- Definitions carry zero cost. One application of a row in the incidence table costs **one**, including an n-ary collinearity checked as a single parameter list. The rule has no shown parents and its cost is independent of other discoveries. Each explanation lists the needed objects in dependency order, once per id. Inputs preserve argument order. The final step gives the factor or parameter list where applicable, and outputs the caller's original statement key.
- Limit the complete explanation to 16 steps including the point symbols, line and point definitions and final check. This fits the 14 steps for the three lines joining opposite side midpoints and diagonal midpoints of a quadrilateral. It also bounds storage per object, operand sizes and the pairwise checks. After k expanded point definitions, every point weight has denominator dividing 6ᵏ and each point has total absolute weight at most 3ᵏ. The final parameters come from ratios of these bounded differences or their two-row determinants. Per-object work is bounded independently of the size of the document. Never truncate an explanation to fit. Never recurse through a nested expression.

## Consequences

The rule can miss valid consequences of deep definitions, of maps applied through a separate transform, or of relations between the independent symbols. The existing checks and ranking still apply. This rule produces no metric or angle results.

[The property tests](../../packages/discovery/test/affine.test.ts) replay the ordered inputs and parameter lists and check conclusions and false variants over the rationals and the prime field. [The guard tests](../../packages/discovery/test/affine-guards.test.ts) cover coincidences, nearly parallel lines, ranges, malformed and missing inputs, precision limits and depth.

## Alternatives

Fitting coefficients to one drawing could turn an accidental alignment into a construction rule. Enumerating every implied point or line would increase the search space. Checking only the requested statement keeps the test local to its definitions.
