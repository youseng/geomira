# ADR-0197 • Preserve the argument slots of construction guarantees

## Context

In a five-object drawing, an anonymous vertex inside a pair of nested circumcenters made one generator step exceed ten seconds. Each guarantee referencing its own result or argument created a new occurrence of the free point. A bounded diagnostic saw over 11,000 registrations of the same inner expression. With a named vertex that count was one.

## Decision

In [term collection](../../packages/discovery/src/terms.ts), bind a direct reference in a registry guarantee to the existing key of that result or argument. For a nested template, mark a private copy of the referenced call root with that key. Each key comes from the original argument position. Do not apply the substitution to separate user occurrences, even when their syntax objects are shared. Use the same rule for registered map facts. An unavailable argument cannot acquire a key during substitution.

## Consequences

The [count and identity tests](../../packages/discovery/test/bound-terms.test.ts) register the inner center once in either drawing, retain its three outer radius equalities and distinguish two independently free positions backed by the very same syntax object. The complete anonymous case takes 37 registrations versus 38 with a named point. The ordinary depth limit and batch size remain unchanged.

## Alternatives

Reducing nesting depth would drop useful constructions. Caching solely by expression identity could merge independent free points, invalidating the explanation when either one moves.
