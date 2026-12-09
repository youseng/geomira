# ADR-0087 Points satisfying a condition

## Context

Olympiad statements define points by a condition on a given object: "P on segment BD such
that PA = PE", "P on BC such that ∠APB = 45°", "P on ω such that ∠APB = ∠XYZ". Geomira could
only reach such points by building the locus by hand and intersecting it. The maintainer asked
that every solution be created at once (P, or P_1, P_2, … for every possible solution,
including those undefined in the current figure), that the given object be respected, that "no
solution" and "infinitely many" be reported in words, and that names stay attached to their
solutions while dragging and across save and reopen. A locus mode ("P such that …" with no
object) builds the locus and a free point on it.

## Decision

1. **Condition tools (kernel, family `points`, export `numeric`).** One tool per condition
   family, each with overloads `tool(carrier, …data)` (a solution on a line, segment, ray,
   circle or arc) and `tool(…data)` (the locus itself):

   | tool | condition | locus |
   |---|---|---|
   | `equidistant(A, B)` | PA = PB | perpendicular bisector |
   | `at_distance(A, r)` / `(A, X, Y)` / `(A, X, Y, k)` | PA = r, PA = XY, PA = k·XY | circle |
   | `sees(A, B, θ)` / `(A, B, X, Y, Z)` | ∠APB = θ (undirected) | two arcs through A, B |
   | `dsees(A, B, θ)` / `(A, B, X, Y, Z)` / `(A, B, l, m)` | ∡APB = θ (mod 180°) | circle through A, B |
   | `in_ratio(A, B, k)` / `(A, B, X, Y, Z, W)` | PA = k·PB | Apollonius circle |
   | `angle_from(A, B, θ)` / `(A, B, X, Y, Z)` | ∠PAB = θ | two rays from A |
   | `dist_line(ℓ, r)` | dist(P, ℓ) = r | two parallels |
   | `equidistant_lines(ℓ, m)` | dist(P, ℓ) = dist(P, m) | the two bisectors (midline if parallel) |
   | `area_point(A, B, k)` | [PAB] = k | two parallels to AB |
   | `sq_sum(A, B, k)` / `sq_diff(A, B, k)` | PA² ± PB² = k | circle at the midpoint / line ⟂ AB |
   | `equal_power(ω, γ)` / `at_power(ω, k)` | pow(P, ω) = pow(P, γ) / = k | radical axis / concentric circle |

   Points where the condition is undefined (A and B for ∠APB) are excluded: when such a point
   lies on the carrier, the other solution comes from Vieta's formula (exact), and the excluded
   one stays a candidate whose verdict is "not a solution: the angle at P is undefined at P = A
   or P = B".

2. **Structural labels, no history.** Every candidate carries a label computed from the figure
   alone, with the existing low-level selectors (SPEC §7): for a two-piece locus `orient(±)`
   names the piece (for `sees`, the arc on the left / right of A→B) and `along(±)` the position
   on the carrier (the second label of the common-tangent form, `Cand.side2`); for a one-piece
   locus `along(±)` on a line, `orient(±)` on a circle. A label is computed on the full carrier
   and full piece before the range check, so a solution that leaves its segment becomes
   Undefined ("no solution: this branch lies outside the segment") and never takes over another
   slot. `ranged` pairs count only valid candidates, so a single valid solution is selected
   without a selector; a call with up to four candidates still needs one in every field
   (ADR-0043).

3. **None and infinitely many.** No valid candidate → Undefined "no solution: no point of the
   segment BC satisfies …"; the carrier equal to a piece → Undefined "infinitely many: every
   point of the line satisfies …".

4. **Statement `such that` (lang).** `<names> on <object> such that <condition>[, selectors or
   phrases]` and `<name> such that <condition>`. A bare two-letter object after `on` is the
   segment (`on BC`); `line BC`, `ray BC`, `segment BC`, `circle(ABC)` and named objects are
   read too. `∠` is undirected (the default), `∡` directed. The statement expands into ordinary
   definitions, one per slot (`P_1 = sees(segment(B, C), A, B, 45, orient(+), along(+))`, …), so
   files and share links keep one canonical line per object and every existing law applies. One
   possible solution → P; several → P_1 … P_n, all created. A ranker (`near(B)`, "closer to B")
   gives one P. Phrases: "closer/nearer to X" = `near(X)`, "farther from X" = `far_from(X)`,
   "inside/outside ω", "on the same/opposite side of AB as X". Locus mode writes `loc_P = …`
   and `P = on(loc_P, t)` at a deterministic position. Conditions matching no condition tool
   but stating a claim on one line-like or circular carrier go to the universal solver (6).

5. **SPEC §7 amended: stored hints.** A condition outside the table (a cubic such as ∠APB =
   ∠CPD, ∠PAB = 2∠PBA, undirected ∠PAB = ∠PCD, PA·PB = k) has up to six solutions on a line, and
   for three or more real roots no labelling read from the figure alone can keep names (a root
   survives while two others merge and reappear on its other side). For those, and only those,
   a solution's definition stores a *hint*: the carrier parameter of the solution when it was
   last placed. The tool reads only its own stored hint, which is document data (saved, shared,
   reproduced), never a previous value. The editor updates every hint to its root's new
   parameter during a drag, inside the drag's coalesced edit, so names follow continuity; a
   saved file reopens identically.

## Consequences

- SPEC §6.2 (tools), §7 (labels; stored hints) and §11.1 (the statement) are updated.
- `packages/kernel/test/selector-check.test.ts` (frozen): its hint text lists every branchable
  tool, generated from the registry, so the new tools change one line.
- `packages/kernel/test/laws/l3-oracle.test.ts` (frozen) gains a line: every overload of `sees`
  needs a selector, so its defined values are compared, with random selectors, in the new
  `l3-conditions.test.ts` (no line is removed or loosened).
- Conics as loci (PA + PB = k, |PA − PB| = k, dist(P, ℓ) = PA) are left to a later run, except
  through the universal solver.

## Alternatives

- Rank solutions by position on the carrier (first, second…): deterministic but names swap
  whenever two solutions merge and reappear. Rejected for the condition tools; still the order
  used to number solutions at creation.
- Read previous values (continuation from the last frame): forbidden by SPEC §7 and not
  reproducible from a file. The stored hint is the reproducible form of the same idea.
- Directed angles everywhere: fewer pieces, but "∠APB = 45°" in a statement is undirected; ∡ is
  available as an opt-in.
