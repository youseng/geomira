# ADR-0194 • A usable third mark on a reflected chord

## Context

[Reflected chords](0178-reflected-chords.md) retained the first third point before checking its position. A glider coinciding with a chord endpoint could suppress the entire match even with another valid point present. Reordering the gliders changed the result.

## Decision

After verifying the center and perpendicular, rule out a second endpoint already present by construction, including a named reflection in reverse. A glider accidentally at that position does not supply the second endpoint. Try marks in order, skipping a repeated endpoint or a singular circumcenter. Keep a single usable witness. Each lookup consumes a pattern attempt. The ordinary screen and local tests still apply.

## Consequences

[Controls](../../packages/discovery/test/auxiliary-reflection.test.ts) cover both endpoint coincidences, nearby distinct positions, reversed order, reflection of the whole drawing, a named second endpoint, explicit cap exhaustion and independent tests of the proposed center. Searching past an invalid mark costs an extra attempt.

## Alternatives

Taking every third point would fill a standard group with equivalent restatements. Comparing only the drawn positions would confuse an accidental overlap with an existing construction.
