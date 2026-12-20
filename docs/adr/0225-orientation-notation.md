# ADR-0225 • Explain the orientation sign in a derivation

## Context

A directed angle relation can stay valid when an ordinary angle changes to its supplement. A reader seeing an orientation sign needs to know which ray comes first and which way is positive.

## Decision

[Explain the sign](../../apps/web/src/panels/DiscoveryDerivation.tsx) once before the steps of a derivation containing an orientation. For the triple A, B, C the sign records the shorter turn from BA to BC. This is the sign of the determinant of A − B and C − B. Mention that it can change when the figure moves.

## Consequences

The note appears only on expansion, including for a hidden entry after a successful recheck. [Rendering tests](../../apps/web/test/discovery-orientation.test.tsx) exercise both signs and a derivation without an orientation. This changes no ranking, check or angle calculation.

## Alternatives

Putting the same note on every claim or repeating it for every determinant would add clutter to long angle chases.
