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

   | tool                                                  | condition                   | locus                                   |
   | ----------------------------------------------------- | --------------------------- | --------------------------------------- |
   | `equidistant(A, B)`                                   | PA = PB                     | perpendicular bisector                  |
   | `at_distance(A, r)` / `(A, X, Y)` / `(A, X, Y, k)`    | PA = r, PA = XY, PA = k·XY  | circle                                  |
   | `sees(A, B, θ)` / `(A, B, X, Y, Z)`                   | ∠APB = θ (undirected)       | two arcs through A, B                   |
   | `dsees(A, B, θ)` / `(A, B, X, Y, Z)` / `(A, B, l, m)` | ∡APB = θ (mod 180°)         | circle through A, B                     |
   | `in_ratio(A, B, k)` / `(A, B, X, Y, Z, W)`            | PA = k·PB                   | Apollonius circle                       |
   | `angle_from(A, B, θ)` / `(A, B, X, Y, Z)`             | ∠PAB = θ                    | two rays from A                         |
   | `dist_line(ℓ, r)`                                     | dist(P, ℓ) = r              | two parallels                           |
   | `equidistant_lines(ℓ, m)`                             | dist(P, ℓ) = dist(P, m)     | the two bisectors (midline if parallel) |
   | `area_point(A, B, k)`                                 | [PAB] = k                   | two parallels to AB                     |
   | `sq_sum(A, B, k)` / `sq_diff(A, B, k)`                | PA² ± PB² = k               | circle at the midpoint / line ⟂ AB      |
   | `equal_power(ω, γ)` / `at_power(ω, k)`                | pow(P, ω) = pow(P, γ) / = k | radical axis / concentric circle        |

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
   segment BC satisfies …"; the carrier sharing a stretch with a piece → Undefined "infinitely
   many: every point of the line satisfies …" for the slot of that piece only (on a circle
   carrier and an arc piece: "… of the circle on this branch …"). Ranges of one full curve that
   meet only at an end (a segment behind a ray's vertex; the two halves of the circle on
   diameter AB for ∠APB = 90°) are not a stretch: that end is an excluded point. The overlap
   test is exact (an end strictly inside the other range, or a rational interior point of one
   range inside the other; on an arc, a second intersection through its start).

4. **Statement `such that` (lang).** `<names> on <object> such that <condition>[, selectors or
phrases]` and `<name> such that <condition>`. A bare two-letter object after `on` is the
   segment (`on BC`); `line BC`, `ray BC`, `segment BC`, `circle(ABC)` and named objects are
   read too. `∠` is undirected (the default), `∡` directed. `k·∠XYZ` is a side of a such-that
   condition (not of a claim): `∠APB = 2∠XYZ` is `sees` with θ = 2∠XYZ (no solution unless it is
   below 180°), any other use goes to `solve`. `dist(P, AE)` is the distance to the line AE. The statement expands into ordinary
   definitions, one per slot (`P_1 = sees(segment(B, C), A, B, 45, orient(+), along(+))`, …), so
   files and share links keep one canonical line per object and every existing law applies. One
   possible solution → P; several → P_1 … P_n, all created. A ranker (`near(B)`, "closer to B")
   gives one P. Phrases: "closer/nearer to X" = `near(X)`, "farther from X" = `far_from(X)`,
   "inside/outside ω", "on the same/opposite side of AB as X". Locus mode writes `loc_P = …`
   and `P = on(loc_P, t)` at a deterministic position. Conditions matching no condition tool
   but stating a claim on one line-like or circular carrier go to the universal solver (6).

5. **SPEC §7 amended: stored hints; `solve`.** A condition outside the table (a cubic such as ∠APB =
   ∠CPD, ∠PAB = 2∠PBA, undirected ∠PAB = ∠PCD, PA·PB = k) has up to six solutions on a line, and
   for three or more real roots no labelling read from the figure alone can keep names (a root
   survives while two others merge and reappear on its other side). For those, and only those,
   a solution's definition stores a _hint_: the carrier parameter of the solution when it was
   last placed. The tool reads only its own stored hint, which is document data (saved, shared,
   reproduced), never a previous value. The editor updates every hint to its root's new
   parameter during a drag, inside the drag's coalesced edit, so names follow continuity; a
   saved file reopens identically. The form is `solve(object, hint, lhs, rhs[, 1])`: the hint
   is the parameter t of p + t·d on a line, or the angle in degrees on a circle; lhs and rhs
   are number expressions in which `unknown()` stands for the point sought (a bound
   placeholder of solve, not a tool: Undefined anywhere else); the fifth argument 1 compares
   mod 180° (directed angles). The roots are found numerically (sampling, bisection, a
   residual check that rejects jumps; tolerances SOLVE_* in tolerance.ts), so solve is
   Inexact over Q and mod p; a whole stretch of solutions is "infinitely many"; two roots
   equally near the hint are Undefined (ambiguous), never a silent pick. The statement
   creates one solve object per root found in the figure when it is read (ordered along the
   object).

6. **Grammar.** The statement, as an addition to the grammar of ADR-0009:

```ebnf
(* ---- points satisfying a condition (ADR-0087): read; each solution is written as
        one canonical definition ---- *)
statement    += suchThatStmt ;
suchThatStmt  = name , { "," , name } , "on" , carrier , "such" , "that" , condition ,
                { "," , ( selector | phrase ) }
              | name , "such" , "that" , condition ;   (* locus mode: loc_P (and loc_P_2), P on it *)
carrier       = ( "segment" | "ray" | "line" ) , pointName , pointName
              | "circle" , pointName , pointName , pointName
              | pointName , pointName                    (* glued: BC after "on" is segment BC *)
              | expr ;                                   (* a named object, circle(…), arc(…), … *)
condition     = side , "=" , side | claim ;              (* ∠ undirected, ∡ directed (mod 180°) *)
side          = segment | number , [ "·" | "*" ] , segment | segment , "/" , segment
              | segment , ( "·" | "*" | "+" ) , segment | angle | dangle
              | angle , ( "+" | "-" ) , angle | number , [ "·" | "*" ] , angle
              | number | expr ;
phrase        = ( "closer" | "nearer" ) , "to" , expr     (* near(X) *)
              | ( "farther" | "further" ) , "from" , expr (* far_from(X) *)
              | ( "inside" | "outside" ) , expr
              | "on" , "the" , ( "same" | "opposite" ) , "side" , "of" , expr , "as" , expr ;
```

7. **Editor and GUI.** The command bar runs the statement as one edit (one undo) and answers
   with a notice: which solutions were built, which slot has no solution in this figure and
   why ("it appears when the figure allows"), "No solution in this figure", "infinitely many"
   (with a pointer to "Point on object"), and, in locus mode, the locus drawn. The palette's
   "Point with condition" button is not a picking tool: it writes `P on  such that ` (or the
   selected line or circle as the object) into the command bar, with the first stem whose
   numbered names are free, so the GUI and the text share one code path.

## Consequences

- SPEC §6.2 (tools), §7 (labels; stored hints) and §11.1 (the statement) are updated.
- `packages/kernel/test/selector-check.test.ts` (frozen): its hint text lists every branchable
  tool, generated from the registry, so the new tools change one line.
- `packages/kernel/test/laws/l3-oracle.test.ts` (frozen) gains lines skipping the
  defined-count minimum (not the comparisons) for `sees`, whose every overload needs a
  selector (its defined values are compared, with random selectors, in the new
  `l3-conditions.test.ts`), and for `solve`, numeric by design.
- `packages/kernel/test/exports.test.ts` (frozen): the `./evaluate` entry lists the new
  exports `UNKNOWN`, `solveParameters` and `solveHints` (one line rewritten).
- Frozen lists that only gain lines: the registry ids, the degenerate table, the property
  list, the radical list, the tolerance exports.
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
