# ADR-0137 • Require a short explanation for each hidden equality

## Context

In the [group builder](../../packages/discovery/src/group.ts), joining pairs connected by short equalities can establish that the whole class follows by transitivity. A route in that partition gives neither its cost nor the steps to show the user. In a development replay we found examples where inspecting a hidden pair would regenerate an expensive route, and one pair without any regenerable route. A second case arose when projecting a short class onto two of its members raised the cost to the long threshold.

## Decision

- For construction classes, keep the screened short witnesses or recompute them from unchanged construction inputs. Check synthesized pairs separately. A second chance uses [two actual short derivations](../../packages/discovery/src/class-route.ts) through the same member, allowing both directed angles to be reversed together. Charge both costs and one transitivity step. Keep the complete dependency trace, with no reference to the target or a shown premise. When neither route is short, return the pair for confirmation within the ordinary budget.
- Amend the class cost in [ADR-0110](0110-confirming-and-ranking-discovery.md). An assembled class costs the maximum link cost plus one application of transitivity if more than one link is present. A one-link class has no transitivity step. A projection of the assembled class has already paid this cost. A projection of a shown group costs one. Ordinary grouping, direct checks of every displayed link and the threshold in [ADR-0117](0117-short-angle-derivations.md) are unchanged.
- [List](../../packages/discovery/src/consequences.ts) a short individual consequence even if the rest of an unconfirmed class lacks an inexpensive derivation. A regrouping after a failed check must also justify its new links. Exclude rejected keys from inspection. Count a class still needing confirmation as untested. Allow cancellation and stop during member lookup.

## Consequences

The [class tests](../../packages/discovery/test/class-route.test.ts) use rotated radii, checked exactly over the rationals, with controlled costs on their actual derivations. They cover both sides of the threshold, projection and regrouping. The finder may use more checks and list fewer hidden pairs. A longer path in the partition can be missed. This does not raise any cap.

## Alternatives

Hiding the entire connected component assigns no reproducible reason to some links. Charging an extra step only at inspection can give a different tier from the one assigned by the finder. Enumerating all simple paths can take exponential time.
