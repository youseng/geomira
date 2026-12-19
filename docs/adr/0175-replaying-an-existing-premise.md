# ADR-0175 • Replaying a supplied equality and a subset of an incidence group

## Context

A replay over development drawings found bisector explanations in
which a displayed equality reappeared as the output of a step. A
separate case assigned cost 19 to a hidden circle group, then cost 20
to each of its listed subsets. This put individual entries on the
other side of the [tier boundary](0117-short-angle-derivations.md).

## Decision

- A direct query for a shown statement can explicitly refer back to
  that statement. When composing that answer into another derivation,
  take the shown key as a leaf. Follow the first complete route to each
  other output in dependency order. Remove steps and premises used only
  to restate the supplied input. Relabelling a supplied fact costs zero
  under [ADR-0107](0107-discovery-derivations.md).
- Two-angle similarity must retain the angle calculation, including
  which pair of arms is reversed in a reflected correspondence. Label
  its two equalities with their ordered triples of points. This keeps
  the calculation distinct from the canonical displayed premise.
  The [similarity tests](../../packages/discovery/test/aa-angle-evidence.test.ts)
  check both orientations and the two complete input steps.
- Clarify [ADR-0137](0137-equality-routes.md) for a derived
  group of incidences. The derivation already supplies a common line,
  circle, point of concurrence or conic for every listed object.
  Restricting to the members of a subset retains this witness and
  requires no additional geometric rule. Keep the projection in the
  replay, with the cost of the full derivation as an upper bound.
  Extracting a member from a separately displayed group still costs one.
  The charge for transitivity in equality classes is unchanged.

## Consequences

[Tests](../../packages/discovery/test/group-restriction.test.ts) replay
a bisector through two displayed length statements in 30 rational
figures. They check exact circle subsets across 12 input costs including
the highest short cost. The rules for deciding whether to display or
test the full group, and the independent tests of displayed links, are
unchanged.

## Alternatives

Suppressing repeated lines in the panel alone would leave the recorded
derivation ambiguous. Increasing the long threshold would shift the same
boundary error to a different group.
