# ADR-0142 • Check every hidden member of a standard group

## Context

[ADR-0137](0137-equality-routes.md) requires each hidden equality to have a short route. Standard groups can also contribute construction entries. The displayed equalities for a class of three lengths might compare the first length to each of the others. The original match may have compared the second and third. A short route to each of the first two statements need not supply a short route to the third.

## Decision

Before setting a standard unit aside as construction, inspect the union of the statements it would display and the original parts it represents. Include the entire statement for an n-ary group. Eliminate duplicates using the ordinary canonical keys. Each distinct entry needs a geometric derivation strictly below the existing long threshold from construction alone. As in [ADR-0121](0121-affine-lengths.md), this check precedes algebraic shortcuts. When any entry lacks its route, leave the entire unit scheduled for the normal tests and ranking. A theorem proposal gives no premise until confirmed.

When generating the links for an equal-length class, put the earlier endpoint of each segment first. The class key already treats each segment as undirected. The ratio engine may supply the same equality before the library does. The display order should be independent of the surviving source. Preserve the original candidates for checking and inspecting their derivations. Directed angles keep their original order.

## Consequences

A hidden construction entry can still regenerate its own explanation. A check yields after every eight candidates and keeps the same group and test budgets. The [regressions](../../packages/discovery/test/standard-groups.test.ts) require separate witnesses for comparison pairs, the whole group and its parts, including the case at the threshold.

## Alternatives

Dropping the original parts would lose an entry the reader might want. Assigning the class witness to an arbitrary part could leave an explanation ending in the wrong statement.
