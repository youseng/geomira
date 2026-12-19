# ADR-0191 • Label each relation at a special position

## Context

A move can put a vertex, the circumcenter and a side midpoint on a line with exact rational coordinates and align the vertex, incenter and orthocenter at the same time. The second check can be numeric. A single label below both statements inherited the exact target's evidence.

## Decision

Each [position fact](../../packages/discovery/src/hunt.ts) retains the decision for its own statement. Render the evidence [beside that statement](../../apps/web/src/panels/DiscoveryPanel.tsx). An older position's top-level decision describes the target only. Yield between additional checks so the browser can stop an unfinished search.

## Consequences

The [job regression](../../packages/discovery/test/position-rungs.test.ts) compares every label with an independent call on the moved drawing. A [rendering test](../../apps/web/test/discovery-position-evidence.test.tsx) checks that exactness cannot spill into the next line. Lists take a little more vertical space.

## Alternatives

Labeling every row with the weakest decision would discard the evidence available for the first alignment.
