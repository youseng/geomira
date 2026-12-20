# ADR-0244 • Withhold ambiguous expression lookups

## Context

[ADR-0197](0197-bound-guarantee-arguments.md) gives independent inputs different positional keys even when they share an expression object. The lookup by object identity still returned the last of those keys. In the segment and angle rules of ADRs 0241–0243 this let a witness for one occurrence explain another occurrence at the same coordinates. Moving just one input broke the relation.

## Decision

[Walk the original syntax](../../packages/discovery/src/term-occurrences.ts) before looking up any conditions or deriving shortcuts. Withhold a positional key from identity lookup when the same expression occurs again. Include nested calls, selector arguments and branches absent from the closure. Traverse a shared call twice to mark its descendants, with regular opportunities to yield.

## Consequences

The positional records and their guarantees survive. A deterministic expression may still be shared. A rule needing the exact slot through an ambiguous reference must decline. [Lookup tests](../../packages/discovery/test/term-occurrences.test.ts) cover both outcomes. [Segment](../../packages/discovery/test/symmetric-halves.test.ts) and [angle](../../packages/discovery/test/bisect-halves.test.ts) regressions check the independent movements and the missing shortcuts.

## Alternatives

Counting registrations would mistake a guarantee revisiting the same argument for a second independent input. Using the first slot instead of the last would fail when the two occurrences change order.
