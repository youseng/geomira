# ADR-0218 • Check the other ends of two secants

## Context

Two circles cut by lines through X need not have equal power at X. If they do, the second endpoints can reveal a new circle through all four intersections. Only one endpoint of each secant may be marked.

## Decision

[Inspect](../../packages/discovery/src/auxiliary-secants.ts) actual line–circle intersections in construction order. When the defining joins share a vertex, ask whether the two marks and their unmarked partners are concyclic. Require different circle and line classes. Use the whole supporting line for the second point of a segment or ray. Reject arcs, a missing second root, a named partner and a point indistinguishable from a drawn mark.

The pair supplies a question only. Require the ordinary screen, confirmation of the full nested claim and independent check. Charge every lookup and pair to the shared auxiliary and pattern budgets. Auxiliary points never become document objects.

## Consequences

The [checks](../../packages/discovery/test/paired-secants.test.ts) include 24 variable secant pairs in both orientations, each carrier type, both argument orders, a single circle, unequal powers, an already marked endpoint, the original document and the three search limits.

## Alternatives

An exhaustive search over all joins and all circle pairs is expensive. Treating a common vertex as equal power would be false.
