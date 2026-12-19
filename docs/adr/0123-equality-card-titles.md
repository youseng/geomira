# ADR-0123 • Lead with the new equalities in a mixed class

## Context

The construction and a single useful observation can join a long list of equal lengths or angles. A solver looking at a phone may need to scroll past a dozen familiar radii to find the new one. The class remains a single result with every checked link available.

## Decision

Keep a second partition during [equality grouping](../../packages/discovery/src/group.ts), joining only the pairs already explained by construction. Apply the same reversal rules as the full class. Retain the first member as the anchor. For the title, use the first checked link to a member of each other component, in the normal order. With no reduction keep the entire original title. For a mixed class the [card](../../apps/web/src/panels/DiscoveryFacts.tsx) includes a disclosure giving the number of claims, the complete chain and each literal claim.

This is a display choice. The screen, cutoffs, local tests of every link, order, claim keys, highlights, cost, parents, audit and addition of every link in one edit use the full class. A shortened title may only contain literal tested links. A failed confirmation rebuilds the group and therefore also the title.

## Consequences

The [partition tests](../../packages/discovery/test/class-focus.test.ts) cover lengths, ordinary and directed angles and both extremes of the partition. The [card tests](../../apps/web/test/discovery-class-focus.test.tsx) check the title, complete class, single edit and undo. Independent reviewers still see every link and may mark familiar links inside a mixed card.

## Alternatives

Splitting a class into many separate results repeats the same information. Displaying a new pair formed by rearranging the class could require another local test.
