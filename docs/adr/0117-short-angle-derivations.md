# ADR-0117 • Short derivations from original angle rows

## Context

[ADR-0107](0107-discovery-derivations.md) keeps the integer combination of directed-angle rows. The pivot order can change when a circle or its diameter is added, making a simple turn through two perpendiculars appear to require dozens of relations. Angles on the same chord are a particularly frequent example. Displaying them as long chases defeats the tiering.

## Decision

Use additional witnesses in the same integer lattice. They must resolve the very same variables and the same constant modulo 180°. The guards for ordinary angles and for defined, nonzero directions in ADR-0107 still apply.

- Store a row of the form `u − v + c ≡ 0` as edges with opposite signs. Try a breadth-first path for each direction difference, or both possible pairings for two differences. A tree examines at most 256 edges. Keep up to 64 trees per completed system. Repeated traversals add signed coefficients of the original rows. Reject a missing path or a wrong constant.
- For a target with two to four variable terms, try replacing each direction by the direction of a chord, radius or tangent reached along such a path. Each choice supplies its original row, including any auxiliary half-angle variables. Require one circle, cancellation of every auxiliary and agreement of constants. Keep up to 16 options per direction and try up to 32 combinations. No division of a congruence, including division by two.
- For a rotation centered at O with actual even integral degree angle θ and X the image of A, add the turn from OA to OX and the turns from OA and OX to AX. The latter are 90° + θ/2 and 90° − θ/2 modulo 180°. Indeed the radius through the arc midpoint is perpendicular to the chord. At θ = 180° the chord is the diameter itself. Require a known unit ratio, fixed center, known turn and distinct endpoints giving three defined directions. Exclude identities and homotheties. A direction known only modulo 180° cannot be halved.
- Clarify the combination cost in ADR-0107 decision 4. Charge the absolute coefficient of each original row. Charge each distinct immediate premise of this combination once, as in its replay. Two chords using the same marked point on a circle need its incidence only once. The rule for repeated subtrees **inside** different premises stays unchanged. The signed equations are retained in full. Use a cheaper witness only if its entire derivation can be represented.

### Choosing the long tier

`LONG_DERIVATION_COST` is 20, inclusive. The initial 48-figure development sample (seed 12035, 1,200 candidates per kind, 12 checks of 10 draws, first 200 construction entries per figure) had 8,232 explained entries. Costs of 12 or more covered 6.9%, costs of 20 or more covered 4.2%. At 12 even the synthetic nine-point and inversion fixtures surfaced routine chains of inscribed angles. Twenty still admits the longer chases while greatly reducing repeats.

A second calibration before release used the shortcuts above. On the same 48 development figures with saved claims, take the first and long scans at 1,200 candidates per kind, deduplicate by candidate key, and measure every screen-true candidate explained by the construction, before grouping. Of 27,869 such candidates, 2,755 reached 12, 1,315 reached 16, 498 reached 20 and 261 reached 24. All 498 at 20 came from angle relations. These are individual derivations before applying the library and the displayed results. They do not measure the proportion of ultimately displayed units.

## Consequences

A new row or a different representative can shorten an existing explanation. Retain the shortest complete route found across earlier snapshots, including inline shortcuts. For bulk scans of untested candidates use just the final snapshot, so some derivable facts can remain untested. The structural cost is deterministic for fixed inputs. The bounded searches give no global minimality guarantee.

- [Signed paths and constants](../../packages/discovery/test/direction-paths.test.ts)
- [Chords, tangents and radii](../../packages/discovery/test/circle-paths.test.ts)
- [Rotation hypotheses](../../packages/discovery/test/turn-shortcuts.test.ts)
- [Repeated supports and opposite arcs](../../packages/discovery/test/inscribed-cost.test.ts)

## Alternatives

A real linear solve would lose the distinction between parallel and perpendicular directions in a doubled row. Always using the first echelon answer conceals short routes. Raising the threshold alone would hide other long derivations.
