# ADR-0187 • Prefer auxiliary candidates without a short construction explanation

## Context

A small triangle search had three local tests. It used two on auxiliary parallels already forced by the construction, leaving only one card and failing the frozen result cap check. A pair of lines can have a short explanation even if neither line is named. Testing only the formal affine identities still spent both checks on other immediate parallels.

## Decision

When the auxiliary candidates exceed their initial share, [preview](../../packages/discovery/src/supplement.ts) at most one default test budget of them in the usual order. Resolve their unnamed objects in a temporary document. Put candidates with a short construction explanation after the rest. Preserve relative order within each part.

The preview only affects scheduling. No derivation, extra object or displayed premise survives into the ranking. The screen, local test, final derivation and limits remain unchanged. The operation yields during resolution and between tests.

## Consequences

The [allowance control](../../packages/discovery/test/auxiliary-allowance.test.ts) checks three seeds, visible caps, tested configuration members, remaining work and document identity. The [existing cap check](../../packages/discovery/test/find.test.ts) passes unchanged. The preview costs an extra closure when there is contention.

## Alternatives

Increasing the budget would leave the same waste at other limits. Permanently suppressing candidates on preview evidence could lose a statement whose explanation used an unavailable auxiliary object.
