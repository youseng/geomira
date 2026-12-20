# ADR-0259 • Give an angle converse its own result

## Context

Given four points on a circle, the opposite angles are supplementary. When
the drawing instead specifies an angle at a fourth point, recognizing a
new circle can be the useful step. The previous cost rule could put that
circle in the construction index at cost one and leave another angle on
the same chord at the top of the results.

The maintainer requested this direction explicitly after the initial public
build checks. This amends the tier policy in ADR-0107 and ADR-0110. It leaves
the cost, the threshold and the benchmark definitions intact.

## Decision

- Read the actual arms of an accepted angle or radius measurement even if
  another construction has already registered the same call. A reference
  to a named angle or distance can use its definition. Only a named point
  reference is resolved by ID when its child occurrence was skipped.
  Keep the checks on the isolated member, the measurement, its operands
  and the host. Preserve the restrictions on shared calls in ADR-0244.
- For a new circle or alignment, inspect the actual replay of the angle
  derivation. A stated angle, a stated right angle or a displayed angle
  premise suffices. Otherwise require at least two weighted rows with
  something beyond perpendiculars and restatements of displayed relations.
  In this latter case leave reflection and inversion consequences to the
  existing cost policy. Two ordinary perpendicular feet or reflected pairs
  alone produce too many routine circles.
- Skip a converse when the points already share a known carrier. The
  temporary diameter circle created from the very same specified right
  angle is part of the deduction. Drawing both arms of that angle should
  leave the result unchanged.
- Put eligible candidates through the usual grouping, screen, local jobs,
  sample checks and limits. Respect the range and orientation checks.
  If the test budget runs out, count the candidate as untested. A named
  configuration such as a Miquel circle can own a checked member in its
  fold. Otherwise show the new structure with its actual derivation in
  tier 2, even if short, and use it to explain later angle and length
  claims. The rule never infers the ordinary orientation of a chord from
  an unsigned angle by itself.

## Evidence and limits

[Finder tests](../../packages/discovery/test/circle-from-angles.test.ts)
cover a measured angle, its named and repeated forms, a specified right
angle, a pair of feet, a given carrier, a five-point group, Miquel and
the reverse alignment, mirrors and a zero test budget. A [card test](../../apps/web/test/discovery-converse.test.ts)
checks the label and cost. The existing inversion, reflection and
cyclic-angle tests remain unchanged.

For example, the following drawing should surface one circle through
A, B, C and X. Change the last line to an intersection with the
circumcircle of ABC and the circle becomes a construction fact.

```text
@version 1
A = (-3, 0)
B = (3, 0)
C = (2, 4)
U = (0, 1)
V = (1, 8)
X on segment UV such that angle AXB = angle ACB, closest to V
```

A short converse uses one of the same test and result slots as any
other candidate. Calibrating it by globally lowering the cost threshold
would bring back many unrelated angle identities. Labeling it unexplained
would conceal the actual premise. The [reference](../discovery.md) lists
the searched claims and a separate movable worksheet for a numerical example.
The worksheet is outside both frozen benchmark partitions.
