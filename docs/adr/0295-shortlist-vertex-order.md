# ADR-0295 Keep the cyclic vertex order in ISL 2008 G3

## Context

The statement names cyclic quadrilaterals PQDA and QPBC with P and Q inside ABCD.
Consequently D and A must lie on the same side of PQ, and so must C and B. An
ordinary angle equation and a complete circumcircle admit candidates on both sides.
The tie-break by distance to Q can select a different arc after a small movement.

With the original P, Q, A and B, drag E to the midpoint of PQ. The original
construction sends D near (−0.837, −0.567) and C near (−0.803, 0.534).
Both equalities still hold. The orders in the statement fail, and the cyclic claim
correctly reports a counterexample for the resulting configuration.

## Decision

Use the existing three-point arc as the domain of each live search. D belongs
to the arc from P to Q through A, C to the arc from Q to P through B. Retain
the angle equalities, the distance preference within each arc, the two visible
circumcircles and `claim ABCD cyclic`. At the midpoint the points are now (3, 4)
and (3.5, −3). The arc travels with its three defining points.

## Consequences

This fixes the example without changing search semantics for other figures. No
claim or construction tolerance changes. The guarantees concern nondegenerate
figures satisfying the premises. Moving P onto Q, for example, still makes the
circles undefined. Previously downloaded copies keep the definitions they saved.
The drag regression checks the incidences, angles, vertex order, interior points
and actual goal independently, including after a portable round trip.
