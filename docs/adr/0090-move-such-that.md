# ADR-0090 · Move such that

## Context

An Olympiad diagram can depend on a free vertex through many intermediate intersections. A contestant may want to adjust that vertex until two measurements agree or a derived point lies on a circle.

## Decision

Expose **Move such that** in the Points group and the command bar. For example, `Move A such that 3MJ = KJ and L lies on circle TAD` plots both conditions. The user can select a candidate or click and drag near a curve or crossing, then snap the original point. One ordinary point edit updates dependants, participates in undo and saves through the existing text format.

Compile measurement expressions with the language parser and evaluate them through temporary kernel probes. Support one unlocked free Cartesian point, one or two equalities, and point-on-circle incidence. Document assumptions and intersection selectors apply. Probe the dependency closure in a scratch document and check the final position again after the editor rebuilds the actual construction. Probes and search results stay out of the saved document.

Search the visible rectangle with an adaptive grid. Trace signed residual crossings through valid samples. Seed a bounded local least-squares iteration from the initial position and promising cells, and allow a user click to seed it independently. The acceptance bound on each residual is `MOVE_RESIDUAL` times the greater of one and the smaller absolute side. Coordinates display ten decimal places. Precision of the position depends on the local geometry.

## Consequences

Disconnected components, narrow domains, tangencies and ill-conditioned roots can escape sampling. An empty search reports only what was found in the current view. Coincident conditions may admit a continuous family. A successful snap stores a free point at the chosen coordinates, so later dragging can change the measurements.

The new subpaths `@geomira/lang/move-condition`, `@geomira/editor/move-such-that` and `@geomira/claims/probes` expose the compiler, editor operation and scratch evaluation helpers. The numeric tolerance is shared through `@geomira/num/tolerance`.

## Alternatives

A grid that retains only the smallest residual can discard other solutions or converge to a nonzero minimum. A symbolic solver could certify some algebraic families but would need a translation for each supported construction and selector. Reusing the evaluator lets the search follow existing diagram definitions directly.
