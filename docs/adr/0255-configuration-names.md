# ADR-0255 • Show the configuration name beside the tag

## Context

A solver who knows the nine-point circle can recognize its name at a
glance. An expanded card used to add a paragraph about the theorem to the
name, checked statement and evidence. That repeated the same explanation
across several members. The maintainer asked for the name alone.

## Decision

Keep the **Configuration** tag on the summary. Put **Nine-point circle**,
**Euler line** or the corresponding short name beside the tag on each
member. For a recognized point the identification itself gives the role.
Omit the generic match sentence, explanatory hints and repeated theorem
descriptions from the card. This updates [ADR-0114](0114-discovery-results.md).

Keep the editable claim, evidence and available derivation steps. Keep
costs on long derivations and preserve search interruptions and restrictions
on ranges. These affect the meaning or limits of the relation.

## Consequences

This is a presentation change. It does not affect discovery, sampling,
placement, scores or retained derivations. The
[card tests](../../apps/web/test/discovery-cards.test.tsx) check the
short forms and the accessible association between each statement and
its button. The [browser check](../../apps/web/e2e/discovery-browser.ts)
expands the Euler line and checks that its name stands alone.

## Alternatives

An additional tooltip would add another control for information already
available through the claim and derivation.
