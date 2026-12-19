# ADR-0242 • Bisectors of two equal angles sharing a ray

## Context

An internal bisector can appear between two further bisectors, for example when the angles on either side of a cevian are halved again. The direction equations for those lines only give a doubled congruence. Dividing it can confuse perpendicular lines.

## Decision

Suppose OP lies on the internal bisector of AOB. Suppose OX and OY lie on the internal bisector lines of AOP and POB respectively. Require all three angles and XOY to be proper. Reflection in OP exchanges the rays OA and OB and fixes OP. It therefore exchanges those two bisector **lines**, even when OP points away from the interior of AOB.

For OP to bisect XOY internally, reflection must also take the ray OX to the ray OY. Require the orientations of XOP and POY to be resolved and equal. Reversing both rays preserves that equality. Reversing just one breaks it. Use the [existing orientation guard](0160-reliable-orientations.md).

The [witness](../../packages/discovery/src/bisector-halves.ts) reads construction terms, point aliases and recorded incidences. Retain all three incidences and the two signs. Missing evidence or a degenerate angle rules out the shortcut.

## Consequences

The [checks](../../packages/discovery/test/bisect-halves.test.ts) cover 40 seeded arrangements of nested incenters, exchanging the arms, reflected drawings and points on either half of separately named lines. They include a wrong external bisector and a point at the vertex. The two positive cases failed before the change. The orientation checks are local to the drawing.

## Alternatives

Dividing a direction congruence by two loses a branch. Inferring the relation from a metrically small angle difference would supply no derivation.
